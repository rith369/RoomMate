import { Calendar, Eye, Hash, MapPin, ShieldCheck, XOctagon } from 'lucide-react';
import { canCancelBooking } from '../../data/bookings';
import type { BookingSummary } from '../../types';
import { Avatar, Button, Card } from '../ui';
import { BookingStatusBadge } from './BookingStatusBadge';

interface BookingCardProps {
  booking: BookingSummary;
  onViewDetails: (booking: BookingSummary) => void;
  onRequestCancel?: (booking: BookingSummary) => void;
}

export function BookingCard({
  booking,
  onViewDetails,
  onRequestCancel,
}: BookingCardProps) {
  const cancellationAllowed =
    canCancelBooking(booking) && Boolean(onRequestCancel);
  const outstandingCount = booking.payments.filter(
    (p) => p.status !== 'Paid'
  ).length;

  return (
    <Card
      variant="clean"
      padding="none"
      className="overflow-hidden transition-all duration-150 hover:border-[#242424]/40 hover:shadow-[0_6px_20px_rgba(32,32,32,0.06)]"
    >
      <div className="flex flex-col md:flex-row">
        {/* Property Image */}
        <div className="relative md:w-56 xl:w-64 shrink-0 bg-[#E5E3DA]">
          <img
            src={booking.propertyImage}
            alt={booking.propertyTitle}
            loading="lazy"
            className="w-full h-48 md:h-full object-cover"
          />
          <div className="absolute top-3 left-3">
            <BookingStatusBadge status={booking.status} />
          </div>
          <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-lg bg-[#202020]/90 text-[#FFFFFF] text-xs font-bold">
            ${booking.monthlyRentUsd}
            <span className="font-normal text-white/80">/mo</span>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#737373] mb-1">
                  <span className="inline-flex items-center gap-1 font-mono font-semibold text-[#202020] bg-[#F8F7F2] px-2 py-0.5 rounded-md border border-[#E5E3DA]">
                    <Hash className="h-3 w-3" aria-hidden="true" />
                    {booking.bookingReference}
                  </span>
                  <span>&middot;</span>
                  <span>Booked {booking.bookingDate}</span>
                </div>
                <h2 className="text-lg font-display font-bold text-[#202020] leading-snug">
                  {booking.propertyTitle}
                </h2>
                <p className="text-xs font-medium text-[#737373] mt-0.5">
                  {booking.roomLabel}
                </p>
              </div>

              {outstandingCount > 0 && canCancelBooking(booking) && (
                <span className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-[#F8F7F2] border border-[#242424]/20 text-[#202020]">
                  {outstandingCount} payment
                  {outstandingCount > 1 ? 's' : ''} due
                </span>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
              <div className="flex items-start gap-2 text-[#737373]">
                <MapPin
                  className="h-4 w-4 text-[#202020] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#202020] block font-semibold">
                    {booking.district}
                  </strong>
                  {booking.street}
                </span>
              </div>

              <div className="flex items-start gap-2 text-[#737373]">
                <Calendar
                  className="h-4 w-4 text-[#202020] shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>
                  <strong className="text-[#202020] block font-semibold">
                    Move-in: {booking.moveInDate}
                  </strong>
                  {booking.durationMonths
                    ? `${booking.durationMonths}-month term`
                    : `${booking.leaseStart} to ${booking.leaseEnd}`}
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Avatar
                  src={booking.landlord.avatarUrl}
                  alt={booking.landlord.name}
                  fullName={booking.landlord.name}
                  verified={booking.landlord.verifiedHost}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-[#202020] flex items-center gap-1 truncate">
                    <span className="truncate">{booking.landlord.name}</span>
                    {booking.landlord.verifiedHost && (
                      <ShieldCheck
                        className="h-3.5 w-3.5 text-emerald-700 shrink-0"
                        aria-label="Verified demo host"
                      />
                    )}
                  </p>
                  <p className="text-[11px] text-[#737373] truncate">
                    {booking.landlord.role}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Actions Row */}
          <div className="pt-3 border-t border-[#E5E3DA] flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[#737373]">
              {booking.status === 'Cancelled' && booking.cancelledAt
                ? `Cancelled on ${booking.cancelledAt}`
                : booking.status === 'Rejected'
                  ? 'Request declined by property owner'
                  : booking.status === 'Completed'
                    ? `Lease completed (${booking.leaseEnd})`
                    : `Next payment due: ${booking.nextPaymentDue}`}
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {cancellationAllowed && onRequestCancel && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => onRequestCancel(booking)}
                  className="text-red-800 border-red-800/40 hover:bg-red-50 hover:border-red-800"
                >
                  <XOctagon className="h-4 w-4" aria-hidden="true" />
                  <span>Cancel Booking</span>
                </Button>
              )}
              <Button
                variant="primary"
                size="sm"
                onClick={() => onViewDetails(booking)}
              >
                <Eye className="h-4 w-4" aria-hidden="true" />
                <span>View Details</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
