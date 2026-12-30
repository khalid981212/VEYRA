import type { ApiEnvelope } from './types';
import { tokenStore, type ClientSession } from './tokenStore';
import { keepsKey, keyFor, release } from '@/shared/lib/idempotency';

// غلاف fetch للمتصفح: /api/v1 يمر عبر rewrites في Next إلى WebApi (نفس الأصل، بلا CORS)
// يضيف Bearer وAccept-Language، ويجدد الجلسة مرة واحدة عند 401 عبر BFF (الكوكي HttpOnly)
// لا تستورده طبقة ui مباشرة - فقط features/*/api

const BASE = (process.env.NEXT_PUBLIC_API_BASE ?? '').replace(/\/$/, '') + '/api/v1';
export const DEVICE_NAME = 'web';

export class ApiError extends Error {
  constructor(
    message: string,
    public status: number,
    public code: string | null = null,
    public traceId: string | null = null,
    public fieldErrors: Record<string, string[]> | null = null
  ) {
    super(message);
  }
}

// أخطاء الحقول { email: ['...'] } من رد التحقق (code = validation)
const fieldErrorsOf = (errors: unknown): Record<string, string[]> | null =>
  errors && typeof errors === 'object' && !Array.isArray(errors) ? (errors as Record<string, string[]>) : null;

function toApiError<T>(res: Response, envelope: ApiEnvelope<T> | null): ApiError {
  const message = envelope?.message || (typeof envelope?.errors === 'string' ? envelope.errors : '') || `http_${res.status}`;
  const traceId = envelope?.traceId ?? res.headers.get('X-Trace-Id');
  return new ApiError(message, res.status, envelope?.code ?? null, traceId, fieldErrorsOf(envelope?.errors));
}

let refreshing: Promise<boolean> | null = null;

// تجديد مشترك: طلب واحد مهما تزامنت الطلبات
export function refreshSession(): Promise<boolean> {
  refreshing ??= (async () => {
    try {
      const res = await fetch('/bff/auth/refresh', { method: 'POST', headers: { Accept: 'application/json' } });
      if (!res.ok) {
        tokenStore.set(null);
        return false;
      }
      const body = (await res.json()) as ApiEnvelope<ClientSession>;
      tokenStore.set(body.data);
      return !!body.data;
    } catch {
      return false;
    } finally {
      refreshing = null;
    }
  })();
  return refreshing;
}

export type QueryValue = string | number | boolean | undefined | null | (string | number)[];

export function toQueryString(params?: Record<string, QueryValue>): string {
  if (!params) return '';
  const qs = new URLSearchParams();
  for (const [key, value] of Object.entries(params)) {
    if (value === undefined || value === null || value === '') continue;
    if (Array.isArray(value)) value.forEach((v) => qs.append(key, String(v)));
    else qs.append(key, String(value));
  }
  const s = qs.toString();
  return s ? `?${s}` : '';
}

export interface RequestOptions {
  method?: string;
  body?: unknown;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
  auth?: boolean;       // افتراضيا يرسل التوكن إن وجد
  absolute?: boolean;   // مسار كامل (BFF) بدل /api/v1
  idempotent?: boolean; // عملية حساسة: Idempotency-Key ثابت لنفس المحاولة (shared/lib/idempotency)
}

function authHeader(): Record<string, string> {
  const access = tokenStore.get()?.accessToken;
  return access ? { Authorization: `Bearer ${access}` } : {};
}

async function readEnvelope<T>(res: Response): Promise<ApiEnvelope<T> | null> {
  const text = await res.text();
  if (!text) return null;
  try {
    return JSON.parse(text) as ApiEnvelope<T>;
  } catch {
    return null;
  }
}

export async function http<T>(path: string, options: RequestOptions = {}, retried = false): Promise<T> {
  const { method = 'GET', body, query, signal, auth = true, absolute = false, idempotent = false } = options;
  const isForm = body instanceof FormData;
  const headers: Record<string, string> = {
    Accept: 'application/json',
    'Accept-Language': document.documentElement.lang || 'ar',
    ...(auth ? authHeader() : {})
  };
  if (body !== undefined && !isForm) headers['Content-Type'] = 'application/json';
  const scope = `${method} ${path}`;
  if (idempotent) headers['Idempotency-Key'] = keyFor(scope, body);

  let res: Response;
  try {
    res = await fetch(`${absolute ? '' : BASE}${path}${toQueryString(query)}`, {
      method,
      headers,
      signal,
      body: body === undefined ? undefined : isForm ? (body as FormData) : JSON.stringify(body)
    });
  } catch (e) {
    if ((e as Error).name === 'AbortError') throw e;
    throw new ApiError('network', 0);   // المفتاح يبقى: إعادة المحاولة تستلم رد الأولى إن كانت وصلت
  }

  if (res.status === 401 && auth && !absolute && !retried && (await refreshSession())) {
    return http<T>(path, options, true);
  }

  if (idempotent && !keepsKey(res.status)) release(scope);

  const envelope = await readEnvelope<T>(res);
  if (!res.ok) throw toApiError(res, envelope);
  return (envelope?.data ?? null) as T;
}

// ملفات (فاتورة PDF): نفس التوثيق والتجديد، يعيد Blob واسم الملف
export async function httpBlob(path: string, retried = false): Promise<{ blob: Blob; fileName: string | null }> {
  const res = await fetch(`${BASE}${path}`, { headers: authHeader() });
  if (res.status === 401 && !retried && (await refreshSession())) return httpBlob(path, true);
  if (!res.ok) {
    throw toApiError(res, await readEnvelope<null>(res));
  }
  const disposition = res.headers.get('Content-Disposition') ?? '';
  const match = /filename\*?=(?:UTF-8'')?"?([^";]+)"?/i.exec(disposition);
  return { blob: await res.blob(), fileName: match ? decodeURIComponent(match[1]) : null };
}
