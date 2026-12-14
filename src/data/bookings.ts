import type {
  BookingStatus,
  BookingSummary,
  PaymentRecord,
  RoomListing,
} from '../types';
import { ROOMS_DATA, getRoomById } from './rooms';
import {
  DARA_PAYMENTS,
  SOPHEA_PAYMENTS,
  calculatePaymentSummaryMetrics,
  flattenBookingsPayments,
  getPaymentsByBookingId,
} from './payments';

export interface BookingDashboardMetrics {
  totalBookings: number;
  upcomingBookings: number;
  pendingRequests: number;
  totalAmountPaidUsd: number;
}

function getRequiredRoom(roomId: string): RoomListing {
  return getRoomById(roomId) ?? ROOMS_DATA[0];
}

function buildSeededBooking(params: {
  id: string;
  bookingReference: string;
  roomId: string;
  roomLabel: string;
  bookingDate: string;
  moveInDate: string;
  leaseStart: string;
  leaseEnd: string;
  durationMonths?: number;
  status: BookingStatus;
  nextPaymentDue: string;
  requestMessage?: string;
  submittedAt?: string;
  cancellationReason?: string;
  cancelledAt?: string;
  paymentPool: PaymentRecord[];
}): BookingSummary {
  const room = getRequiredRoom(params.roomId);
  return {
    id: params.id,
    bookingReference: params.bookingReference,
    roomId: room.id,
    propertyTitle: room.title,
    roomLabel: params.roomLabel,
    district: room.district,
    street: room.street,
    fullAddress: room.fullAddress,
    propertyImage: room.imageUrl,
    galleryImages: room.galleryImages,
    monthlyRentUsd: room.monthlyRentUsd,
    depositUsd: room.depositUsd,
    bookingDate: params.bookingDate,
    moveInDate: params.moveInDate,
    leaseStart: params.leaseStart,
    leaseEnd: params.leaseEnd,
    durationMonths: params.durationMonths,
    status: params.status,
    nextPaymentDue: params.nextPaymentDue,
    requestMessage: params.requestMessage,
    submittedAt: params.submittedAt,
    landlord: room.owner,
    rentalTerms: room.rentalRules,
    cancellationReason: params.cancellationReason,
    cancelledAt: params.cancelledAt,
    payments: getPaymentsByBookingId(params.paymentPool, params.id),
  };
}

