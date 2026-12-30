import { describe, expect, it } from 'vitest';
import { stepMin } from './format';

describe('stepMin', () => {
  it('rounds the minimum down to the half hour so round times stay valid', () => {
    expect(stepMin('2026-11-23T09:02')).toBe('2026-11-23T09:00');
    expect(stepMin('2026-11-23T09:47')).toBe('2026-11-23T09:30');
    expect(stepMin('2026-11-23T10:00')).toBe('2026-11-23T10:00');
  });
  it('leaves empty or partial values untouched', () => {
    expect(stepMin('')).toBe('');
    expect(stepMin('2026-11')).toBe('2026-11');
  });
});
