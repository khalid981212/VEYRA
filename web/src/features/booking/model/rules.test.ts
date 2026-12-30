import { describe, expect, it } from 'vitest';
import { deliveryEstimate, emptyLocation, locationIncomplete, parseLatLng, toLocation, effectivePlanId, includedPlan, termLines, bookingPriceLines, clampQuantity, formatCountdown, outcomeIsOk, parseOutcome, paymentOptions, refundPreview, secondsLeft, statusTone, toSelection, openExtension, extensionAwaitsPayment, isOpenExtension, suggestExtension, validExtension, validObjection } from './rules';
import { BookingStatus, PaymentModes, type BookingDetails } from './types';

describe('paymentOptions', () => {
  it('online + branch prefers online', () => {
    const o = paymentOptions(PaymentModes.FullOnline | PaymentModes.PayAtBranch);
    expect(o).toMatchObject({ online: true, branch: true, any: true, preferred: PaymentModes.FullOnline });
  });
  it('branch only', () => {
    expect(paymentOptions(PaymentModes.PayAtBranch)).toMatchObject({ online: false, branch: true, preferred: PaymentModes.PayAtBranch });
  });
  it('deposit flag alone allows neither mode shown in the UI', () => {
    expect(paymentOptions(PaymentModes.DepositOnline).any).toBe(false);
  });
});

describe('addons', () => {
  it('selection drops zero quantities', () => {
    expect(toSelection({ 1: 2, 2: 0, 3: 1 })).toEqual([{ addonId: 1, quantity: 2 }, { addonId: 3, quantity: 1 }]);
  });
  it('clamps between 0 and max', () => {
    expect(clampQuantity(-1, 3)).toBe(0);
    expect(clampQuantity(5, 3)).toBe(3);
    expect(clampQuantity(1, 0)).toBe(1);
  });
});

describe('countdown', () => {
  const now = Date.UTC(2026, 10, 19, 10, 0, 0);
  it('treats server time without zone as UTC', () => {
    expect(secondsLeft('2026-11-19T10:25:00', now)).toBe(1500);
    expect(secondsLeft('2026-11-19T10:25:00Z', now)).toBe(1500);
  });
  it('never negative, null without expiry', () => {
    expect(secondsLeft('2026-11-19T09:00:00', now)).toBe(0);
    expect(secondsLeft(null, now)).toBeNull();
  });
  it('formats mm:ss', () => {
    expect(formatCountdown(1500)).toBe('25:00');
    expect(formatCountdown(65)).toBe('01:05');
  });
});

describe('statusTone', () => {
  it('maps every status', () => {
    expect(statusTone(BookingStatus.PendingPayment)).toBe('warn');
    expect(statusTone(BookingStatus.Confirmed)).toBe('ok');
    expect(statusTone(BookingStatus.Completed)).toBe('done');
    expect(statusTone(BookingStatus.NoShow)).toBe('bad');
    expect(statusTone(BookingStatus.Expired)).toBe('off');
  });
});

describe('refundPreview', () => {
  it('only for paid bookings', () => {
    expect(refundPreview({ paidAmount: 0, cancellationRefundPercent: 100 })).toBeNull();
    expect(refundPreview({ paidAmount: 100, cancellationRefundPercent: null })).toBeNull();
  });
  it('full / partial / none', () => {
    expect(refundPreview({ paidAmount: 100, cancellationRefundPercent: 100 })).toBe('full');
    expect(refundPreview({ paidAmount: 100, cancellationRefundPercent: 50 })).toBe('partial');
    expect(refundPreview({ paidAmount: 100, cancellationRefundPercent: 0 })).toBe('none');
  });
});

describe('bookingPriceLines', () => {
  const base = {
    rentalAmount: 1050, addons: [{ name: 'Child seat', pricingType: 2, unitPrice: 50, quantity: 2, days: 3, total: 300 }],
    discountAmount: 100, couponCode: 'WELCOME', extraKmCharge: 30, extraKm: 20,
    charges: [{ chargeType: 1, description: 'Fuel', amount: 40, taxAmount: 2 }], cancellationFee: 0
  } as unknown as BookingDetails;

  it('keeps invoice order and folds charge tax', () => {
    expect(bookingPriceLines(base).map((l) => [l.kind, l.amount])).toEqual([
      ['rental', 1050], ['addon', 300], ['discount', 100], ['extraKm', 30], ['charge', 42]
    ]);
  });
  it('discount is negative and carries the coupon', () => {
    expect(bookingPriceLines(base)[2]).toMatchObject({ negative: true, label: 'WELCOME' });
  });
});

