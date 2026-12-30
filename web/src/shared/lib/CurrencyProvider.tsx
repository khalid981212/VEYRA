'use client';

import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import type { Lang } from '@/shared/i18n/config';
import { convert, readSavedCurrency, resolveCurrency, saveCurrency, type DisplayCurrency } from './currency';
import { money } from './format';

interface Shown {
  text: string;          // المبلغ كما يعرض (محولا بـ ≈ إن اختار الزائر عملة أخرى)
  original: string;      // بعملته الأصلية - عملة الحجز والدفع
  converted: boolean;
}

interface CurrencyContextValue {
  currencies: DisplayCurrency[];
  selected: string | null;   // null = عملة كل مركبة كما هي
  select: (code: string | null) => void;
  show: (amount: number | null | undefined, currency: string, lang: Lang) => Shown;
}

const CurrencyContext = createContext<CurrencyContextValue | null>(null);

// الاختيار يقرأ بعد التحميل فقط: أول رسم مطابق لما رسمه الخادم (بلا اختلاف ترطيب)
export function CurrencyProvider({ currencies, children }: { currencies: DisplayCurrency[]; children: ReactNode }) {
  const [saved, setSaved] = useState<string | null>(null);
  useEffect(() => setSaved(readSavedCurrency()), []);

  const selected = resolveCurrency(saved, currencies);

  const select = useCallback((code: string | null) => {
    saveCurrency(code);
    setSaved(code);
  }, []);

  const show = useCallback(
    (amount: number | null | undefined, currency: string, lang: Lang): Shown => {
      const original = money(amount, currency, lang);
      if (amount == null || !selected || selected === currency) return { text: original, original, converted: false };
      const value = convert(amount, currency, selected, currencies);
      return value == null ? { text: original, original, converted: false } : { text: `≈ ${money(value, selected, lang)}`, original, converted: true };
    },
    [selected, currencies]
  );

  const value = useMemo(() => ({ currencies, selected, select, show }), [currencies, selected, select, show]);
  return <CurrencyContext.Provider value={value}>{children}</CurrencyContext.Provider>;
}

const fallback: CurrencyContextValue = {
  currencies: [],
  selected: null,
  select: () => undefined,
  show: (amount, currency, lang) => {
    const text = money(amount, currency, lang);
    return { text, original: text, converted: false };
  }
};

export const useCurrency = () => useContext(CurrencyContext) ?? fallback;
