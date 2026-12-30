import { useEffect, useMemo, useState } from 'react';
import { useMutation, useQuery } from '@tanstack/react-query';
import { useDebounced } from '@/shared/lib/useDebounced';
import { bookingApi } from '../api/bookingApi';
import { clampQuantity, effectivePlanId, emptyLocation, locationIncomplete, paymentOptions, toLocation, toSelection, type LocationDraft } from '../model/rules';
import type { CreateBookingRequest } from '../model/types';

type DriverInput = Pick<CreateBookingRequest, 'driverName' | 'driverPhone' | 'driverEmail' | 'driverAge' | 'notes'>;

// كل حالة صفحة الحجز: الإضافات، الكوبون، السعر الحي من الخادم، وطريقة الدفع
export function useCheckout(vehicleId: number, pickupAt: string, returnAt: string, allowedPaymentModes: number) {
  const options = paymentOptions(allowedPaymentModes);
  const addons = useQuery({ queryKey: ['booking', 'addons', vehicleId], queryFn: () => bookingApi.addons(vehicleId), enabled: vehicleId > 0 });
  const plans = useQuery({ queryKey: ['booking', 'insurance', vehicleId], queryFn: () => bookingApi.insurancePlans(vehicleId), enabled: vehicleId > 0 });
  // undefined = لم يختر (تطبق المشمولة) | null = بلا تأمين إضافي (حين لا مشمولة)
  const [chosenPlan, setChosenPlan] = useState<number | null | undefined>();

  const [quantities, setQuantities] = useState<Record<number, number>>({});
  const [coupon, setCoupon] = useState<string | undefined>();
  const [couponMessage, setCouponMessage] = useState<string | null>(null);
  const [paymentMode, setPaymentMode] = useState<number>(options.preferred);

  const selection = useMemo(() => toSelection(quantities), [quantities]);
  const insurancePlanId = effectivePlanId(plans.data, chosenPlan);
  const [delivery, setDelivery] = useState<LocationDraft>(emptyLocation);
  const [collection, setCollection] = useState<LocationDraft>(emptyLocation);
  const request = {
    vehicleId, pickupAt, returnAt, addons: selection, insurancePlanId,
    delivery: toLocation(delivery), collection: toLocation(collection), couponCode: coupon
  };

  // العنوان يكتب حرفا حرفا - السعر يطلب بعد توقف الكتابة (المفتاح بقيمة ثابتة لا بكائن جديد كل render)
  const quoteRequest = useDebounced(JSON.stringify(request));
  const quote = useQuery({
    queryKey: ['booking', 'quote', quoteRequest],
    queryFn: ({ signal }) => bookingApi.quote(JSON.parse(quoteRequest), signal),
    placeholderData: (prev) => prev,
    staleTime: 30_000
  });

  // كوبون رفضه الخادم: نحفظ السبب ونعيد السعر بدونه
  const rejected = coupon ? quote.data?.couponError : null;
  useEffect(() => {
    if (rejected) {
      setCouponMessage(rejected);
      setCoupon(undefined);
    }
  }, [rejected]);

  // يرسل رمز آخر عرض سعر: لو تغير السعر يرفض الخادم ونعيد جلب التفصيل الجديد ليراه العميل قبل التأكيد
  const create = useMutation({
    mutationFn: (driver: DriverInput) => bookingApi.create({ ...request, ...driver, paymentMode, quoteToken: quote.data?.quoteToken ?? null }),
    onError: () => { void quote.refetch(); }
  });

  return {
    addons,
    insurance: { plans, selected: insurancePlanId ?? null, choose: setChosenPlan },
    delivery: { delivery, setDelivery, collection, setCollection, incomplete: locationIncomplete(delivery) || locationIncomplete(collection) },
    quote,
    create,
    options,
    paymentMode,
    setPaymentMode,
    quantityOf: (addonId: number) => quantities[addonId] ?? 0,
    setQuantity: (addonId: number, q: number, max: number) => setQuantities((s) => ({ ...s, [addonId]: clampQuantity(q, max) })),
    coupon: {
      applied: coupon && quote.data?.couponCode ? quote.data.couponCode : null,
      message: couponMessage,
      apply: (code: string) => {
        setCouponMessage(null);
        setCoupon(code.trim() || undefined);
      },
      remove: () => setCoupon(undefined),
      clearMessage: () => setCouponMessage(null)
    }
  };
}
