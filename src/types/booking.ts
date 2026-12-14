import type { CambodianDistrict, PropertyOwnerInfo } from './room';

export type BookingStatus =
  | 'Pending'
  | 'Confirmed'
  | 'Rejected'
  | 'Cancelled'
  | 'Completed';

export type PaymentType =
  | 'Security Deposit'
  | "First Month's Rent"
  | 'Monthly Rent'
  | 'Other Charges';

export type PaymentStatus = 'Paid' | 'Pending' | 'Unpaid' | 'Overdue';

export interface PaymentRecord {
  id: string;
  paymentReference: string;
  bookingId: string;
  bookingReference: string;
  propertyTitle: string;
  paymentType: PaymentType;
  label: string;
  amountUsd: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
  notes: string;
}

export interface BookingSummary {
  id: string;
  bookingReference: string;
  roomId: string;
  propertyTitle: string;
  roomLabel: string;
  district: CambodianDistrict;
  street: string;
  fullAddress: string;
  propertyImage: string;
  galleryImages: string[];
  monthlyRentUsd: number;
  depositUsd: number;
  bookingDate: string;
  moveInDate: string;
  leaseStart: string;
  leaseEnd: string;
  durationMonths?: number;
  status: BookingStatus;
  nextPaymentDue: string;
  requestMessage?: string;
  submittedAt?: string;
  landlord: PropertyOwnerInfo;
  rentalTerms: string[];
  cancellationReason?: string;
  cancelledAt?: string;
  payments: PaymentRecord[];
}

export type BookingRecord = BookingSummary;