describe('payment outcome', () => {
  it('unknown values are failures', () => {
    expect(parseOutcome('success')).toBe('success');
    expect(parseOutcome('hacked')).toBe('failed');
    expect(parseOutcome(null)).toBe('failed');
    expect(outcomeIsOk('pending')).toBe(true);
    expect(outcomeIsOk('cancelled')).toBe(false);
  });
});

describe('booking extension', () => {
  const ext = (status: number) => ({ id: status, status, statusLabel: '', previousReturnAt: '', requestedReturnAt: '', totalAmount: 0, currencyCode: 'AED', expiresAt: null, customerNote: null, decisionNote: null, createdDate: '', appliedAt: null });

  it('finds the open extension', () => {
    expect(openExtension({ extensions: [ext(2), ext(0)] })?.status).toBe(0);
    expect(openExtension({ extensions: [ext(2), ext(3)] })).toBeNull();
    expect(extensionAwaitsPayment({ extensions: [ext(1)] })).toBe(true);
    expect(isOpenExtension(4)).toBe(false);
  });

  it('suggests the next day at the same time, across month ends', () => {
    expect(suggestExtension('2026-12-03T10:00:00')).toBe('2026-12-04T10:00');
    expect(suggestExtension('2026-12-31T18:30')).toBe('2027-01-01T18:30');
  });

  it('accepts only later, well-formed times', () => {
    expect(validExtension('2026-12-03T10:00:00', '2026-12-03T12:00')).toBe(true);
    expect(validExtension('2026-12-03T10:00:00', '2026-12-03T10:00')).toBe(false);
    expect(validExtension('2026-12-03T10:00:00', '')).toBe(false);
  });
});

describe('insurance', () => {
  const plans = [{ id: 1, isIncluded: false }, { id: 2, isIncluded: true }, { id: 3, isIncluded: false }];
  it('falls back to the included plan', () => {
    expect(includedPlan(plans)?.id).toBe(2);
    expect(effectivePlanId(plans, undefined)).toBe(2);
    expect(effectivePlanId(plans, 3)).toBe(3);
    expect(effectivePlanId(plans, 99)).toBe(2);
    expect(effectivePlanId([{ id: 1, isIncluded: false }], null)).toBeUndefined();
    expect(effectivePlanId(undefined, 1)).toBeUndefined();
  });
  it('splits saved terms into items', () => {
    expect(termLines('A\n\n B \n')).toEqual(['A', 'B']);
    expect(termLines(null)).toEqual([]);
  });
});

describe('delivery', () => {
  it('parses coordinates from Google Maps links and plain text', () => {
    expect(parseLatLng('https://www.google.com/maps/place/Dubai+Mall/@25.1972,55.2744,17z')).toEqual({ latitude: 25.1972, longitude: 55.2744 });
    expect(parseLatLng('https://maps.google.com/?q=25.2048,55.2708')).toEqual({ latitude: 25.2048, longitude: 55.2708 });
    expect(parseLatLng('https://www.google.com/maps/place/x/data=!3d25.08!4d55.14')).toEqual({ latitude: 25.08, longitude: 55.14 });
    expect(parseLatLng(' 25.1, 55.2 ')).toEqual({ latitude: 25.1, longitude: 55.2 });
    expect(parseLatLng('https://maps.app.goo.gl/AbC123')).toBeNull();
    expect(parseLatLng('0.0, 0.0')).toBeNull();
  });

  it('estimates distance and fee like the server', () => {
    const branch = { latitude: 25.2048, longitude: 55.2708, deliveryBaseFee: 50, deliveryFeePerKm: 2, deliveryRadiusKm: 30 };
    const near = deliveryEstimate(branch, { latitude: 25.2048, longitude: 55.2708 });
    expect(near).toEqual({ km: 0, fee: 50, inRange: true });
    const far = deliveryEstimate(branch, { latitude: 24.4539, longitude: 54.3773 }); // أبوظبي
    expect(far.inRange).toBe(false);
    expect(far.km).toBeGreaterThan(150);
  });

  it('sends a location only when complete', () => {
    expect(toLocation(emptyLocation)).toBeUndefined();
    expect(locationIncomplete({ on: true, address: 'Marina Walk', latitude: null, longitude: null })).toBe(true);
    expect(toLocation({ on: true, address: ' Marina Walk ', latitude: 25.08, longitude: 55.14 })).toEqual({ address: 'Marina Walk', latitude: 25.08, longitude: 55.14 });
  });
});

describe('damage objection', () => {
  it('needs a real reason', () => {
    expect(validObjection('لا')).toBe(false);
    expect(validObjection('  الخدش كان موجودا عند التسليم  ')).toBe(true);
  });
});
