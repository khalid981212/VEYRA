// مطابقة لـ DTOs في BL/Dtos (camelCase) - التواريخ محلية الفرع بلا منطقة: 2026-12-01T10:00:00
import type { Paged } from '@/shared/api/types';

export interface SpecDisplay {
  name: string;
  unit: string | null;
  value: string;
}

export interface VehicleCard {
  id: number;
  slug: string;
  title: string;
  mainImageUrl: string | null;
  vehicleTypeId: number;
  vehicleTypeName: string;
  categoryName: string;
  year: number;
  seats: number | null;
  companyId: number;
  companyName: string;
  companyLogoUrl: string | null;
  branchId: number;
  branchName: string;
  cityName: string;
  isAirport: boolean;
  averageRating: number;
  reviewsCount: number;
  isFeatured: boolean;
  currencyCode: string;
  hourlyRate: number | null;
  dailyRate: number | null;
  securityDeposit: number;
  dailyMileageLimitKm: number | null;
  cardSpecs: SpecDisplay[];
  estimatedTotal: number | null;
  billableDays: number | null;
  billableHours: number | null;
}

export interface VehicleSearchQuery {
  cityId?: number;
  vehicleTypeId?: number;
  vehicleCategoryId?: number;
  brandId?: number;
  companyId?: number;
  minSeats?: number;
  minPrice?: number;
  maxPrice?: number;
  featureIds?: number[];
  isFeatured?: boolean;
  airportOnly?: boolean;
  pickupAt?: string;
  returnAt?: string;
  sort?: string;
  page?: number;
  pageSize?: number;
}

export interface VehicleImage {
  id: number;
  imageUrl: string;
  imageType: number;
  isMain: boolean;
  displayOrder: number;
}

export interface PublicFeature {
  name: string;
  iconName: string;
}

// حالة المنصة وتواصل الدعم (/catalog/site)
export interface SiteStatus {
  maintenanceMode: boolean;
  maintenanceMessage: string | null;
  supportEmail: string | null;
  supportPhone: string | null;
  supportWhatsApp: string | null;
}

export interface WorkingHour {
  dayOfWeek: number; // 0 = الأحد
  isClosed: boolean;
  openTime: string; // "08:00:00"
  closeTime: string;
}

export interface PublicBranch {
  id: number;
  name: string;
  address: string;
  cityName: string;
  latitude: number;
  longitude: number;
  phone: string | null;
  isAirport: boolean;
  supportsDelivery: boolean;
  deliveryRadiusKm: number | null;
  deliveryBaseFee?: number;
  deliveryFeePerKm?: number | null;
  timeZoneId: string;
  workingHours: WorkingHour[];
}

export interface PublicCompany {
  id: number;
  name: string;
  slug: string;
  logoUrl: string | null;
  averageRating: number;
  reviewsCount: number;
  isPlatformOwned: boolean;
  bookingConfirmationMode: number;
  allowedPaymentModes: number;
  freeCancellationHours: number;
  lateCancellationRefundPercent: number;
}

export interface PublicPricing {
  currencyCode: string;
  hourlyRate: number | null;
  dailyRate: number | null;
  weeklyRate: number | null;
  monthlyRate: number | null;
  minRentalHours: number;
  minRentalDays: number;
  maxRentalDays: number | null;
  securityDeposit: number;
  extraKmFee: number | null;
}

export interface VehicleDetails {
  id: number;
  slug: string;
  title: string;
  brandName: string;
  brandLogoUrl: string | null;
  modelName: string;
  year: number;
  color: string | null;
  description: string | null;
  seats: number | null;
  vehicleTypeId: number;
  vehicleTypeName: string;
  vehicleCategoryId: number;
  categoryName: string;
  averageRating: number;
  reviewsCount: number;
  requiresDrivingLicense: boolean;
  minDriverAge: number;
  minLicenseYears: number | null;
  dailyMileageLimitKm: number | null;
  images: VehicleImage[];
  features: PublicFeature[];
  specifications: SpecDisplay[];
  pricing: PublicPricing;
  branch: PublicBranch;
  company: PublicCompany;
}

export interface QuoteLine {
  label: string;
  quantity: number;
  unitLabel: string;
  unitPrice: number;
  total: number;
}

export interface RentalQuote {
  currencyCode: string;
  pickupAt: string;
  returnAt: string;
  pricingUnit: number;
  billableHours: number;
  billableDays: number;
  lines: QuoteLine[];
  subtotal: number;
  securityDeposit: number;
  includedKm: number | null;
  extraKmFee: number | null;
}

export interface AvailabilityCheck {
  isAvailable: boolean;
  reason: string | null;
  quote: RentalQuote | null;
}

export interface BlockedRange {
  startAt: string;
  endAt: string;
}

export interface PublicReview {
  id: number;
  customerName: string;
  vehicleTitle: string;
  rating: number;
  vehicleRating: number | null;
  serviceRating: number | null;
  comment: string | null;
  companyReply: string | null;
  createdDate: string;
  photos: string[];
}

export interface ReviewsPage {
  summary: { average: number; count: number; distribution: number[] };
  reviews: Paged<PublicReview>;
}
