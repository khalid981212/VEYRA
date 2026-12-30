import { describe, expect, it } from 'vitest';
import { loginUrl, safeNext } from './redirect';

describe('safeNext', () => {
  it('allows internal paths', () => {
    expect(safeNext('/bookings/VY-1?x=1')).toBe('/bookings/VY-1?x=1');
  });
  it('blocks external and protocol-relative redirects', () => {
    expect(safeNext('https://evil.com')).toBe('/');
    expect(safeNext('//evil.com')).toBe('/');
    expect(safeNext('/\\evil.com')).toBe('/');
    expect(safeNext(null)).toBe('/');
  });
  it('builds an encoded login url', () => {
    expect(loginUrl('/checkout/7?pickupAt=a&returnAt=b')).toBe('/login?next=%2Fcheckout%2F7%3FpickupAt%3Da%26returnAt%3Db');
  });
});
