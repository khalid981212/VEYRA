import { http, httpBlob } from '@/shared/api/http';
import type { Paged } from '@/shared/api/types';
import type {
  AvailableGateway, BookingCreated, BookingDetails, BookingExtension, BookingListItem, BookingPrice, CheckoutStarted, ExtensionQuote,
  CreateBookingRequest, CreateReviewRequest, QuoteRequest, VehicleAddon, InsurancePlan
} from '../model/types';

const b = (n: string) => `/bookings/${encodeURIComponent(n)}`;

export const bookingApi = {
  addons: (vehicleId: number) => http<VehicleAddon[]>(`/vehicles/${vehicleId}/addons`, { auth: false }),
  insurancePlans: (vehicleId: number) => http<InsurancePlan[]>(`/vehicles/${vehicleId}/insurance-plans`, { auth: false }),
  quote: (dto: QuoteRequest, signal?: AbortSignal) => http<BookingPrice>('/bookings/quote', { method: 'POST', body: dto, signal }),
  create: (dto: CreateBookingRequest) => http<BookingCreated>('/bookings', { method: 'POST', body: dto, idempotent: true }),
  mine: (q: { upcomingOnly?: boolean; page?: number; pageSize?: number }) => http<Paged<BookingListItem>>('/bookings', { query: { ...q } }),
  details: (n: string) => http<BookingDetails>(b(n)),
  cancel: (n: string, reason?: string) => http<null>(`${b(n)}/cancel`, { method: 'POST', body: { reason }, idempotent: true }),
  paymentMethods: (n: string) => http<AvailableGateway[]>(`${b(n)}/payment-methods`),
  pay: (n: string, gateway: string, locale: string) => http<CheckoutStarted>(`${b(n)}/pay`, { method: 'POST', body: { gateway, locale }, idempotent: true }),
  review: (n: string, dto: CreateReviewRequest) => http<null>(`${b(n)}/review`, { method: 'POST', body: dto, idempotent: true }),
  reviewPhotos: (n: string, files: File[]) => {
    const form = new FormData();
    files.forEach((f) => form.append('files', f));
    return http<null>(`${b(n)}/review/photos`, { method: 'POST', body: form });
  },
  acceptDamage: (n: string, id: number) => http<null>(`${b(n)}/damages/${id}/accept`, { method: 'POST' }),
  objectDamage: (n: string, id: number, reason: string) => http<null>(`${b(n)}/damages/${id}/object`, { method: 'POST', body: { reason }, idempotent: true }),
  invoice: (n: string) => httpBlob(`${b(n)}/invoice`),
  extensionQuote: (n: string, returnAt: string, signal?: AbortSignal) => http<ExtensionQuote>(`${b(n)}/extension/quote`, { query: { returnAt }, signal }),
  requestExtension: (n: string, returnAt: string, note?: string) => http<BookingExtension>(`${b(n)}/extension`, { method: 'POST', body: { returnAt, note }, idempotent: true }),
  cancelExtension: (n: string) => http<null>(`${b(n)}/extension`, { method: 'DELETE' }),
  extensionPaymentMethods: (n: string) => http<AvailableGateway[]>(`${b(n)}/extension/payment-methods`),
  payExtension: (n: string, gateway: string, locale: string) => http<CheckoutStarted>(`${b(n)}/extension/pay`, { method: 'POST', body: { gateway, locale }, idempotent: true })
};
