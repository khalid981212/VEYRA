import { AddonPricing, BookingStatus, DeliveryKind, ExtensionStatus, PaymentModes, type AddonSelection, type BookingDetails, type BookingLocation, type BookingExtension } from './types';

// قواعد الحجز في الواجهة - دوال نقية (مغطاة باختبارات rules.test.ts)
// القواعد الحاسمة (السعر والتوفر والاسترداد) تبقى في الخادم؛ هنا العرض فقط

export const allows = (flags: number, mode: number) => (flags & mode) === mode;

export function paymentOptions(allowedModes: number) {
  const online = allows(allowedModes, PaymentModes.FullOnline);
  const branch = allows(allowedModes, PaymentModes.PayAtBranch);
  return { online, branch, any: online || branch, preferred: online ? PaymentModes.FullOnline : PaymentModes.PayAtBranch };
}

export function toSelection(quantities: Record<number, number>): AddonSelection[] {
  return Object.entries(quantities)
    .filter(([, q]) => q > 0)
    .map(([addonId, quantity]) => ({ addonId: Number(addonId), quantity }));
}

export const clampQuantity = (q: number, max: number) => Math.min(Math.max(0, q), Math.max(1, max));

export const isPerDay = (pricingType: number) => pricingType === AddonPricing.PerDay;

export type StatusTone = 'warn' | 'ok' | 'info' | 'done' | 'off' | 'bad';

export function statusTone(status: number): StatusTone {
  switch (status) {
    case BookingStatus.PendingPayment:
    case BookingStatus.PendingConfirmation:
      return 'warn';
    case BookingStatus.Confirmed:
      return 'ok';
    case BookingStatus.PickedUp:
      return 'info';
    case BookingStatus.Completed:
      return 'done';
    case BookingStatus.Rejected:
    case BookingStatus.NoShow:
      return 'bad';
    default:
      return 'off';
  }
}

export const awaitsPayment = (status: number) => status === BookingStatus.PendingPayment;
export const awaitsConfirmation = (status: number) => status === BookingStatus.PendingConfirmation;
export const isPayAtBranch = (mode: number) => mode === PaymentModes.PayAtBranch;

// المهلة المتبقية بالثواني (expiresAt بتوقيت UTC بلا Z)
export function secondsLeft(expiresAtUtc: string | null, nowMs: number): number | null {
  if (!expiresAtUtc) return null;
  const iso = /[zZ]|[+-]\d\d:\d\d$/.test(expiresAtUtc) ? expiresAtUtc : `${expiresAtUtc}Z`;
  return Math.max(0, Math.floor((new Date(iso).getTime() - nowMs) / 1000));
}

export function formatCountdown(seconds: number): string {
  const m = Math.floor(seconds / 60);
  return `${String(m).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`;
}

export type RefundPreview = 'full' | 'partial' | 'none' | null;

// لا معنى للاسترداد إلا لمبلغ مدفوع إلكترونيا
export function refundPreview(b: Pick<BookingDetails, 'paidAmount' | 'cancellationRefundPercent'>): RefundPreview {
  if (b.paidAmount <= 0 || b.cancellationRefundPercent == null) return null;
  if (b.cancellationRefundPercent >= 100) return 'full';
  return b.cancellationRefundPercent > 0 ? 'partial' : 'none';
}

export type PriceLineKind = 'rental' | 'addon' | 'insurance' | 'delivery' | 'discount' | 'extraKm' | 'charge' | 'cancellationFee';
export interface PriceLine {
  kind: PriceLineKind;
  amount: number;
  label?: string;
  quantity?: number;
  negative?: boolean;
}

// سطور الفاتورة من تفاصيل الحجز - الترتيب ثابت كما في الفاتورة PDF
export function bookingPriceLines(b: BookingDetails): PriceLine[] {
  const lines: PriceLine[] = [{ kind: 'rental', amount: b.rentalAmount }];
  for (const a of b.addons) lines.push({ kind: 'addon', label: a.name, amount: a.total, quantity: a.quantity });
  if (b.insurance) lines.push({ kind: 'insurance', label: b.insurance.name, amount: b.insurance.total, quantity: b.insurance.days });
  for (const d of b.deliveries ?? []) lines.push({ kind: 'delivery', label: d.kind === DeliveryKind.Collection ? 'collection' : 'delivery', amount: d.fee, quantity: d.distanceKm });
  if (b.discountAmount > 0) lines.push({ kind: 'discount', label: b.couponCode ?? undefined, amount: b.discountAmount, negative: true });
  if (b.extraKmCharge) lines.push({ kind: 'extraKm', amount: b.extraKmCharge, quantity: b.extraKm ?? 0 });
  for (const c of b.charges) lines.push({ kind: 'charge', label: c.description, amount: c.amount + c.taxAmount });
  if (b.cancellationFee > 0) lines.push({ kind: 'cancellationFee', amount: b.cancellationFee });
  return lines;
}

const gatewayIcons: Record<string, string> = { stripe: 'credit_card', paypal: 'account_balance_wallet', tabby: 'event_repeat', iyzico: 'credit_score' };
export const gatewayIcon = (code: string) => gatewayIcons[code.toLowerCase()] ?? 'payments';

export type PaymentOutcome = 'success' | 'pending' | 'failed' | 'cancelled';
export function parseOutcome(value: string | null): PaymentOutcome {
  return value === 'success' || value === 'pending' || value === 'cancelled' ? value : 'failed';
}
export const outcomeIsOk = (o: PaymentOutcome) => o === 'success' || o === 'pending';

