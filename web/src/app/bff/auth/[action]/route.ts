import { NextResponse, type NextRequest } from 'next/server';
import { apiPost } from '@/shared/api/server';
import { SESSION_HINT_COOKIE } from '@/shared/api/tokenStore';

// BFF للجلسة: المتصفح لا يرى الـ refresh token أبدا (كوكي HttpOnly + SameSite=Lax)
// POST /bff/auth/login | login-code | phone-code | register | refresh | logout
const REFRESH_COOKIE = 'veyra_rt';
const DEVICE_NAME = 'web';
const secure = process.env.NODE_ENV === 'production';

interface ApiTokens {
  accessToken: string;
  accessTokenExpiresAt: string;
  refreshToken: string;
  refreshTokenExpiresAt: string;
  user: unknown;
}

const json = (status: number, data: unknown, message: string | null = null) =>
  NextResponse.json({ data, message, errors: status >= 400 ? message : null, statusCode: String(status) }, { status });

function setSession(res: NextResponse, tokens: ApiTokens) {
  const expires = new Date(tokens.refreshTokenExpiresAt.endsWith('Z') ? tokens.refreshTokenExpiresAt : `${tokens.refreshTokenExpiresAt}Z`);
  res.cookies.set(REFRESH_COOKIE, tokens.refreshToken, { httpOnly: true, secure, sameSite: 'lax', path: '/', expires });
  res.cookies.set(SESSION_HINT_COOKIE, '1', { httpOnly: false, secure, sameSite: 'lax', path: '/', expires });
}

function clearSession(res: NextResponse) {
  res.cookies.delete(REFRESH_COOKIE);
  res.cookies.delete(SESSION_HINT_COOKIE);
}

// يعاد للمتصفح: access token + المستخدم فقط
async function issue(upstream: Response, failStatus?: number) {
  const body = await upstream.json().catch(() => null);
  if (!upstream.ok || !body?.data) {
    const res = json(failStatus ?? upstream.status, null, body?.message ?? 'auth_failed');
    if (failStatus === 401) clearSession(res);
    return res;
  }
  const tokens = body.data as ApiTokens;
  const res = json(200, { accessToken: tokens.accessToken, accessTokenExpiresAt: tokens.accessTokenExpiresAt, user: tokens.user });
  setSession(res, tokens);
  return res;
}

// حماية CSRF إضافية: الطلب يجب أن يأتي من نفس الأصل
function sameOrigin(req: NextRequest) {
  const origin = req.headers.get('origin');
  return !origin || origin === req.nextUrl.origin;
}

function forwarded(req: NextRequest): Record<string, string> {
  const ip = req.headers.get('x-forwarded-for');
  return ip ? { 'X-Forwarded-For': ip } : {};
}

export async function POST(req: NextRequest, ctx: { params: Promise<{ action: string }> }) {
  if (!sameOrigin(req)) return json(403, null, 'forbidden');
  const { action } = await ctx.params;
  const headers = forwarded(req);

  try {
    switch (action) {
      case 'login': {
        const { email, password } = await req.json();
        return issue(await apiPost('/auth/login', { email, password, deviceName: DEVICE_NAME }, headers));
      }
      case 'login-code': {
        const { email, code } = await req.json();
        return issue(await apiPost('/auth/login-code/verify', { email, code, deviceName: DEVICE_NAME }, headers));
      }
      case 'phone-code': {
        const { phone, code, firstName, lastName, preferredLanguage, marketingConsent } = await req.json();
        return issue(await apiPost('/auth/phone-code/verify', { phone, code, firstName, lastName, preferredLanguage, marketingConsent, deviceName: DEVICE_NAME }, headers));
      }
      case 'register': {
        const dto = await req.json();
        return issue(await apiPost('/auth/register', { ...dto, deviceName: DEVICE_NAME }, headers));
      }
      case 'refresh': {
        const refreshToken = req.cookies.get(REFRESH_COOKIE)?.value;
        if (!refreshToken) {
          const res = json(401, null, 'no_session');
          clearSession(res);
          return res;
        }
        return issue(await apiPost('/auth/refresh', { refreshToken, deviceName: DEVICE_NAME }, headers), 401);
      }
      case 'logout': {
        const refreshToken = req.cookies.get(REFRESH_COOKIE)?.value;
        const authorization = req.headers.get('authorization');
        if (refreshToken && authorization) await apiPost('/auth/logout', { refreshToken }, { ...headers, Authorization: authorization }).catch(() => undefined);
        const res = json(200, null);
        clearSession(res);
        return res;
      }
      default:
        return json(404, null, 'not_found');
    }
  } catch {
    return json(502, null, 'network');
  }
}
