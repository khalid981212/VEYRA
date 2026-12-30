import { describe, expect, it } from 'vitest';
import { keepsKey, keyFor, newKey, release } from './idempotency';

describe('idempotency keys', () => {
  it('reuses the key for the same attempt (retry after network loss)', () => {
    const a = keyFor('POST /bookings', { vehicleId: 1 });
    expect(keyFor('POST /bookings', { vehicleId: 1 })).toBe(a);
    release('POST /bookings');
  });

  it('issues a new key when the payload changes or after a final answer', () => {
    const a = keyFor('POST /x/pay', { gateway: 'stripe' });
    const b = keyFor('POST /x/pay', { gateway: 'paypal' });
    expect(b).not.toBe(a);
    release('POST /x/pay');
    expect(keyFor('POST /x/pay', { gateway: 'paypal' })).not.toBe(b);
    release('POST /x/pay');
  });

  it('keeps the key only when no final answer arrived', () => {
    expect(keepsKey(0)).toBe(true);
    expect(keepsKey(409)).toBe(true);
    expect(keepsKey(200)).toBe(false);
    expect(keepsKey(400)).toBe(false);
  });

  it('generates server-acceptable keys', () => {
    expect(newKey()).toMatch(/^[A-Za-z0-9_-]{8,64}$/);
  });
});
