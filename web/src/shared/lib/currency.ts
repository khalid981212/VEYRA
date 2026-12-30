// عملة العرض: تحويل تقريبي بسعر اليوم للتصفح فقط - الحجز والدفع بعملة الشركة دائما
//   amount(A) × A.rateToBase ÷ B.rateToBase = amount(B)

export interface DisplayCurrency {
  code: string;
  name: string;
  nameEn: string;
  symbol: string;
  decimalPlaces: number;
  rateToBase: number;
  isBase: boolean;
}

export const CURRENCY_STORAGE_KEY = 'rivaro.currency';

export function convert(amount: number, from: string, to: string, list: DisplayCurrency[]): number | null {
  if (from === to) return amount;
  const a = list.find((c) => c.code === from);
  const b = list.find((c) => c.code === to);
  if (!a || !b || a.rateToBase <= 0 || b.rateToBase <= 0) return null;
  const factor = 10 ** Math.max(0, b.decimalPlaces);
  return Math.round(((amount * a.rateToBase) / b.rateToBase) * factor) / factor;
}

// العملة المختارة صالحة فقط إن كانت ضمن العملات الفعالة
export function resolveCurrency(saved: string | null | undefined, list: DisplayCurrency[]): string | null {
  if (!saved) return null;
  return list.some((c) => c.code === saved) ? saved : null;
}

export function readSavedCurrency(): string | null {
  try {
    return typeof window === 'undefined' ? null : window.localStorage.getItem(CURRENCY_STORAGE_KEY);
  } catch {
    return null;
  }
}

export function saveCurrency(code: string | null): void {
  try {
    if (code) window.localStorage.setItem(CURRENCY_STORAGE_KEY, code);
    else window.localStorage.removeItem(CURRENCY_STORAGE_KEY);
  } catch {
    /* وضع التصفح الخاص: يبقى الاختيار لهذه الجلسة فقط */
  }
}
