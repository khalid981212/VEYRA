'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { ApiError } from '@/shared/api/http';
import { tokenStore } from '@/shared/api/tokenStore';
import { authApi } from '../api/authApi';
import type { AuthSession, AuthStatus, AuthUser, PhoneLoginRequest, RegisterRequest } from '../model/types';

interface AuthValue {
  user: AuthUser | null;
  status: AuthStatus;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  requestLoginCode: (email: string) => Promise<void>;
  loginWithCode: (email: string, code: string) => Promise<void>;
  requestPhoneCode: (phone: string) => Promise<void>;
  loginWithPhone: (dto: PhoneLoginRequest) => Promise<void>;
  // بعد تأكيد البريد: تجديد الجلسة ليحمل المستخدم emailConfirmed=true
  reloadUser: () => Promise<void>;
  register: (dto: RegisterRequest) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthValue | null>(null);
const sessionUser = () => (tokenStore.get() as AuthSession | null)?.user ?? null;

export function AuthProvider({ children }: { children: ReactNode }) {
  // نفس الحالة الأولى في الخادم والمتصفح (لا اختلاف في الـ hydration)
  const [status, setStatus] = useState<AuthStatus>('loading');
  const [user, setUser] = useState<AuthUser | null>(null);

  useEffect(() => tokenStore.subscribe(() => {
    const u = sessionUser();
    setUser(u);
    setStatus(u ? 'authenticated' : 'anonymous');
  }), []);

  // عند فتح الموقع: كوكي الجلسة موجود -> نجدد لنحصل على access token جديد
  useEffect(() => {
    if (!tokenStore.hasSessionHint()) {
      setStatus('anonymous');
      return;
    }
    authApi.refresh().then((ok) => {
      if (!ok) setStatus('anonymous');
    });
  }, []);

  const login = useCallback(async (email: string, password: string) => {
    tokenStore.set(await authApi.login(email, password));
  }, []);

  const requestLoginCode = useCallback(async (email: string) => {
    await authApi.requestLoginCode(email);
  }, []);

  const loginWithCode = useCallback(async (email: string, code: string) => {
    tokenStore.set(await authApi.loginWithCode(email, code));
  }, []);

  const requestPhoneCode = useCallback(async (phone: string) => {
    await authApi.requestPhoneCode(phone);
  }, []);

  const loginWithPhone = useCallback(async (dto: PhoneLoginRequest) => {
    tokenStore.set(await authApi.loginWithPhone(dto));
  }, []);

  const reloadUser = useCallback(async () => {
    await authApi.refresh();
  }, []);

  const register = useCallback(async (dto: RegisterRequest) => {
    tokenStore.set(await authApi.register(dto));
  }, []);

  const logout = useCallback(async () => {
    try {
      await authApi.logout();
    } finally {
      tokenStore.set(null);
    }
  }, []);

  const value = useMemo(
    () => ({ user, status, isAuthenticated: status === 'authenticated', login, requestLoginCode, loginWithCode, requestPhoneCode, loginWithPhone, reloadUser, register, logout }),
    [user, status, login, requestLoginCode, loginWithCode, requestPhoneCode, loginWithPhone, reloadUser, register, logout]
  );
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// رقم جديد بلا حساب: الخادم يطلب الاسم قبل إكمال الدخول (428)
export const isProfileRequired = (error: unknown) => error instanceof ApiError && error.status === 428;

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth outside AuthProvider');
  return ctx;
}
