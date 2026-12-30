import type { Lang } from '@/shared/i18n/config';

// الأرقام لاتينية في اللغتين (أوضح للأسعار والتواريخ في السوق الإماراتي)
const locale = (lang: Lang) => (lang === 'ar' ? 'ar-AE-u-nu-latn' : lang === 'tr' ? 'tr-TR' : 'en-AE');

export function money(amount: number | null | undefined, currency: string, lang: Lang): string {
  if (amount == null) return '—';
  const n = new Intl.NumberFormat(locale(lang), { minimumFractionDigits: 0, maximumFractionDigits: 2 }).format(amount);
  return lang === 'ar' ? `${n} ${currency === 'AED' ? 'د.إ' : currency}` : `${currency} ${n}`;
}

export function rating(value: number): string {
  return value > 0 ? value.toFixed(1) : '—';
}

// "2026-12-01T10:00:00" محلي الفرع - لا تحويل منطقة زمنية إطلاقا
export function parseLocal(value: string): Date {
  const [d, t = '00:00'] = value.split('T');
  const [y, m, day] = d.split('-').map(Number);
  const [hh, mm] = t.split(':').map(Number);
  return new Date(y, m - 1, day, hh, mm);
}

export function toLocalInput(date: Date): string {
  const p = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${p(date.getMonth() + 1)}-${p(date.getDate())}T${p(date.getHours())}:${p(date.getMinutes())}`;
}

// حد أدنى لحقل datetime-local بخطوة 30 دقيقة: المتصفح يحسب الخطوات من قيمة min،
// فلو كانت 09:02 تصبح 10:00 «غير صالحة». نقرب min لأسفل إلى نصف الساعة فتبقى الأوقات المستديرة مقبولة.
export function stepMin(value: string): string {
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(value)) return value;
  return `${value.slice(0, 14)}${Number(value.slice(14, 16)) >= 30 ? '30' : '00'}`;
}

export function dateTime(value: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(parseLocal(value));
}

export function shortDate(value: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { day: 'numeric', month: 'short', year: 'numeric' }).format(parseLocal(value));
}

export function time(value: string): string {
  return value.slice(0, 5);
}

// الإمارات UTC+4 بلا توقيت صيفي: "الآن" بتوقيت الفرع بغض النظر عن جهاز الزائر
export function uaeNow(): Date {
  const now = new Date();
  return new Date(now.getTime() + (now.getTimezoneOffset() + 240) * 60_000);
}

export function defaultRange(): { pickupAt: string; returnAt: string } {
  const p = uaeNow();
  p.setDate(p.getDate() + 1);
  p.setHours(10, 0, 0, 0);
  const r = new Date(p);
  r.setDate(r.getDate() + 2);
  return { pickupAt: toLocalInput(p), returnAt: toLocalInput(r) };
}

// قيم UTC من الخادم (ExpiresAt، سجل الحالات) تصل بلا Z
export function parseUtc(value: string): Date {
  return new Date(/[zZ]|[+-]\d\d:\d\d$/.test(value) ? value : `${value}Z`);
}

export function utcDateTime(value: string, lang: Lang): string {
  return new Intl.DateTimeFormat(locale(lang), { timeZone: 'Asia/Dubai', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }).format(parseUtc(value));
}
