import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useAuth } from '@/features/auth/hooks/useAuth';
import { authApi } from '@/features/auth/api/authApi';
import { accountApi } from '../api/accountApi';
import type { AddressForm, UpdateProfileRequest, UploadDocumentRequest } from '../model/types';

const keys = {
  profile: ['account', 'profile'] as const,
  documents: ['account', 'documents'] as const,
  countries: ['lookups', 'countries'] as const,
  addresses: ['account', 'addresses'] as const,
  sessions: ['account', 'sessions'] as const
};

export const useProfile = () => useQuery({ queryKey: keys.profile, queryFn: accountApi.profile });
export const useDocuments = () => useQuery({ queryKey: keys.documents, queryFn: accountApi.documents });
export const useCountries = () => useQuery({ queryKey: keys.countries, queryFn: accountApi.countries, staleTime: 3_600_000 });

function useRefresh() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ['account'] });
}

// حساب سجل بالهاتف يضيف بريده - يصله كود التأكيد فورا
export function useAddEmail() {
  const refresh = useRefresh();
  const { reloadUser } = useAuth();
  return useMutation({
    mutationFn: (email: string) => accountApi.addEmail(email),
    onSuccess: async () => { await refresh(); await reloadUser().catch(() => undefined); }
  });
}

export function useMarketingConsent() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (consent: boolean) => accountApi.setMarketing(consent), onSuccess: () => refresh() });
}

// نسخة البيانات تنزل ملف JSON من المتصفح مباشرة (لا تمر بأي خادم آخر)
export function useExportData() {
  return useMutation({
    mutationFn: async () => {
      const data = await accountApi.exportData();
      const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `rivaro-my-data-${new Date().toISOString().slice(0, 10)}.json`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 2000);
    }
  });
}

export function useUpdateProfile() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (dto: UpdateProfileRequest) => accountApi.updateProfile(dto), onSuccess: () => refresh() });
}

// الخادم يبطل كل الجلسات بعد التغيير -> ندخل تلقائيا بكلمة المرور الجديدة
export function useChangePassword() {
  const { user, login } = useAuth();
  return useMutation({
    mutationFn: async ({ current, next }: { current: string; next: string }) => {
      await accountApi.changePassword(current, next);
      if (user) await login(user.email, next);
    }
  });
}

// بعد الحذف: نمسح كوكي الجلسة عبر BFF بلا تحديث حالة الدخول (وإلا أعادت RequireAuth التوجيه للدخول)
// ثم تعرض الصفحة رسالة الوداع وتنتقل للرئيسية بتحميل كامل
export const useDeleteAccount = () =>
  useMutation({
    mutationFn: async (confirm: { password?: string; code?: string }) => {
      await accountApi.deleteAccount(confirm);
      await authApi.logout().catch(() => undefined);
    }
  });

export function useUploadDocument() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (r: UploadDocumentRequest) => accountApi.upload(r), onSuccess: () => refresh() });
}

export function useDeleteDocument() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (id: number) => accountApi.deleteDocument(id), onSuccess: () => refresh() });
}

export const useSendPhoneCode = () => useMutation({ mutationFn: accountApi.sendPhoneCode });

export function useConfirmPhone() {
  const refresh = useRefresh();
  return useMutation({ mutationFn: (code: string) => accountApi.confirmPhone(code), onSuccess: () => refresh() });
}

export const useSendEmailCode = () => useMutation({ mutationFn: accountApi.sendEmailConfirmation });

export function useConfirmEmail() {
  const refresh = useRefresh();
  const { reloadUser } = useAuth();
  return useMutation({
    mutationFn: (code: string) => accountApi.confirmEmail(code),
    onSuccess: async () => {
      refresh();
      await reloadUser().catch(() => undefined);   // الجلسة تحمل emailConfirmed - بوابة الدفع تتحدث فورا
    }
  });
}

export const useForgotPassword = () => useMutation({ mutationFn: (email: string) => accountApi.forgotPassword(email) });
export const useResetPassword = () =>
  useMutation({ mutationFn: ({ email, code, password }: { email: string; code: string; password: string }) => accountApi.resetPassword(email, code, password) });

// العناوين المحفوظة: تستخدم أيضا في اختيار عنوان التوصيل (للمسجلين فقط)
export const useAddresses = (enabled = true) => useQuery({ queryKey: keys.addresses, queryFn: accountApi.addresses, enabled, staleTime: 300_000 });

export function useSaveAddress() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ form, id }: { form: AddressForm; id?: number }) => accountApi.saveAddress(form, id),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.addresses })
  });
}

export function useDeleteAddress() {
  const qc = useQueryClient();
  return useMutation({ mutationFn: (id: number) => accountApi.deleteAddress(id), onSuccess: () => qc.invalidateQueries({ queryKey: keys.addresses }) });
}

// الجلسات والأجهزة
export const useSessions = () => useQuery({ queryKey: keys.sessions, queryFn: accountApi.sessions, staleTime: 0 });

export function useRevokeSession() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: number | 'others') => (id === 'others' ? accountApi.revokeOtherSessions() : accountApi.revokeSession(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: keys.sessions })
  });
}
