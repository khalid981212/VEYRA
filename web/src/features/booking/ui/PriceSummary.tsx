'use client';

import { useCurrency } from '@/shared/lib/CurrencyProvider';
import { useI18n } from '@/shared/i18n/I18nProvider';
import { money } from '@/shared/lib/format';

export interface PriceSummaryLine {
  label: string;
  amount: number;
  sub?: string;
  negative?: boolean;
}

// جدول السعر الموحد: صفحة الحجز وتفاصيل الحجز
export function PriceSummary({ lines, taxRate, taxAmount, subtotal, total, currency, deposit }: {
  lines: PriceSummaryLine[];
  taxRate: number;
  taxAmount: number;
  subtotal: number;
  total: number;
  currency: string;
  deposit?: number;
}) {
  const { t, lang, fmt } = useI18n();
  const approx = useCurrency().show(total, currency, lang);
  return (
    <div className="price-summary">
      <ul>
        {lines.map((l, i) => (
          <li key={i} className={l.negative ? 'neg' : ''}>
            <span>{l.label}{l.sub && <small className="muted"> {l.sub}</small>}</span>
            <span>{l.negative ? '− ' : ''}{money(l.amount, currency, lang)}</span>
          </li>
        ))}
        {taxAmount > 0 && (
          <>
            <li className="sep"><span>{t.checkout.subtotal}</span><span>{money(subtotal, currency, lang)}</span></li>
            <li><span>{fmt(t.checkout.vat, { r: +taxRate.toFixed(2) })}</span><span>{money(taxAmount, currency, lang)}</span></li>
          </>
        )}
      </ul>
      <div className="price-total"><span>{t.checkout.total}</span><b>{money(total, currency, lang)}</b></div>
      {approx.converted && <p className="price-approx">{approx.text} · {t.cur.note}</p>}
      {deposit != null && deposit > 0 && <p className="muted small">{t.checkout.deposit}: {money(deposit, currency, lang)}</p>}
    </div>
  );
}
