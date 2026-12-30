// مفاتيح عدم التكرار (Idempotency-Key) للعمليات الحساسة: حجز، دفع، تمديد، إلغاء
//   المحاولة المنطقية الواحدة (نفس المسار ونفس الجسم) تحمل المفتاح نفسه حتى تنتهي بنتيجة نهائية،
//   فإعادة الإرسال بعد انقطاع الشبكة أو نقرة مزدوجة يستلم رد الأولى من الخادم بدل تنفيذ ثان.
//   بعد أي رد نهائي (نجاح أو رفض) يحرر المفتاح: المحاولة اللاحقة عملية جديدة.

type Entry = { signature: string; key: string };
const entries = new Map<string, Entry>();

export function newKey(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) return crypto.randomUUID();
  return Array.from({ length: 32 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
}

export function keyFor(scope: string, payload: unknown): string {
  const signature = JSON.stringify(payload ?? null);
  const current = entries.get(scope);
  if (current && current.signature === signature) return current.key;
  const entry = { signature, key: newKey() };
  entries.set(scope, entry);
  return entry.key;
}

// المفتاح يبقى فقط حين لم تصل نتيجة نهائية: انقطاع شبكة (0) أو الطلب الأول ما زال ينفذ (409)
export const keepsKey = (status: number) => status === 0 || status === 409;

export function release(scope: string): void {
  entries.delete(scope);
}
