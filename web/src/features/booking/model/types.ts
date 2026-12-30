// مطابقة لـ BookingDtos وPaymentDtos - أوقات الحجز محلية الفرع، وexpiresAt وسجل الحالات UTC

export const BookingStatus = {
  PendingPayment: 0, PendingConfirmation: 1, Confirmed: 2, PickedUp: 3, Completed: 4,
  Cancelled: 5, Rejected: 6, Expired: 7, NoShow: 8
} as const;

export const PaymentModes = { FullOnline: 1, DepositOnline: 2, PayAtBranch: 4 } as const;
export const AddonPricing = { PerRental: 1, PerDay: 2 } as const;

export interface VehicleAddon {
  addonId: number;
  name: string;
  description: string | null;
  iconName: string;
  pricingType: number;
  maxQuantity: number;
  price: number;
  currencyCode: string;
}

// خطة تأمين الشركة كما تعرض قبل الدفع (BL.Dtos.VehicleInsurancePlanDto)
export interface InsurancePlan {
  id: number;
  name: string;
  summary: string | null;
  coverage: string[];
  exclusions: string[];
  dailyPrice: number;
  deductible: number;
  coverageLimit: number | null; // null = حتى قيمة المركبة
  isIncluded: boolean;
  currencyCode: string;
}

// نسخة الشروط المحفوظة في الحجز - البنود نص سطر لكل بند
export interface BookingInsurance {
  name: string;
  summary: string | null;
  coverage: string;
  exclusions: string | null;
  dailyPrice: number;
  days: number;
  total: number;
  deductible: number;
  coverageLimit: number | null;
  isIncluded: boolean;
}

export const DeliveryKind = { Delivery: 1, Collection: 2 } as const;
export const DeliveryTaskStatus = { Scheduled: 0, OnTheWay: 1, Done: 2 } as const;

export interface BookingLocation {
  address: string;
  latitude: number;
  longitude: number;
}

export interface BookingDelivery {
  id: number;
  kind: number;
  address: string;
  latitude: number;
  longitude: number;
  distanceKm: number;
  fee: number;
  status: number;
  statusChangedAt: string | null;
}

export interface AddonSelection {
  addonId: number;
  quantity: number;
}

export interface QuoteRequest {
  vehicleId: number;
  pickupAt: string;
  returnAt: string;
  addons: AddonSelection[];
  insurancePlanId?: number;
  delivery?: BookingLocation;
  collection?: BookingLocation;
  couponCode?: string;
}

export interface CreateBookingRequest extends QuoteRequest {
  paymentMode: number;
  quoteToken?: string | null;      // الحجز يرفض إن ارتفع السعر عما عرض (ويعاد عرض السعر)
  driverName: string;
  driverPhone: string;
  driverEmail?: string;
  driverAge: number;
  notes?: string;
}

export interface BookingPriceLine {
  kind: 'rental' | 'addon' | string;
  label: string;
  quantity: number;
  unitLabel: string;
  unitPrice: number;
  total: number;
}

export interface BookingPrice {
  currencyCode: string;
  pricingUnit: number;
  billableDays: number;
  billableHours: number;
  lines: BookingPriceLine[];
  rentalAmount: number;
  addonsAmount: number;
  insuranceAmount?: number;
  discountAmount: number;
  couponCode: string | null;
  couponError: string | null;
  subtotalAmount: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  securityDeposit: number;
  includedKm: number | null;
  extraKmFee: number | null;
  quoteToken?: string | null;      // عرض السعر المحفوظ - يرسل مع الإنشاء
  quoteExpiresAt?: string | null;
}

export interface BookingCreated {
  id: number;
  bookingNumber: string;
  status: number;
  statusLabel: string;
  paymentMode: number;
  expiresAt: string | null; // UTC
  totalAmount: number;
  currencyCode: string;
  requiresPayment: boolean;
}

export interface BookingListItem {
  id: number;
  bookingNumber: string;
  vehicleTitle: string;
  vehicleImageUrl: string | null;
  companyName: string;
  branchName: string;
  pickupAt: string;
  returnAt: string;
  totalAmount: number;
  currencyCode: string;
  paymentMode: number;
  paymentStatus: number;
  status: number;
  readyForPickup?: boolean; // مؤكد + جهز الفرع المركبة
  disputed?: boolean; // اعتراض أضرار مفتوح
  createdDate: string;
}

export interface BookingAddonLine {
  name: string;
  pricingType: number;
  unitPrice: number;
  quantity: number;
  days: number;
  total: number;
}

export interface BookingPayment {
  id: number;
  gatewayName: string;
  amount: number;
  currencyCode: string;
  status?: number;
  createdDate?: string;
}

export interface BookingCharge {
  chargeType: number;
  description: string;
  amount: number;
  taxAmount: number;
}

export interface BookingHistory {
  fromStatus: number;
  toStatus: number;
  actor: number;
  reason: string | null;
  createdDate: string; // UTC
}

