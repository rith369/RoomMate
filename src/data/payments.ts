import type { BookingSummary, PaymentRecord } from '../types';

export interface PaymentSummaryMetrics {
  totalPaidUsd: number;
  paidCount: number;
  upcomingPaymentsUsd: number;
  upcomingCount: number;
  outstandingBalanceUsd: number;
  overdueUsd: number;
  overdueCount: number;
}

export const SOPHEA_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-tk105-dep',
    paymentReference: 'PAY-2026-401',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: 'Security Deposit',
    label: 'Refundable Security Deposit (1 Month)',
    amountUsd: 155,
    dueDate: '2026-07-28',
    paidDate: '2026-07-28',
    status: 'Paid',
    notes:
      'Simulated demo record: 1-month refundable security deposit held under standard Toul Kork lease terms.',
  },
  {
    id: 'pay-tk105-first',
    paymentReference: 'PAY-2026-402',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: "First Month's Rent",
    label: 'August 2026 Move-In Rent',
    amountUsd: 155,
    dueDate: '2026-08-01',
    paidDate: '2026-07-31',
    status: 'Paid',
    notes:
      'Simulated demo record: First month lease rent cleared prior to August key handover.',
  },
  {
    id: 'pay-tk105-nov',
    paymentReference: 'PAY-2026-403',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: 'Monthly Rent',
    label: 'November 2026 Monthly Rent',
    amountUsd: 155,
    dueDate: '2026-11-05',
    paidDate: '2026-11-04',
    status: 'Paid',
    notes:
      'Simulated demo record: November rent settled on time before the 5th of the month.',
  },
  {
    id: 'pay-tk105-dec',
    paymentReference: 'PAY-2026-404',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: 'Monthly Rent',
    label: 'December 2026 Monthly Rent',
    amountUsd: 155,
    dueDate: '2026-12-05',
    paidDate: '2026-12-03',
    status: 'Paid',
    notes:
      'Simulated demo record: December rent receipt confirmed by host Sreyneang Pov.',
  },
  {
    id: 'pay-tk105-util',
    paymentReference: 'PAY-2026-405',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: 'Other Charges',
    label: 'Nov EDC Electricity (76 kWh) & Water Fee',
    amountUsd: 24,
    dueDate: '2026-12-08',
    status: 'Overdue',
    notes:
      'Simulated demo record: State EDC meter reading (76 kWh at $0.25/kWh) plus $5 flat municipal water.',
  },
  {
    id: 'pay-tk105-jan',
    paymentReference: 'PAY-2027-406',
    bookingId: 'bkg-tk-105',
    bookingReference: 'RM-BKG-2026-105',
    propertyTitle: 'Parkview Villa Private Bedroom near ITC',
    paymentType: 'Monthly Rent',
    label: 'January 2027 Monthly Rent',
    amountUsd: 155,
    dueDate: '2027-01-05',
    status: 'Unpaid',
    notes:
      'Simulated demo record: Final month rent invoice for current Toul Kork lease term.',
  },
  {
    id: 'pay-tk101-dep',
    paymentReference: 'PAY-2026-407',
    bookingId: 'bkg-tk-101',
    bookingReference: 'RM-BKG-2026-118',
    propertyTitle: 'Sunlit Modern Studio near RUPP & IFL',
    paymentType: 'Security Deposit',
    label: 'Studio Security & Keycard Holding Deposit',
    amountUsd: 185,
    dueDate: '2026-12-22',
    status: 'Pending',
    notes:
      'Simulated demo record: Payable only after host approves the viewing & reservation request.',
  },
  {
    id: 'pay-ss109-dep',
    paymentReference: 'PAY-2026-408',
    bookingId: 'bkg-ss-109',
    bookingReference: 'RM-BKG-2026-124',
    propertyTitle: 'Sen Sok Horizon Condo Bedroom near AEON 2',
    paymentType: 'Security Deposit',
    label: 'Confirmed Unit Security Deposit',
    amountUsd: 195,
    dueDate: '2026-12-10',
    paidDate: '2026-12-10',
    status: 'Paid',
    notes:
      'Simulated demo record: Refundable security deposit locking the February 2027 Sen Sok move-in slot.',
  },
  {
    id: 'pay-ss109-first',
    paymentReference: 'PAY-2027-409',
    bookingId: 'bkg-ss-109',
    bookingReference: 'RM-BKG-2026-124',
    propertyTitle: 'Sen Sok Horizon Condo Bedroom near AEON 2',
    paymentType: "First Month's Rent",
    label: 'February 2027 First Month Rent + Parking',
    amountUsd: 195,
    dueDate: '2027-02-01',
    status: 'Unpaid',
    notes:
      'Simulated demo record: Scheduled due upon Sen Sok Horizon Condo key pickup on Feb 1.',
  },
  {
    id: 'pay-tk104-final',
    paymentReference: 'PAY-2026-312',
    bookingId: 'bkg-tk-104',
    bookingReference: 'RM-BKG-2025-089',
    propertyTitle: 'Toul Kork Twin Student Studio',
    paymentType: 'Monthly Rent',
    label: 'July 2026 Final Semester Rent',
    amountUsd: 95,
    dueDate: '2026-07-05',
    paidDate: '2026-07-04',
    status: 'Paid',
    notes:
      'Simulated demo record: Final month rent from completed Year 2 twin-studio lease.',
  },
];

