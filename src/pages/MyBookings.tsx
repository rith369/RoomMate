import { useMemo, useRef, useState, type KeyboardEvent } from 'react';
import {
  AlertCircle,
  CalendarCheck2,
  CalendarClock,
  CheckCircle2,
  CreditCard,
  History,
  Info,
  Receipt,
  Search,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  BookingCard,
  BookingDetailsModal,
  BookingsEmptyState,
  CancelBookingConfirmModal,
  MarkPaidConfirmModal,
  PaymentCard,
  PaymentDetailsModal,
  RentalCalendarPanel,
} from '../components/bookings';
import { Button, Card, Input } from '../components/ui';
import {
  calculateBookingDashboardMetrics,
  isHistoryBooking,
  isUpcomingBooking,
} from '../data/bookings';
import {
  calculatePaymentSummaryMetrics,
  flattenBookingsPayments,
} from '../data/payments';
import { useAuth } from '../hooks/useAuth';
import type {
  BookingSummary,
  PaymentRecord,
  PaymentStatus,
  PaymentType,
} from '../types';

type BookingsTabId = 'upcoming' | 'payments' | 'history';
type UpcomingFilter = 'All' | 'Confirmed' | 'Pending';
type HistoryStatusFilter = 'All' | 'Completed' | 'Cancelled' | 'Rejected';
type HistorySortOrder = 'newest' | 'oldest';
type PaymentStatusFilter = 'All' | PaymentStatus;
type PaymentTypeFilter = 'All' | PaymentType;
type PaymentSortOption = 'dueSoonest' | 'newest' | 'amountDesc';