export const SOPHEA_BOOKINGS: BookingSummary[] = [
  buildSeededBooking({
    id: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    roomId: 'room-tk-105',
    roomLabel: 'Room 2B (2nd Floor East Wing)',
    bookingDate: '2026-07-20',
    moveInDate: '2026-08-01',
    leaseStart: '2026-08-01',
    leaseEnd: '2027-01-31',
    durationMonths: 6,
    status: 'Confirmed',
    nextPaymentDue: '2027-01-05',
    requestMessage:
      'Hi! I am a Year 3 CS student at RUPP looking for a quiet balcony bedroom within a 5-minute ride of campus.',
    submittedAt: '2026-07-20T09:30:00.000Z',
    paymentPool: SOPHEA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-tk-101',
    bookingReference: 'RM-BKG-2026-118',
    roomId: 'room-tk-101',
    roomLabel: 'Unit 504 (5th Floor Studio)',
    bookingDate: '2026-12-11',
    moveInDate: '2027-01-15',
    leaseStart: '2027-01-15',
    leaseEnd: '2027-07-15',
    durationMonths: 6,
    status: 'Pending',
    nextPaymentDue: '2026-12-22',
    requestMessage:
      'Hello! I would love to tour Unit 504 this weekend before my current Toul Kork lease finishes on Jan 31. Is EDC billed at the state rate?',
    submittedAt: '2026-12-11T14:15:00.000Z',
    paymentPool: SOPHEA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-ss-109',
    bookingReference: 'RM-BKG-2026-124',
    roomId: 'room-ss-109',
    roomLabel: 'Suite 7C (7th Floor Corner)',
    bookingDate: '2026-12-08',
    moveInDate: '2027-02-01',
    leaseStart: '2027-02-01',
    leaseEnd: '2027-08-01',
    durationMonths: 6,
    status: 'Confirmed',
    nextPaymentDue: '2027-02-01',
    requestMessage:
      'Reserved early with a refundable deposit for my Spring semester internship near Camko City and AEON Mall 2.',
    submittedAt: '2026-12-08T11:00:00.000Z',
    paymentPool: SOPHEA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-tk-104',
    bookingReference: 'RM-BKG-2025-089',
    roomId: 'room-tk-104',
    roomLabel: 'Twin Desk Unit 1A',
    bookingDate: '2025-12-15',
    moveInDate: '2026-01-05',
    leaseStart: '2026-01-05',
    leaseEnd: '2026-07-31',
    durationMonths: 7,
    status: 'Completed',
    nextPaymentDue: '2026-07-05',
    requestMessage:
      'Sharing the twin study studio for Year 2 Spring & Summer semesters with my classmate from Siem Reap.',
    submittedAt: '2025-12-15T10:20:00.000Z',
    paymentPool: SOPHEA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-ttp-103',
    bookingReference: 'RM-BKG-2026-097',
    roomId: 'room-ttp-103',
    roomLabel: 'Courtyard Room 1D',
    bookingDate: '2026-11-04',
    moveInDate: '2026-12-01',
    leaseStart: '2026-12-01',
    leaseEnd: '2027-05-31',
    durationMonths: 6,
    status: 'Cancelled',
    nextPaymentDue: '2026-12-01',
    requestMessage:
      'Interested in the courtyard room for quiet study nights and weekend access to Russian Market.',
    submittedAt: '2026-11-04T16:40:00.000Z',
    cancelledAt: '2026-11-12',
    cancellationReason:
      'Morning rush-hour commute to RUPP Toul Kork took longer than expected; chose a Toul Kork studio instead.',
    paymentPool: SOPHEA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-bkk-102',
    bookingReference: 'RM-BKG-2026-102',
    roomId: 'room-bkk-102',
    roomLabel: 'Loft Room B (En-Suite)',
    bookingDate: '2026-11-19',
    moveInDate: '2027-01-01',
    leaseStart: '2027-01-01',
    leaseEnd: '2027-06-30',
    durationMonths: 6,
    status: 'Rejected',
    nextPaymentDue: '2027-01-01',
    requestMessage:
      'Looking to move in January 1 with a 6-month student agreement.',
    submittedAt: '2026-11-19T13:10:00.000Z',
    cancellationReason:
      'Host selected an earlier applicant who confirmed a 12-month contract prior to viewing.',
    paymentPool: SOPHEA_PAYMENTS,
  }),
];

