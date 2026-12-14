import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  CreditCard,
  FileText,
  MapPin,
  MessageSquare,
  Phone,
  ShieldCheck,
  XOctagon,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { canCancelBooking } from '../../data/bookings';
import type { BookingSummary, PaymentRecord } from '../../types';
import { Avatar, Badge, Button, ModalDialog } from '../ui';
import { BookingStatusBadge, PaymentStatusBadge } from './BookingStatusBadge';

interface BookingDetailsModalProps {
  booking: BookingSummary | null;
  onClose: () => void;
  onRequestCancel: (booking: BookingSummary) => void;
  onSelectPayment: (payment: PaymentRecord) => void;
  onRequestMarkPaid: (payment: PaymentRecord) => void;
}

export function BookingDetailsModal({
  booking,
  onClose,
  onRequestCancel,
  onSelectPayment,
  onRequestMarkPaid,
}: BookingDetailsModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [booking?.id]);

  if (!booking) return null;

  const images =
    booking.galleryImages.length > 0
      ? booking.galleryImages
      : [booking.propertyImage];
  const activeImage = images[selectedImageIdx] ?? booking.propertyImage;
  const cancellationAllowed = canCancelBooking(booking);

  return (
    <ModalDialog
      isOpen={Boolean(booking)}
      onClose={onClose}
      title={booking.propertyTitle}
      subtitle={`Reference ${booking.bookingReference} · ${booking.roomLabel}`}
      maxWidthClass="max-w-3xl"
      footer={
        <>
          <Link
            to={`/find-room/${booking.roomId}`}
            onClick={onClose}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] mr-auto"
          >
            <span>Open Room Listing</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          {cancellationAllowed && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => onRequestCancel(booking)}
              className="text-red-800 border-red-800/50 hover:bg-red-50 hover:border-red-800"
            >
              <XOctagon className="h-4 w-4" aria-hidden="true" />
              <span>Cancel Booking</span>
            </Button>
          )}
          <Button variant="secondary" size="sm" onClick={onClose}>
            Close
          </Button>
        </>
      }
    >
      <div className="space-y-6">
        {/* Image Gallery */}
        <section aria-label="Property gallery" className="space-y-2.5">
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#242424] bg-[#E5E3DA]">
            <img
              src={activeImage}
              alt={`${booking.propertyTitle} photo ${selectedImageIdx + 1}`}
              className="w-full h-56 sm:h-72 object-cover"
            />
            <div className="absolute top-3 left-3">
              <BookingStatusBadge status={booking.status} />
            </div>
            <div className="absolute bottom-3 right-3 px-3 py-1.5 rounded-xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-display font-bold text-[#202020]">
              ${booking.monthlyRentUsd}/mo
            </div>
          </div>

          {images.length > 1 && (
            <div className="flex gap-2 overflow-x-auto pb-1">
              {images.map((imgUrl, idx) => (
                <button
                  key={`${imgUrl}-${idx}`}
                  type="button"
                  onClick={() => setSelectedImageIdx(idx)}
                  aria-label={`View property photo ${idx + 1}`}
                  aria-pressed={selectedImageIdx === idx}
                  className={`h-14 w-20 rounded-xl overflow-hidden shrink-0 border-2 transition-all cursor-pointer ${
                    selectedImageIdx === idx
                      ? 'border-[#242424] shadow-[2px_2px_0px_#242424]'
                      : 'border-[#E5E3DA] opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={imgUrl}
                    alt={`${booking.propertyTitle} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Key Booking Details */}
        <section className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA]">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-xs">
            <div>
              <dt className="text-[#737373]">Full Address</dt>
              <dd className="font-semibold text-[#202020] mt-0.5 flex items-start gap-1">
                <MapPin
                  className="h-3.5 w-3.5 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{booking.fullAddress}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Booking Reference ID</dt>
              <dd className="font-mono font-bold text-[#202020] mt-0.5">
                {booking.bookingReference}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Booking Date</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {booking.bookingDate}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Move-In Date</dt>
              <dd className="font-semibold text-[#202020] mt-0.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{booking.moveInDate}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Rental Duration &amp; Dates</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {booking.durationMonths
                  ? `${booking.durationMonths} months · `
                  : ''}
                {booking.leaseStart} to {booking.leaseEnd}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Monthly Rent &amp; Deposit</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                ${booking.monthlyRentUsd} USD/mo &middot; ${booking.depositUsd}{' '}
                deposit
              </dd>
            </div>
          </dl>
        </section>

        {/* Cancellation / Declined Note */}
        {(booking.status === 'Cancelled' || booking.status === 'Rejected') &&
          booking.cancellationReason && (
            <section className="p-4 rounded-2xl border-2 border-[#242424] bg-[#F8F7F2]">
              <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#202020]">
                {booking.status === 'Cancelled'
                  ? `Cancellation Note${booking.cancelledAt ? ` (${booking.cancelledAt})` : ''}`
                  : 'Host Decision Note'}
              </h2>
              <p className="text-sm text-[#202020]/85 mt-1 leading-relaxed">
                {booking.cancellationReason}
              </p>
            </section>
          )}

        {/* Landlord Info & User Booking Message */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <section className="p-4 rounded-2xl border border-[#E5E3DA] bg-[#FFFFFF] space-y-2.5">
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#737373]">
              Landlord &amp; Property Manager
            </h2>
            <div className="flex items-center gap-3">
              <Avatar
                src={booking.landlord.avatarUrl}
                alt={booking.landlord.name}
                fullName={booking.landlord.name}
                verified={booking.landlord.verifiedHost}
                size="md"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#202020] flex items-center gap-1.5">
                  <span>{booking.landlord.name}</span>
                  {booking.landlord.verifiedHost && (
                    <ShieldCheck
                      className="h-4 w-4 text-emerald-700 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </p>
                <p className="text-xs text-[#737373]">{booking.landlord.role}</p>
              </div>
            </div>
            <div className="text-xs text-[#737373] space-y-1 pt-1">
              <p className="flex items-center gap-1.5 text-[#202020] font-medium">
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{booking.landlord.phone} (Demo contact)</span>
              </p>
              <p>
                Response rate: {booking.landlord.responseRate} &middot;{' '}
                {booking.landlord.responseTime}
              </p>
              <p>Languages: {booking.landlord.languages.join(', ')}</p>
            </div>
          </section>

          <section className="p-4 rounded-2xl border border-[#E5E3DA] bg-[#FFFFFF] space-y-2">
            <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#737373] flex items-center gap-1.5">
              <MessageSquare className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Your Booking Message</span>
            </h2>
            <p className="text-sm text-[#202020] leading-relaxed">
              {booking.requestMessage ||
                'No custom message was included with this reservation.'}
            </p>
          </section>
        </div>

        {/* Linked Payment Records */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020]">
              Payment Information ({booking.payments.length})
            </h2>
            <Badge variant="neutral">Simulated Demo Records</Badge>
          </div>

          {booking.payments.length === 0 ? (
            <p className="text-xs text-[#737373] p-4 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              No active or scheduled payments remain for this booking.
            </p>
          ) : (
            <div className="space-y-2">
              {booking.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex flex-wrap items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-bold text-[#202020]">
                        {payment.paymentReference}
                      </span>
                      <span className="text-xs font-semibold text-[#737373]">
                        {payment.paymentType}
                      </span>
                      <PaymentStatusBadge status={payment.status} />
                    </div>
                    <p className="text-xs font-medium text-[#202020] mt-1">
                      {payment.label}
                    </p>
                    <p className="text-[11px] text-[#737373] mt-0.5">
                      Due {payment.dueDate}
                      {payment.paidDate
                        ? ` · Paid ${payment.paidDate}`
                        : ' · Pending settlement'}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-display font-bold text-[#202020] mr-1">
                      ${payment.amountUsd}
                    </span>
                    {payment.status !== 'Paid' && (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => onRequestMarkPaid(payment)}
                      >
                        <CreditCard className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Mark Paid</span>
                      </Button>
                    )}
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => onSelectPayment(payment)}
                    >
                      Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Rental Terms & Conditions */}
        <section className="space-y-2.5">
          <h2 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020] flex items-center gap-1.5">
            <FileText className="h-4 w-4" aria-hidden="true" />
            <span>Rental Terms &amp; House Rules</span>
          </h2>
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {booking.rentalTerms.map((rule) => (
              <li
                key={rule}
                className="flex items-start gap-2 text-xs text-[#202020] p-2.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]"
              >
                <CheckCircle2
                  className="h-4 w-4 text-emerald-700 shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <span>{rule}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </ModalDialog>
  );
}