export function MyBookings() {
  const { currentUser, cancelBooking, markPaymentAsPaid } = useAuth();

  const [activeTab, setActiveTab] = useState<BookingsTabId>('upcoming');
  const tabRefs = useRef<Record<BookingsTabId, HTMLButtonElement | null>>({
    upcoming: null,
    payments: null,
    history: null,
  });

  // Tab 1: Upcoming state
  const [upcomingFilter, setUpcomingFilter] = useState<UpcomingFilter>('All');

  // Tab 2: Payment Tracking state
  const [paymentStatusFilter, setPaymentStatusFilter] =
    useState<PaymentStatusFilter>('All');
  const [paymentTypeFilter, setPaymentTypeFilter] =
    useState<PaymentTypeFilter>('All');
  const [paymentSort, setPaymentSort] =
    useState<PaymentSortOption>('dueSoonest');

  // Tab 3: Booking History state
  const [historyStatusFilter, setHistoryStatusFilter] =
    useState<HistoryStatusFilter>('All');
  const [historyPropertyQuery, setHistoryPropertyQuery] = useState('');
  const [historyFromDate, setHistoryFromDate] = useState('');
  const [historySort, setHistorySort] = useState<HistorySortOrder>('newest');

  // Active modals
  const [selectedBookingId, setSelectedBookingId] = useState<string | null>(
    null
  );
  const [bookingToCancel, setBookingToCancel] =
    useState<BookingSummary | null>(null);
  const [selectedPaymentId, setSelectedPaymentId] = useState<string | null>(
    null
  );
  const [paymentToMarkPaid, setPaymentToMarkPaid] =
    useState<PaymentRecord | null>(null);

  const bookings = currentUser.bookings;

  const dashboardMetrics = useMemo(
    () => calculateBookingDashboardMetrics(bookings),
    [bookings]
  );

  const upcomingBookings = useMemo(() => {
    const base = bookings.filter(isUpcomingBooking);
    const filtered =
      upcomingFilter === 'All'
        ? base
        : base.filter((b) => b.status === upcomingFilter);
    return [...filtered].sort((a, b) =>
      a.moveInDate.localeCompare(b.moveInDate)
    );
  }, [bookings, upcomingFilter]);

  const allPayments = useMemo(
    () => flattenBookingsPayments(bookings),
    [bookings]
  );

  const paymentMetrics = useMemo(
    () => calculatePaymentSummaryMetrics(allPayments),
    [allPayments]
  );

  const filteredPayments = useMemo(() => {
    const filtered = allPayments.filter((pay) => {
      if (paymentStatusFilter !== 'All' && pay.status !== paymentStatusFilter) {
        return false;
      }
      if (paymentTypeFilter !== 'All' && pay.paymentType !== paymentTypeFilter) {
        return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (paymentSort === 'amountDesc') {
        return b.amountUsd - a.amountUsd;
      }
      if (paymentSort === 'newest') {
        return b.dueDate.localeCompare(a.dueDate);
      }
      const statusRank = (status: PaymentStatus) =>
        status === 'Overdue'
          ? 0
          : status === 'Pending'
            ? 1
            : status === 'Unpaid'
              ? 2
              : 3;
      const rankDiff = statusRank(a.status) - statusRank(b.status);
      if (rankDiff !== 0) return rankDiff;
      return a.dueDate.localeCompare(b.dueDate);
    });
  }, [allPayments, paymentStatusFilter, paymentTypeFilter, paymentSort]);

  const allHistoryBookings = useMemo(
    () => bookings.filter(isHistoryBooking),
    [bookings]
  );

  const filteredHistoryBookings = useMemo(() => {
    const cleanQuery = historyPropertyQuery.trim().toLowerCase();
    const filtered = allHistoryBookings.filter((booking) => {
      if (
        historyStatusFilter !== 'All' &&
        booking.status !== historyStatusFilter
      ) {
        return false;
      }
      if (cleanQuery) {
        const haystack =
          `${booking.propertyTitle} ${booking.district} ${booking.bookingReference} ${booking.roomLabel}`.toLowerCase();
        if (!haystack.includes(cleanQuery)) {
          return false;
        }
      }
      if (historyFromDate) {
        const matchesDate =
          booking.bookingDate >= historyFromDate ||
          booking.moveInDate >= historyFromDate;
        if (!matchesDate) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      const cmp = a.bookingDate.localeCompare(b.bookingDate);
      return historySort === 'newest' ? -cmp : cmp;
    });
  }, [
    allHistoryBookings,
    historyStatusFilter,
    historyPropertyQuery,
    historyFromDate,
    historySort,
  ]);

  const selectedBooking = useMemo(
    () => bookings.find((b) => b.id === selectedBookingId) ?? null,
    [bookings, selectedBookingId]
  );

  const selectedPayment = useMemo(
    () => allPayments.find((p) => p.id === selectedPaymentId) ?? null,
    [allPayments, selectedPaymentId]
  );

  const selectedPaymentBooking = useMemo(
    () =>
      selectedPayment
        ? bookings.find((b) => b.id === selectedPayment.bookingId) ?? null
        : null,
    [bookings, selectedPayment]
  );

  const tabs: Array<{
    id: BookingsTabId;
    label: string;
    count: number;
    Icon: typeof CalendarCheck2;
  }> = [
    {
      id: 'upcoming',
      label: 'Upcoming',
      count: bookings.filter(isUpcomingBooking).length,
      Icon: CalendarClock,
    },
    {
      id: 'payments',
      label: 'Payment Tracking',
      count: allPayments.length,
      Icon: Receipt,
    },
    {
      id: 'history',
      label: 'Booking History',
      count: allHistoryBookings.length,
      Icon: History,
    },
  ];

  const activateTab = (tabId: BookingsTabId, shouldFocus = false) => {
    setActiveTab(tabId);
    const el = tabRefs.current[tabId];
    if (el) {
      el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
      if (shouldFocus) {
        el.focus();
      }
    }
  };

  const handleTabKeyDown = (
    e: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex: number | null = null;
    if (e.key === 'ArrowRight') {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === 'ArrowLeft') {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === 'Home') {
      nextIndex = 0;
    } else if (e.key === 'End') {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex !== null) {
      e.preventDefault();
      activateTab(tabs[nextIndex].id, true);
    }
  };

  const handleConfirmCancelBooking = (
    booking: BookingSummary,
    reason: string
  ) => {
    const ok = cancelBooking(booking.id, reason);
    setBookingToCancel(null);
    if (ok && selectedBookingId === booking.id) {
      setSelectedBookingId(null);
    }
  };

  const handleConfirmMarkPaid = (payment: PaymentRecord) => {
    markPaymentAsPaid(payment.bookingId, payment.id);
    setPaymentToMarkPaid(null);
  };

  const hasUpcomingFilters = upcomingFilter !== 'All';
  const hasPaymentFilters =
    paymentStatusFilter !== 'All' || paymentTypeFilter !== 'All';
  const hasHistoryFilters =
    historyStatusFilter !== 'All' ||
    Boolean(historyPropertyQuery.trim()) ||
    Boolean(historyFromDate);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-7">
      {/* Page Header */}
      <section className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#B9E769] text-[#202020] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] mb-3">
            <CalendarCheck2 className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Reservations &amp; Demo Ledger</span>
          </span>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#202020] tracking-tight">
            My Bookings
          </h1>
          <p className="text-sm sm:text-base text-[#737373] mt-1.5 max-w-2xl">
            Manage your reservations and keep track of your rental payments.
          </p>
        </div>

        <Link to="/find-room" className="shrink-0">
          <Button variant="primary" size="md">
            Find Another Room
          </Button>
        </Link>
      </section>

      {/* Dashboard Summary Cards */}
      <section aria-label="Booking overview summary">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card variant="clean" padding="md" className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#737373]">
                Total Bookings
              </span>
              <span className="h-8 w-8 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex items-center justify-center">
                <CalendarCheck2
                  className="h-4 w-4 text-[#202020]"
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
              {dashboardMetrics.totalBookings}
            </p>
            <p className="text-xs text-[#737373]">
              Active, pending &amp; past stays
            </p>
          </Card>

          <Card variant="tinted-lime" padding="md" className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#202020]">
                Upcoming Bookings
              </span>
              <span className="h-8 w-8 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] flex items-center justify-center">
                <CalendarClock
                  className="h-4 w-4 text-[#202020]"
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
              {dashboardMetrics.upcomingBookings}
            </p>
            <p className="text-xs text-[#202020]/80">
              Confirmed &amp; pending move-ins
            </p>
          </Card>

          <Card variant="clean" padding="md" className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-[#737373]">
                Pending Requests
              </span>
              <span className="h-8 w-8 rounded-xl bg-[#FFD166] border-[1.5px] border-[#242424] flex items-center justify-center">
                <AlertCircle
                  className="h-4 w-4 text-[#202020]"
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
              {dashboardMetrics.pendingRequests}
            </p>
            <p className="text-xs text-[#737373]">
              Awaiting property host review
            </p>
          </Card>

          <Card variant="tinted-blue" padding="md" className="space-y-1.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#202020]">
                Total Amount Paid
              </span>
              <span className="h-8 w-8 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] flex items-center justify-center">
                <Wallet
                  className="h-4 w-4 text-[#202020]"
                  aria-hidden="true"
                />
              </span>
            </div>
            <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
              ${dashboardMetrics.totalAmountPaidUsd}
            </p>
            <p className="text-xs text-[#202020]/80">
              Across {paymentMetrics.paidCount} demo receipts
            </p>
          </Card>
        </div>
      </section>

      {/* Main 2-Column Workspace: Tabs/Cards (Left) + Always-Visible Rental Calendar (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section className="lg:col-span-7 xl:col-span-8 space-y-6 order-2 lg:order-1">
          <div
            role="tablist"
            aria-label="My Bookings sections"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1.5 border-b border-[#E5E3DA]"
          >
          {tabs.map((tab, index) => {
            const selected = activeTab === tab.id;
            const TabIcon = tab.Icon;
            return (
              <button
                key={tab.id}
                ref={(el) => {
                  tabRefs.current[tab.id] = el;
                }}
                id={`tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={selected}
                tabIndex={selected ? 0 : -1}
                onClick={() => activateTab(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, index)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                  selected
                    ? 'bg-[#B9E769] text-[#202020] border-[#242424] shadow-[2px_2px_0px_#242424] after:content-[""] after:absolute after:inset-x-3 after:-bottom-1 after:h-[3px] after:bg-[#242424] after:rounded-full'
                    : 'bg-[#FFFFFF] text-[#737373] border-[#E5E3DA] hover:text-[#202020] hover:border-[#242424]/40'
                }`}
              >
                <TabIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{tab.label}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-xs leading-none border ${
                    selected
                      ? 'bg-[#FFFFFF] text-[#202020] border-[#242424]'
                      : 'bg-[#F8F7F2] text-[#737373] border-[#E5E3DA]'
                  }`}
                >
                  {tab.count}
                </span>
              </button>
            );
          })}
        </div>

        {/* Panel 1: Upcoming Bookings */}
        <div
          role="tabpanel"
          aria-labelledby="tab-upcoming"
          hidden={activeTab !== 'upcoming'}
        >
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-xl font-display font-bold text-[#202020]">
                  Upcoming &amp; Active Reservations
                </h2>
                <p className="text-xs sm:text-sm text-[#737373] mt-0.5">
                  Confirmed leases and pending requests open for review or
                  cancellation.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {(['All', 'Confirmed', 'Pending'] as UpcomingFilter[]).map(
                  (statusOpt) => {
                    const active = upcomingFilter === statusOpt;
                    return (
                      <button
                        key={statusOpt}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setUpcomingFilter(statusOpt)}
                        className={`px-3 py-1.5 rounded-full text-xs font-bold border-2 transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#FFD166] text-[#202020] border-[#242424] shadow-[2px_2px_0px_#242424]'
                            : 'bg-[#FFFFFF] text-[#737373] border-[#E5E3DA] hover:text-[#202020]'
                        }`}
                      >
                        {statusOpt}
                      </button>
                    );
                  }
                )}
              </div>
            </div>

            {upcomingBookings.length === 0 ? (
              <BookingsEmptyState
                variant="upcoming"
                isFiltered={hasUpcomingFilters}
                onResetFilters={() => setUpcomingFilter('All')}
                onSwitchTab={(tab) => activateTab(tab)}
              />
            ) : (
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onViewDetails={(b) => setSelectedBookingId(b.id)}
                    onRequestCancel={(b) => setBookingToCancel(b)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Panel 2: Payment Tracking */}
        <div
          role="tabpanel"
          aria-labelledby="tab-payments"
          hidden={activeTab !== 'payments'}
        >
          <div className="space-y-5">
            {/* Demo Payment Disclaimer */}
            <div className="p-4 rounded-2xl border-2 border-[#242424] bg-[#FFD166]/35 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#202020]">
                <Info
                  className="h-4 w-4 shrink-0 mt-0.5 text-[#202020]"
                  aria-hidden="true"
                />
                <p>
                  <strong>Demo Payment Ledger:</strong> All invoices and &ldquo;Mark
                  as Paid&rdquo; actions below are simulated records stored in
                  LocalStorage. No real bank transfer, card, or payment gateway
                  is connected.
                </p>
              </div>
            </div>

            {/* 3 Payment Summary Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <Card variant="tinted-lime" padding="md" className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#202020]">
                    Total Paid
                  </span>
                  <CheckCircle2
                    className="h-4 w-4 text-[#202020]"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-2xl font-display font-bold text-[#202020]">
                  ${paymentMetrics.totalPaidUsd} USD
                </p>
                <p className="text-xs text-[#202020]/80">
                  {paymentMetrics.paidCount} settled demo payments
                </p>
              </Card>

              <Card variant="tinted-blue" padding="md" className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#202020]">
                    Upcoming Payments
                  </span>
                  <CreditCard
                    className="h-4 w-4 text-[#202020]"
                    aria-hidden="true"
                  />
                </div>
                <p className="text-2xl font-display font-bold text-[#202020]">
                  ${paymentMetrics.upcomingPaymentsUsd} USD
                </p>
                <p className="text-xs text-[#202020]/80">
                  {paymentMetrics.upcomingCount} pending or upcoming due
                </p>
              </Card>

              <Card variant="clean" padding="md" className="space-y-1">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[#737373]">
                    Outstanding Balance
                  </span>
                  <AlertCircle
                    className={`h-4 w-4 ${
                      paymentMetrics.overdueCount > 0
                        ? 'text-red-700'
                        : 'text-[#202020]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <p className="text-2xl font-display font-bold text-[#202020]">
                  ${paymentMetrics.outstandingBalanceUsd} USD
                </p>
                <p className="text-xs text-[#737373]">
                  {paymentMetrics.overdueCount > 0
                    ? `Includes $${paymentMetrics.overdueUsd} overdue utility charge`
                    : 'No overdue balances right now'}
                </p>
              </Card>
            </div>

            {/* Payment Filters */}
            <Card variant="clean" padding="md">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="space-y-1">
                  <label
                    htmlFor="payment-status-filter"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    Payment Status
                  </label>
                  <select
                    id="payment-status-filter"
                    value={paymentStatusFilter}
                    onChange={(e) =>
                      setPaymentStatusFilter(
                        e.target.value as PaymentStatusFilter
                      )
                    }
                    className="w-full h-10 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  >
                    <option value="All">All Statuses</option>
                    <option value="Overdue">Overdue</option>
                    <option value="Pending">Pending</option>
                    <option value="Unpaid">Unpaid</option>
                    <option value="Paid">Paid</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="payment-type-filter"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    Payment Type
                  </label>
                  <select
                    id="payment-type-filter"
                    value={paymentTypeFilter}
                    onChange={(e) =>
                      setPaymentTypeFilter(e.target.value as PaymentTypeFilter)
                    }
                    className="w-full h-10 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  >
                    <option value="All">All Types</option>
                    <option value="Security Deposit">Security Deposit</option>
                    <option value="First Month's Rent">
                      First Month&apos;s Rent
                    </option>
                    <option value="Monthly Rent">Monthly Rent</option>
                    <option value="Other Charges">Other Charges</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label
                    htmlFor="payment-sort-select"
                    className="block text-xs font-semibold text-[#202020]"
                  >
                    Sort Payments
                  </label>
                  <select
                    id="payment-sort-select"
                    value={paymentSort}
                    onChange={(e) =>
                      setPaymentSort(e.target.value as PaymentSortOption)
                    }
                    className="w-full h-10 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  >
                    <option value="dueSoonest">Action Needed &amp; Due Date</option>
                    <option value="newest">Latest Due Date First</option>
                    <option value="amountDesc">Highest Amount First</option>
                  </select>
                </div>
              </div>
            </Card>

            {filteredPayments.length === 0 ? (
              <BookingsEmptyState
                variant="payments"
                isFiltered={hasPaymentFilters}
                onResetFilters={() => {
                  setPaymentStatusFilter('All');
                  setPaymentTypeFilter('All');
                }}
              />
            ) : (
              <div className="space-y-3">
                {filteredPayments.map((payment) => (
                  <PaymentCard
                    key={payment.id}
                    payment={payment}
                    onViewDetails={(p) => setSelectedPaymentId(p.id)}
                    onRequestMarkPaid={(p) => setPaymentToMarkPaid(p)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Panel 3: Booking History */}
        <div
          role="tabpanel"
          aria-labelledby="tab-history"
          hidden={activeTab !== 'history'}
        >
          <div className="space-y-5">
            {/* History Filters & Sort */}
            <Card variant="clean" padding="md">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 items-end">
                <Input
                  label="Property Name or Ref"
                  placeholder="Search Toul Kork, BKK1, ref..."
                  value={historyPropertyQuery}
                  onChange={(e) => setHistoryPropertyQuery(e.target.value)}
                  trailingElement={
                    <Search
                      className="h-4 w-4 text-[#737373] mr-2 pointer-events-none"
                      aria-hidden="true"
                    />
                  }
                />

                <div className="space-y-1.5">
                  <label
                    htmlFor="history-status-filter"
                    className="block text-sm font-semibold text-[#202020]"
                  >
                    Booking Status
                  </label>
                  <select
                    id="history-status-filter"
                    value={historyStatusFilter}
                    onChange={(e) =>
                      setHistoryStatusFilter(
                        e.target.value as HistoryStatusFilter
                      )
                    }
                    className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  >
                    <option value="All">All History</option>
                    <option value="Completed">Completed</option>
                    <option value="Cancelled">Cancelled</option>
                    <option value="Rejected">Rejected</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="history-date-filter"
                    className="block text-sm font-semibold text-[#202020]"
                  >
                    Booked / Move-In From
                  </label>
                  <input
                    id="history-date-filter"
                    type="date"
                    value={historyFromDate}
                    onChange={(e) => setHistoryFromDate(e.target.value)}
                    className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="history-sort-select"
                    className="block text-sm font-semibold text-[#202020]"
                  >
                    Sort Records
                  </label>
                  <select
                    id="history-sort-select"
                    value={historySort}
                    onChange={(e) =>
                      setHistorySort(e.target.value as HistorySortOrder)
                    }
                    className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  >
                    <option value="newest">Newest First</option>
                    <option value="oldest">Oldest First</option>
                  </select>
                </div>
              </div>

              {hasHistoryFilters && (
                <div className="mt-3 pt-3 border-t border-[#E5E3DA] flex items-center justify-between text-xs">
                  <span className="text-[#737373]">
                    Showing {filteredHistoryBookings.length} of{' '}
                    {allHistoryBookings.length} historical bookings
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setHistoryPropertyQuery('');
                      setHistoryStatusFilter('All');
                      setHistoryFromDate('');
                    }}
                    className="font-bold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
                  >
                    Clear History Filters
                  </button>
                </div>
              )}
            </Card>

            {filteredHistoryBookings.length === 0 ? (
              <BookingsEmptyState
                variant="history"
                isFiltered={hasHistoryFilters}
                onResetFilters={() => {
                  setHistoryPropertyQuery('');
                  setHistoryStatusFilter('All');
                  setHistoryFromDate('');
                }}
              />
            ) : (
              <div className="space-y-4">
                {filteredHistoryBookings.map((booking) => (
                  <BookingCard
                    key={booking.id}
                    booking={booking}
                    onViewDetails={(b) => setSelectedBookingId(b.id)}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
        </section>

        <aside
          aria-label="Rental and payment calendar"
          className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24 order-1 lg:order-2"
        >
          <RentalCalendarPanel
            bookings={bookings}
            onSelectBooking={(b) => setSelectedBookingId(b.id)}
            onSelectPayment={(p) => setSelectedPaymentId(p.id)}
            onRequestMarkPaid={(p) => setPaymentToMarkPaid(p)}
          />
        </aside>
      </div>

      {/* Modals */}
      <BookingDetailsModal
        booking={selectedBooking}
        onClose={() => setSelectedBookingId(null)}
        onRequestCancel={(b) => setBookingToCancel(b)}
        onSelectPayment={(pay) => {
          setSelectedBookingId(null);
          setSelectedPaymentId(pay.id);
        }}
        onRequestMarkPaid={(pay) => setPaymentToMarkPaid(pay)}
      />

      <CancelBookingConfirmModal
        booking={bookingToCancel}
        onClose={() => setBookingToCancel(null)}
        onConfirmCancel={handleConfirmCancelBooking}
      />

      <PaymentDetailsModal
        payment={selectedPayment}
        relatedBooking={selectedPaymentBooking}
        onClose={() => setSelectedPaymentId(null)}
        onOpenBooking={(b) => {
          setSelectedPaymentId(null);
          setSelectedBookingId(b.id);
        }}
        onRequestMarkPaid={(pay) => setPaymentToMarkPaid(pay)}
      />

      <MarkPaidConfirmModal
        payment={paymentToMarkPaid}
        onClose={() => setPaymentToMarkPaid(null)}
        onConfirmMarkPaid={handleConfirmMarkPaid}
      />
    </div>
  );
}
