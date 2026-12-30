import 'server-only';
import type { ApiEnvelope } from './types';
import type { QueryValue } from './http';

// جلب من الخادم (SSR والبيانات الوصفية وBFF) مباشرة إلى WebApi بلا المرور بالمتصفح
// API_INTERNAL_URL: في التطوير http://localhost:5201 (WebApi لا يحول إلى https في Development)
export const API_INTERNAL_URL = (process.env.API_INTERNAL_URL ?? 'http://localhost:5201').replace(/\/$/, '');

function qs(query?: Record<string, QueryValue>) {
  const p = new URLSearchParams();
  for (const [k, v] of Object.entries(query ?? {})) {
    if (v === undefined || v === null || v === '') continue;
    if (Array.isArray(v)) v.forEach((x) => p.append(k, String(x)));
    else p.append(k, String(v));
  }
  const s = p.toString();
  return s ? `?${s}` : '';
}

// البيانات العامة: كاش 60 ثانية لكل لغة ورابط؛ null عند 404 أو تعذر الاتصال (الصفحة تكمل في المتصفح)
export async function apiGet<T>(path: string, lang: string, query?: Record<string, QueryValue>, revalidate = 60): Promise<T | null> {
  try {
    const res = await fetch(`${API_INTERNAL_URL}/api/v1${path}${qs(query)}`, {
      headers: { Accept: 'application/json', 'Accept-Language': lang },
      next: { revalidate }
    });
    if (!res.ok) return null;
    return ((await res.json()) as ApiEnvelope<T>).data;
  } catch {
    return null;
  }
}

// للـ BFF: يمرر الجسم والحالة كما هي
export async function apiPost(path: string, body: unknown, headers: Record<string, string> = {}) {
  return fetch(`${API_INTERNAL_URL}/api/v1${path}`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json', ...headers },
    body: JSON.stringify(body),
    cache: 'no-store'
  });
}
