import { http, refreshSession } from '@/shared/api/http';
import type { AuthSession, AuthUser, PhoneLoginRequest, RegisterRequest } from '../model/types';

// الدخول والتسجيل والخروج عبر BFF في Next (يضع الـ refresh token في كوكي HttpOnly)
export const authApi = {
  login: (email: string, password: string) =>
    http<AuthSession>('/bff/auth/login', { method: 'POST', body: { email, password }, auth: false, absolute: true }),
  // الدخول بكود البريد: الطلب مباشرة للـ API (لا جلسة بعد)، والتحقق عبر BFF لأنه يصدر الجلسة
  requestLoginCode: (email: string) => http<null>('/auth/login-code', { method: 'POST', body: { email }, auth: false }),
  loginWithCode: (email: string, code: string) =>
    http<AuthSession>('/bff/auth/login-code', { method: 'POST', body: { email, code }, auth: false, absolute: true }),
  requestPhoneCode: (phone: string) => http<null>('/auth/phone-code', { method: 'POST', body: { phone }, auth: false }),
  loginWithPhone: (dto: PhoneLoginRequest) =>
    http<AuthSession>('/bff/auth/phone-code', { method: 'POST', body: dto, auth: false, absolute: true }),
  register: (dto: RegisterRequest) => http<AuthSession>('/bff/auth/register', { method: 'POST', body: dto, auth: false, absolute: true }),
  logout: () => http<null>('/bff/auth/logout', { method: 'POST', absolute: true }),
  refresh: refreshSession,
  me: () => http<AuthUser>('/auth/me')
};