export const DARA_PAYMENTS: PaymentRecord[] = [
  {
    id: 'pay-bkk201-dep',
    paymentReference: 'PAY-2026-501',
    bookingId: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    propertyTitle: 'Minimalist Corner Condo with Rooftop Gym',
    paymentType: 'Security Deposit',
    label: 'Condo Security Deposit (BKK1)',
    amountUsd: 260,
    dueDate: '2026-05-28',
    paidDate: '2026-05-28',
    status: 'Paid',
    notes:
      'Simulated demo record: Refundable deposit held for Street 322 corner suite.',
  },
  {
    id: 'pay-bkk201-first',
    paymentReference: 'PAY-2026-502',
    bookingId: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    propertyTitle: 'Minimalist Corner Condo with Rooftop Gym',
    paymentType: "First Month's Rent",
    label: 'June 2026 First Month Rent',
    amountUsd: 260,
    dueDate: '2026-06-01',
    paidDate: '2026-06-01',
    status: 'Paid',
    notes:
      'Simulated demo record: Initial month payment including rooftop gym keycard access.',
  },
  {
    id: 'pay-bkk201-dec',
    paymentReference: 'PAY-2026-503',
    bookingId: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    propertyTitle: 'Minimalist Corner Condo with Rooftop Gym',
    paymentType: 'Monthly Rent',
    label: 'December 2026 Monthly Rent',
    amountUsd: 260,
    dueDate: '2026-12-01',
    paidDate: '2026-12-01',
    status: 'Paid',
    notes:
      'Simulated demo record: Paid on time for December residency in BKK1.',
  },
  {
    id: 'pay-bkk201-gen',
    paymentReference: 'PAY-2026-504',
    bookingId: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    propertyTitle: 'Minimalist Corner Condo with Rooftop Gym',
    paymentType: 'Other Charges',
    label: 'Dec Trash & Generator Maintenance Share',
    amountUsd: 18,
    dueDate: '2026-12-10',
    status: 'Overdue',
    notes:
      'Simulated demo record: Building shared service charge ($10) and water ($8).',
  },
  {
    id: 'pay-bkk201-jan',
    paymentReference: 'PAY-2027-505',
    bookingId: 'bkg-bkk-201',
    bookingReference: 'RM-BKG-2026-201',
    propertyTitle: 'Minimalist Corner Condo with Rooftop Gym',
    paymentType: 'Monthly Rent',
    label: 'January 2027 Monthly Rent',
    amountUsd: 260,
    dueDate: '2027-01-01',
    status: 'Unpaid',
    notes:
      'Simulated demo record: Upcoming monthly invoice for January 2027.',
  },
  {
    id: 'pay-tb202-dep',
    paymentReference: 'PAY-2026-506',
    bookingId: 'bkg-tb-202',
    bookingReference: 'RM-BKG-2026-214',
    propertyTitle: 'Riverside Bright Studio near Koh Pich',
    paymentType: 'Security Deposit',
    label: 'Tonle Bassac Studio Deposit Request',
    amountUsd: 230,
    dueDate: '2026-12-24',
    status: 'Pending',
    notes:
      'Simulated demo record: Pending approval of February studio viewing and move-in request.',
  },
  {
    id: 'pay-bkk106-first',
    paymentReference: 'PAY-2026-411',
    bookingId: 'bkg-bkk-106',
    bookingReference: 'RM-BKG-2025-190',
    propertyTitle: 'BKK3 Modern Co-Living Suite',
    paymentType: "First Month's Rent",
    label: 'January 2026 BKK3 Move-In Rent',
    amountUsd: 145,
    dueDate: '2026-01-05',
    paidDate: '2026-01-04',
    status: 'Paid',
    notes:
      'Simulated demo record: Paid during completed BKK3 co-living contract.',
  },
  {
    id: 'pay-bkk106-may',
    paymentReference: 'PAY-2026-412',
    bookingId: 'bkg-bkk-106',
    bookingReference: 'RM-BKG-2025-190',
    propertyTitle: 'BKK3 Modern Co-Living Suite',
    paymentType: 'Monthly Rent',
    label: 'May 2026 Final Month Rent',
    amountUsd: 145,
    dueDate: '2026-05-05',
    paidDate: '2026-05-03',
    status: 'Paid',
    notes:
      'Simulated demo record: Final settlement before deposit return on BKK3 suite.',
  },
];

export function getPaymentsByBookingId(
  payments: PaymentRecord[],
  bookingId: string
): PaymentRecord[] {
  return payments.filter((payment) => payment.bookingId === bookingId);
}

export function flattenBookingsPayments(
  bookings: BookingSummary[]
): PaymentRecord[] {
  return bookings.flatMap((booking) =>
    booking.payments.map((payment) => ({
      ...payment,
      bookingId: booking.id,
      bookingReference: booking.bookingReference,
      propertyTitle: booking.propertyTitle,
    }))
  );
}

export function calculatePaymentSummaryMetrics(
  payments: PaymentRecord[]
): PaymentSummaryMetrics {
  let totalPaidUsd = 0;
  let paidCount = 0;
  let upcomingPaymentsUsd = 0;
  let upcomingCount = 0;
  let overdueUsd = 0;
  let overdueCount = 0;

  for (const payment of payments) {
    if (payment.status === 'Paid') {
      totalPaidUsd += payment.amountUsd;
      paidCount += 1;
    } else if (payment.status === 'Overdue') {
      overdueUsd += payment.amountUsd;
      overdueCount += 1;
    } else {
      upcomingPaymentsUsd += payment.amountUsd;
      upcomingCount += 1;
    }
  }

  return {
    totalPaidUsd,
    paidCount,
    upcomingPaymentsUsd,
    upcomingCount,
    outstandingBalanceUsd: upcomingPaymentsUsd + overdueUsd,
    overdueUsd,
    overdueCount,
  };
}
