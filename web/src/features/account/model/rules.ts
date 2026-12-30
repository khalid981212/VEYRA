import { DocumentStatus, DocumentTypes, type CustomerDocument, type DriverVerification, type UploadDocumentRequest } from './types';

// قواعد الحساب في الواجهة - دوال نقية (rules.test.ts)

export type StepState = 'missing' | 'pending' | 'approved' | 'rejected';

function state(status: number | null): StepState {
  if (status == null) return 'missing';
  if (status === DocumentStatus.Approved) return 'approved';
  if (status === DocumentStatus.Rejected) return 'rejected';
  return 'pending';
}

// خطوتا التوثيق: الرخصة ثم الهوية/الجواز
export function verificationSteps(v: DriverVerification) {
  return { license: state(v.licenseStatus), identity: state(v.identityStatus), done: v.isVerified };
}

// كل نوع وثيقة: هل له وجه خلفي، وهل يحتاج تاريخ إصدار (سنوات القيادة)
export const documentSpecs: Record<number, { back: 'required' | 'optional' | 'none'; issueDate: boolean }> = {
  [DocumentTypes.DrivingLicense]: { back: 'optional', issueDate: true },
  [DocumentTypes.EmiratesId]: { back: 'required', issueDate: false },
  [DocumentTypes.Passport]: { back: 'none', issueDate: false },
  [DocumentTypes.InternationalLicense]: { back: 'optional', issueDate: true }
};

export const UPLOAD_MAX_BYTES = 10 * 1024 * 1024;
export const UPLOAD_ACCEPT = 'image/jpeg,image/png,image/webp,application/pdf';
const ALLOWED = ['image/jpeg', 'image/png', 'image/webp', 'application/pdf'];

export type FileProblem = 'type' | 'size' | null;
export function fileProblem(file: Pick<File, 'type' | 'size'>): FileProblem {
  if (!ALLOWED.includes(file.type)) return 'type';
  if (file.size > UPLOAD_MAX_BYTES) return 'size';
  return null;
}

export type UploadProblem = FileProblem | 'expiry' | 'expired' | 'back' | 'issue';

// تحقق قبل الرفع (الخادم يتحقق مرة أخرى من التوقيع الفعلي للملف)
export function uploadProblem(r: Partial<UploadDocumentRequest>, today: string): UploadProblem {
  const spec = documentSpecs[r.documentType ?? 0];
  if (!r.front) return 'type';
  const front = fileProblem(r.front);
  if (front) return front;
  if (r.back) {
    const back = fileProblem(r.back);
    if (back) return back;
  }
  if (spec?.back === 'required' && !r.back) return 'back';
  if (!r.expiryDate) return 'expiry';
  if (r.expiryDate <= today) return 'expired';
  if (r.issueDate && r.issueDate >= today) return 'issue';
  return null;
}

// الأحدث لكل نوع أولا - الأقدم سجل فقط
export function latestByType(docs: CustomerDocument[]): CustomerDocument[] {
  const sorted = [...docs].sort((a, b) => b.createdDate.localeCompare(a.createdDate));
  const seen = new Set<number>();
  return sorted.filter((d) => (seen.has(d.documentType) ? false : (seen.add(d.documentType), true)));
}

export const canDeleteDocument = (d: CustomerDocument) => d.status !== DocumentStatus.Approved || d.isExpired;

export function toFormData(r: UploadDocumentRequest): FormData {
  const f = new FormData();
  f.append('documentType', String(r.documentType));
  if (r.documentNumber) f.append('documentNumber', r.documentNumber);
  if (r.issuingCountryId) f.append('issuingCountryId', String(r.issuingCountryId));
  if (r.issueDate) f.append('issueDate', r.issueDate);
  f.append('expiryDate', r.expiryDate);
  f.append('front', r.front);
  if (r.back) f.append('back', r.back);
  return f;
}

// قوة كلمة المرور (إرشادية فقط - الخادم يفرض 8 أحرف)
export function passwordScore(pw: string): 0 | 1 | 2 | 3 {
  if (pw.length < 8) return 0;
  let s = 1;
  if (/[A-Z]/.test(pw) && /[a-z]/.test(pw)) s++;
  if (/\d/.test(pw) && /[^A-Za-z0-9]/.test(pw)) s++;
  return Math.min(s, 3) as 0 | 1 | 2 | 3;
}

export const isSixDigitCode = (code: string) => /^\d{6}$/.test(code);

// رمز البريد: أرقام فقط وبحد 6 (يقبل اللصق مع مسافات أو شرطات أو أرقام عربية)
export function normalizeCode(raw: string): string {
  const western = raw.replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660)).replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0));
  return western.replace(/\D/g, '').slice(0, 6);
}

export const RESEND_SECONDS = 60;

// العناوين والجلسات
export const MAX_ADDRESSES = 10;

// العنوان كما ينسخ في طلب التوصيل: النص + الملاحظات (رقم المبنى...)
export const addressText = (a: { address: string; notes?: string | null }) => (a.notes?.trim() ? `${a.address} — ${a.notes.trim()}` : a.address);

export function addressFormError(f: { label: string; address: string; latitude: number | null; longitude: number | null }): 'label' | 'address' | 'pin' | null {
  if (!f.label.trim()) return 'label';
  if (!f.address.trim()) return 'address';
  if (f.latitude == null || f.longitude == null || (f.latitude === 0 && f.longitude === 0)) return 'pin';
  return null;
}

// اسم جهاز مفهوم من DeviceName (يرسله التطبيق) أو User-Agent مختصر
export function deviceKind(name: string | null): 'phone' | 'browser' | 'unknown' {
  if (!name) return 'unknown';
  return /android|iphone|ios|ipad|mobile/i.test(name) ? 'phone' : 'browser';
}
