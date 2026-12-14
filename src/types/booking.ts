import type { CambodianDistrict } from './room';

export type BookingStatus = 'Active Lease' | 'Pending Approval' | 'Completed';

export type PaymentStatus = 'Paid' | 'Upcoming' | 'Pending';

export interface PaymentRecord {
  id: string;
  label: string;
  amountUsd: number;
  dueDate: string;
  paidDate?: string;
  status: PaymentStatus;
}

export interface BookingSummary {
  id: string;
  roomId?: string;
  propertyTitle: string;
  roomLabel: string;
  district: CambodianDistrict;
  street: string;
  monthlyRentUsd: number;
  depositUsd: number;
  leaseStart: string;
  leaseEnd: string;
  status: BookingStatus;
  nextPaymentDue: string;
  requestMessage?: string;
  submittedAt?: string;
  payments: PaymentRecord[];
}
