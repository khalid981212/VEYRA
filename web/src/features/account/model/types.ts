// مطابقة لـ AccountDtos - التواريخ DateOnly بصيغة "2027-05-30"

export const DocumentTypes = { DrivingLicense: 1, EmiratesId: 2, Passport: 3, InternationalLicense: 4 } as const;
export const DocumentStatus = { Pending: 0, Approved: 1, Rejected: 2 } as const;

export interface DriverVerification {
  licenseStatus: number | null; // null = لم ترفع
  licenseExpiry: string | null;
  licenseIssueDate: string | null;
  identityStatus: number | null; // الهوية الإماراتية أو الجواز
  isVerified: boolean;
}

export interface CustomerProfile {
  id: string;
  email: string;
  emailConfirmed: boolean;
  firstName: string;
  lastName: string;
  phoneNumber: string | null;
  phoneConfirmed: boolean;
  smsAvailable: boolean;
  hasPassword: boolean;
  dateOfBirth: string | null;
  age: number | null;
  nationalityCountryId: number | null;
  nationalityName: string | null;
  preferredLanguage: string;
  preferredCurrencyCode: string | null;
  completedBookings: number;
  marketingConsent: boolean;
  marketingConsentAt: string | null;
  verification: DriverVerification;
}

export interface UpdateProfileRequest {
  firstName: string;
  lastName: string;
  phoneNumber?: string;
  dateOfBirth?: string;
  nationalityCountryId?: number;
  preferredLanguage?: string;
}

export interface CustomerDocument {
  id: number;
  documentType: number;
  typeLabel: string;
  documentNumber: string | null;
  issuingCountryName: string | null;
  issueDate: string | null;
  expiryDate: string;
  isExpired: boolean;
  status: number;
  statusLabel: string;
  reviewNote: string | null;
  hasBack: boolean;
  createdDate: string;
}

export interface UploadDocumentRequest {
  documentType: number;
  documentNumber?: string;
  issuingCountryId?: number;
  issueDate?: string;
  expiryDate: string;
  front: File;
  back?: File;
}

// العناوين المحفوظة والجلسات
export interface CustomerAddress {
  id: number;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  notes: string | null;
  isDefault: boolean;
}

export interface AddressForm {
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  notes?: string | null;
  isDefault: boolean;
}

export interface CustomerSession {
  id: number;
  deviceName: string | null;
  ipAddress: string | null;
  lastActiveAt: string;
  expiresAt: string;
  isCurrent: boolean;
}