export interface BookingDetails {
  id: number;
  bookingNumber: string;
  status: number;
  readyForPickup?: boolean; // مؤكد + جهز الفرع المركبة
  disputed?: boolean; // اعتراض أضرار مفتوح
  createdDate: string;
  expiresAt: string | null; // UTC
  vehicleId: number;
  vehicleTitle: string;
  vehicleImageUrl: string | null;
  plateNumber: string | null;
  companyName: string;
  branchName: string;
  branchAddress: string;
  branchPhone: string | null;
  branchLatitude: number;
  branchLongitude: number;
  driverName: string;
  driverPhone: string;
  driverEmail: string | null;
  driverAge: number;
  customerNotes: string | null;
  pickupAt: string;
  returnAt: string;
  currencyCode: string;
  billableDays: number;
  billableHours: number;
  rentalAmount: number;
  addonsAmount: number;
  insuranceAmount?: number;
  discountAmount: number;
  couponCode: string | null;
  subtotalAmount: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  securityDeposit: number;
  includedKm: number | null;
  extraKmFee: number | null;
  paymentMode: number;
  paymentStatus: number;
  paidAmount: number;
  cancelledAt: string | null;
  cancellationReason: string | null;
  actualPickupAt: string | null;
  actualReturnAt: string | null;
  extraKm: number | null;
  extraKmCharge: number | null;
  addons: BookingAddonLine[];
  insurance: BookingInsurance | null;
  deliveries: BookingDelivery[];
  payments: BookingPayment[];
  review: { rating: number; comment: string | null; companyReply: string | null; photos: string[]; photoSlots: number } | null;
  canReview: boolean;
  invoiceNumber: string | null;
  charges: BookingCharge[];
  chargesAmount: number;
  deposit: BookingDeposit | null;
  damages: DamageReport[];
  cancellationFee: number;
  canCancel: boolean;
  cancellationRefundPercent: number | null;
  freeCancellationUntil: string | null;
  vehicleChangedAt?: string | null;   // الشركة غيرت المركبة - إلغاء مجاني كامل
  history: BookingHistory[];
  extensions: BookingExtension[];
  canExtend: boolean;
}

// تمديد الحجز - الأوقات بتوقيت الفرع، expiresAt بتوقيت UTC
export const ExtensionStatus = { PendingApproval: 0, AwaitingPayment: 1, Applied: 2, Rejected: 3, Cancelled: 4, Expired: 5 } as const;

export interface BookingExtension {
  id: number;
  status: number;
  statusLabel: string;
  previousReturnAt: string;
  requestedReturnAt: string;
  totalAmount: number;
  currencyCode: string;
  expiresAt: string | null;
  customerNote: string | null;
  decisionNote: string | null;
  createdDate: string;
  appliedAt: string | null;
}

export interface ExtensionQuote {
  currentReturnAt: string;
  newReturnAt: string;
  billableDays: number;
  billableHours: number;
  currencyCode: string;
  lines: { kind: string; label: string; quantity: number; unitLabel: string; unitPrice: number; total: number }[];
  rentalAmount: number;
  addonsAmount: number;
  insuranceAmount?: number;
  subtotalAmount: number;
  taxRate: number;
  taxAmount: number;
  totalAmount: number;
  newBookingTotal: number;
  requiresApproval: boolean;
  requiresOnlinePayment: boolean;
}

export interface AvailableGateway {
  code: string;
  name: string;
  chargeCurrency: string;
  chargeAmount: number;
}

export interface CheckoutStarted {
  paymentId: number;
  gateway: string;
  redirectUrl: string;
  chargeAmount: number;
  chargeCurrency: string;
}

export interface CreateReviewRequest {
  rating: number;
  vehicleRating?: number;
  serviceRating?: number;
  comment?: string;
}

// وديعة الضمان: تسجل عند التسليم وتسوى مرة بعد الإرجاع (Status: 1 محتجزة، 2 أعيدت، 3 خصم جزئي، 4 خصم كامل، 5 إعفاء)
export interface BookingDeposit {
  amount: number;
  currencyCode: string;
  method: number;
  status: number;
  note: string | null;
  heldAt: string;
  capturedAmount: number;
  releasedAmount: number;
  captureReason: string | null;
  settledAt: string | null;
}

// تقرير ضرر (Status: 1 بانتظار الشركة، 2 معتمد، 3 مرفوض، 4 اعتراض لدى المنصة، 5 قرار نهائي)
export interface DamageReport {
  id: number;
  description: string;
  proposedAmount: number;
  currencyCode: string;
  status: number;
  reportedAt: string;
  approvedAmount: number | null;
  decisionNote: string | null;
  decidedAt: string | null;
  customerAcceptedAt: string | null;
  objectionReason: string | null;
  objectedAt: string | null;
  finalAmount: number | null;
  resolutionNote: string | null;
  resolvedAt: string | null;
  effectiveAmount: number;
  objectionDeadline: string | null;
  canObject: boolean;
}
