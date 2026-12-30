import { http } from '@/shared/api/http';
import type { Lookup } from '@/shared/api/types';
import { toFormData } from '../model/rules';
import type { AddressForm, CustomerAddress, CustomerDocument, CustomerProfile, CustomerSession, UpdateProfileRequest, UploadDocumentRequest } from '../model/types';

export const accountApi = {
  profile: () => http<CustomerProfile>('/account/profile'),
  updateProfile: (dto: UpdateProfileRequest) => http<null>('/account/profile', { method: 'PUT', body: dto }),
  changePassword: (currentPassword: string, newPassword: string) =>
    http<null>('/account/change-password', { method: 'POST', body: { currentPassword, newPassword } }),
  // كلمة المرور، أو رمز الهاتف لحساب سجل بالهاتف (بلا كلمة مرور)
  deleteAccount: (confirm: { password?: string; code?: string }) => http<null>('/account/delete', { method: 'POST', body: confirm }),
  addEmail: (email: string) => http<null>('/account/email', { method: 'POST', body: { email } }),
  setMarketing: (marketingConsent: boolean) => http<null>('/account/privacy/marketing', { method: 'PUT', body: { marketingConsent } }),
  exportData: () => http<unknown>('/account/export'),
  documents: () => http<CustomerDocument[]>('/account/documents'),
  upload: (r: UploadDocumentRequest) => http<null>('/account/documents', { method: 'POST', body: toFormData(r) }),
  deleteDocument: (id: number) => http<null>(`/account/documents/${id}`, { method: 'DELETE' }),
  sendPhoneCode: () => http<null>('/account/phone/send-code', { method: 'POST' }),
  confirmPhone: (code: string) => http<null>('/account/phone/confirm', { method: 'POST', body: { code } }),
  sendEmailConfirmation: () => http<null>('/auth/send-email-confirmation', { method: 'POST' }),
  confirmEmail: (code: string) => http<null>('/auth/confirm-email', { method: 'POST', body: { code } }),
  forgotPassword: (email: string) => http<null>('/auth/forgot-password', { method: 'POST', body: { email }, auth: false }),
  resetPassword: (email: string, code: string, newPassword: string) =>
    http<null>('/auth/reset-password', { method: 'POST', body: { email, code, newPassword }, auth: false }),
  countries: () => http<Lookup[]>('/catalog/countries', { auth: false }),
  addresses: () => http<CustomerAddress[]>('/account/addresses'),
  saveAddress: (f: AddressForm, id?: number) =>
    http<CustomerAddress>(id ? `/account/addresses/${id}` : '/account/addresses', { method: id ? 'PUT' : 'POST', body: f }),
  deleteAddress: (id: number) => http<null>(`/account/addresses/${id}`, { method: 'DELETE' }),
  sessions: () => http<CustomerSession[]>('/account/sessions'),
  revokeSession: (id: number) => http<null>(`/account/sessions/${id}/revoke`, { method: 'POST' }),
  revokeOtherSessions: () => http<null>('/account/sessions/revoke-others', { method: 'POST' })
};