export const DARA_BOOKINGS: BookingSummary[] = [
  buildSeededBooking({
    id: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    roomId: 'room-bkk-201',
    roomLabel: 'Apt 4A (Corner Shared 2BR)',
    bookingDate: '2026-05-22',
    moveInDate: '2026-06-01',
    leaseStart: '2026-06-01',
    leaseEnd: '2027-02-28',
    durationMonths: 9,
    status: 'Confirmed',
    nextPaymentDue: '2027-01-01',
    requestMessage:
      'Hybrid product designer working 5 minutes away on Street 302. Need backup generator and fast fiber internet.',
    submittedAt: '2026-05-22T08:45:00.000Z',
    paymentPool: DARA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-tb-202',
    bookingReference: 'RM-BKG-2026-214',
    roomId: 'room-tb-202',
    roomLabel: 'Studio 9E (Koh Pich View)',
    bookingDate: '2026-12-10',
    moveInDate: '2027-02-01',
    leaseStart: '2027-02-01',
    leaseEnd: '2028-01-31',
    durationMonths: 12,
    status: 'Pending',
    nextPaymentDue: '2026-12-24',
    requestMessage:
      'Interested in upgrading to a bright studio near Koh Pich starting Feb 1 for a 12-month term.',
    submittedAt: '2026-12-10T17:05:00.000Z',
    paymentPool: DARA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-bkk-106',
    bookingReference: 'RM-BKG-2025-190',
    roomId: 'room-bkk-106',
    roomLabel: 'Co-Living Suite 3C',
    bookingDate: '2025-12-20',
    moveInDate: '2026-01-05',
    leaseStart: '2026-01-05',
    leaseEnd: '2026-05-31',
    durationMonths: 5,
    status: 'Completed',
    nextPaymentDue: '2026-05-05',
    requestMessage:
      'Short 5-month co-living contract during my BKK3 design agency probation.',
    submittedAt: '2025-12-20T12:00:00.000Z',
    paymentPool: DARA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-dp-112',
    bookingReference: 'RM-BKG-2026-198',
    roomId: 'room-dp-112',
    roomLabel: 'Heritage Loft Unit 2',
    bookingDate: '2026-10-08',
    moveInDate: '2026-11-01',
    leaseStart: '2026-11-01',
    leaseEnd: '2027-04-30',
    durationMonths: 6,
    status: 'Cancelled',
    nextPaymentDue: '2026-11-01',
    requestMessage:
      'Interested in the renovated Daun Penh studio with workspace desk.',
    submittedAt: '2026-10-08T09:15:00.000Z',
    cancelledAt: '2026-10-14',
    cancellationReason:
      'Extended existing BKK1 lease instead of relocating closer to Wat Phnom.',
    paymentPool: DARA_PAYMENTS,
  }),
  buildSeededBooking({
    id: 'bkg-dp-113',
    bookingReference: 'RM-BKG-2026-184',
    roomId: 'room-dp-113',
    roomLabel: 'Boutique Riverfront Room 4B',
    bookingDate: '2026-09-12',
    moveInDate: '2026-10-01',
    leaseStart: '2026-10-01',
    leaseEnd: '2027-03-31',
    durationMonths: 6,
    status: 'Rejected',
    nextPaymentDue: '2026-10-01',
    requestMessage:
      'Would like covered moto parking and quiet evening workspace.',
    submittedAt: '2026-09-12T15:30:00.000Z',
    cancellationReason:
      'Room was leased to an existing tenant extending their 1-year agreement.',
    paymentPool: DARA_PAYMENTS,
  }),
];

export const SEEDED_BOOKINGS_BY_ACCOUNT_ID: Record<string, BookingSummary[]> = {
  'demo-sophea': SOPHEA_BOOKINGS,
  'demo-dara': DARA_BOOKINGS,
};

export const LEGACY_STUB_BOOKING_IDS = new Set<string>([
  'bkg-tk-302',
  'bkg-bkk-410',
]);

export function isUpcomingBooking(booking: BookingSummary): boolean {
  return booking.status === 'Confirmed' || booking.status === 'Pending';
}

export function isHistoryBooking(booking: BookingSummary): boolean {
  return (
    booking.status === 'Completed' ||
    booking.status === 'Cancelled' ||
    booking.status === 'Rejected'
  );
}

export function canCancelBooking(booking: BookingSummary): boolean {
  return booking.status === 'Pending' || booking.status === 'Confirmed';
}

export function calculateBookingDashboardMetrics(
  bookings: BookingSummary[]
): BookingDashboardMetrics {
  const upcomingBookings = bookings.filter(isUpcomingBooking).length;
  const pendingRequests = bookings.filter((b) => b.status === 'Pending').length;
  const allPayments = flattenBookingsPayments(bookings);
  const paymentMetrics = calculatePaymentSummaryMetrics(allPayments);

  return {
    totalBookings: bookings.length,
    upcomingBookings,
    pendingRequests,
    totalAmountPaidUsd: paymentMetrics.totalPaidUsd,
  };
}
