import type { ClientSession } from '@/shared/api/tokenStore';

export interface AuthUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  fullName: string;
  phoneNumber: string | null;
  imageUrl: string | null;
  preferredLanguage: string;
  preferredCurrencyCode: string | null;
  emailConfirmed: boolean;
  phoneConfirmed: boolean;
  hasPassword: boolean;
  roles: string[];
}

// الدخول أو التسجيل برقم الهاتف - الاسم للحساب الجديد فقط (الخادم يطلبه بـ 428)
export interface PhoneLoginRequest {
  phone: string;
  code: string;
  firstName?: string;
  lastName?: string;
  preferredLanguage?: string;
  marketingConsent?: boolean;
}

export type AuthSession = ClientSession<AuthUser>;
export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  phoneNumber?: string;
  password: string;
  preferredLanguage?: string;
  marketingConsent?: boolean;
}
