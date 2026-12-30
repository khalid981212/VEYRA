import { describe, expect, it } from 'vitest';
import { convert, resolveCurrency, type DisplayCurrency } from './currency';

const c = (code: string, rateToBase: number, decimalPlaces = 2): DisplayCurrency => ({
  code, name: code, nameEn: code, symbol: code, decimalPlaces, rateToBase, isBase: rateToBase === 1
});
const list = [c('AED', 1), c('USD', 3.6725), c('SAR', 0.9793), c('KWD', 11.95, 3)];

describe('display currency', () => {
  it('converts through the base rate', () => {
    expect(convert(367.25, 'AED', 'USD', list)).toBe(100);
    expect(convert(100, 'USD', 'AED', list)).toBe(367.25);
    expect(convert(100, 'USD', 'SAR', list)).toBe(375.01);
  });

  it('respects the target decimal places', () => {
    expect(convert(100, 'AED', 'KWD', list)).toBe(8.368);
  });

  it('returns the same amount for the same currency and null for unknown ones', () => {
    expect(convert(50, 'AED', 'AED', list)).toBe(50);
    expect(convert(50, 'AED', 'EUR', list)).toBeNull();
  });

  it('ignores a saved currency that is no longer active', () => {
    expect(resolveCurrency('USD', list)).toBe('USD');
    expect(resolveCurrency('EUR', list)).toBeNull();
    expect(resolveCurrency(null, list)).toBeNull();
  });
});