// تمديد الحجز

export const isOpenExtension = (status: number) => status === ExtensionStatus.PendingApproval || status === ExtensionStatus.AwaitingPayment;

// الطلب المفتوح (الأحدث أولا من الخادم) - واحد على الأكثر
export const openExtension = (b: Pick<BookingDetails, 'extensions'>): BookingExtension | null => b.extensions.find((e) => isOpenExtension(e.status)) ?? null;

export const extensionAwaitsPayment = (b: Pick<BookingDetails, 'extensions'>) => openExtension(b)?.status === ExtensionStatus.AwaitingPayment;

// اقتراح أولي: يوم إضافي بنفس الساعة ("2026-12-03T10:00" -> "2026-12-04T10:00")
export function suggestExtension(returnAt: string, days = 1): string {
  const [d, t = '10:00'] = returnAt.slice(0, 16).split('T');
  const [y, m, day] = d.split('-').map(Number);
  const next = new Date(Date.UTC(y, m - 1, day + days));
  return `${next.toISOString().slice(0, 10)}T${t.slice(0, 5)}`;
}

// الموعد الجديد بعد الحالي (مقارنة نصية آمنة لصيغة yyyy-MM-ddTHH:mm)
export const validExtension = (currentReturnAt: string, candidate: string) =>
  /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}/.test(candidate) && candidate.slice(0, 16) > currentReturnAt.slice(0, 16);

// التأمين

// الخطة المطبقة إن لم يختر العميل: «المشمولة» إن وجدت (مطابق لـ BookingService.PrepareAsync)
export const includedPlan = <T extends { isIncluded: boolean }>(plans: readonly T[] | undefined) => plans?.find((p) => p.isIncluded) ?? null;

// الاختيار الفعلي: المختارة صراحة، أو المشمولة؛ «بلا تأمين» (null) ممكن فقط إن لا مشمولة
export function effectivePlanId(plans: readonly { id: number; isIncluded: boolean }[] | undefined, chosen: number | null | undefined): number | undefined {
  if (chosen != null && plans?.some((p) => p.id === chosen)) return chosen;
  return includedPlan(plans)?.id ?? undefined;
}

// بنود الشروط المحفوظة في الحجز (سطر لكل بند)
export const termLines = (text: string | null | undefined): string[] => (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean);

// التوصيل

// إحداثيات من رابط Google Maps أو نص «lat, lng» - الروابط المختصرة (maps.app.goo.gl) لا تحمل إحداثيات
export function parseLatLng(text: string): { latitude: number; longitude: number } | null {
  const t = decodeURIComponent(text.trim());
  const patterns = [/@(-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/, /[?&](?:q|query|ll|destination|center)=(-?\d{1,2}\.\d+),\s*(-?\d{1,3}\.\d+)/, /!3d(-?\d{1,2}\.\d+)!4d(-?\d{1,3}\.\d+)/, /^(-?\d{1,2}\.\d+)\s*,\s*(-?\d{1,3}\.\d+)$/];
  for (const re of patterns) {
    const m = t.match(re);
    if (!m) continue;
    const latitude = Number(m[1]);
    const longitude = Number(m[2]);
    if (Math.abs(latitude) <= 90 && Math.abs(longitude) <= 180 && (latitude !== 0 || longitude !== 0)) return { latitude, longitude };
  }
  return null;
}

// تقدير للعرض فقط (الخادم يحسب): مطابق لـ BL.Pricing.DeliveryPricing
export function deliveryEstimate(
  branch: { latitude: number; longitude: number; deliveryBaseFee?: number; deliveryFeePerKm?: number | null; deliveryRadiusKm: number | null },
  at: { latitude: number; longitude: number }
): { km: number; fee: number; inRange: boolean } {
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(at.latitude - branch.latitude);
  const dLng = rad(at.longitude - branch.longitude);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(rad(branch.latitude)) * Math.cos(rad(at.latitude)) * Math.sin(dLng / 2) ** 2;
  const km = Math.round(2 * 6371 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 1.3 * 10) / 10;
  const fee = (branch.deliveryBaseFee ?? 0) + (branch.deliveryFeePerKm ?? 0) * Math.ceil(km);
  return { km, fee: Math.round(fee * 100) / 100, inRange: km <= (branch.deliveryRadiusKm ?? 50) };
}

export interface LocationDraft {
  on: boolean;
  address: string;
  latitude: number | null;
  longitude: number | null;
}

export const emptyLocation: LocationDraft = { on: false, address: '', latitude: null, longitude: null };

// يرسل للخادم فقط حين يكتمل (عنوان + موقع)؛ الناقص يمنع التأكيد
export function toLocation(d: LocationDraft): BookingLocation | undefined {
  if (!d.on || d.address.trim().length < 5 || d.latitude == null || d.longitude == null) return undefined;
  return { address: d.address.trim(), latitude: d.latitude, longitude: d.longitude };
}
export const locationIncomplete = (d: LocationDraft) => d.on && !toLocation(d);

export const DAMAGE_OBJECTION_MIN = 10;

// سبب الاعتراض: 10 أحرف على الأقل (مثل الخادم)
export const validObjection = (reason: string) => reason.trim().length >= DAMAGE_OBJECTION_MIN;
