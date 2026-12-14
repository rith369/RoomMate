import {
  ArrowUpRight,
  Calendar,
  CreditCard,
  Info,
  Receipt,
} from 'lucide-react';
import type { BookingSummary, PaymentRecord } from '../../types';
import { Button, Card, ModalDialog } from '../ui';
import { BookingStatusBadge, PaymentStatusBadge } from './BookingStatusBadge';

interface PaymentDetailsModalProps {
  payment: PaymentRecord | null;
  relatedBooking: BookingSummary | null;
  onClose: () => void;
  onOpenBooking: (booking: BookingSummary) => void;
  onRequestMarkPaid: (payment: PaymentRecord) => void;
}

export function PaymentDetailsModal({
  payment,
  relatedBooking,
  onClose,
  onOpenBooking,
  onRequestMarkPaid,
}: PaymentDetailsModalProps) {
  if (!payment) return null;

  const isPaid = payment.status === 'Paid';

  return (
    <ModalDialog
      isOpen={Boolean(payment)}
      onClose={onClose}
      title={`Payment ${payment.paymentReference}`}
      subtitle={`${payment.paymentType} · ${payment.propertyTitle}`}
      maxWidthClass="max-w-xl"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          {!isPaid && (
            <Button
              variant="primary"
              size="sm"
              onClick={() => onRequestMarkPaid(payment)}
            >
              <CreditCard className="h-4 w-4" aria-hidden="true" />
              <span>Mark as Paid (Demo)</span>
            </Button>
          )}
        </>
      }
    >
      <div className="space-y-4">
        {/* Top Demo Notice */}
        <div className="p-3.5 rounded-2xl border-2 border-[#242424] bg-[#FFD166]/45 text-xs text-[#202020] flex items-start gap-2.5">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Simulated Demo Record:</strong> RoomMate does not connect to
            a real bank or payment gateway. No financial transaction occurs or
            is processed here.
          </p>
        </div>

        {/* Payment Breakdown */}
        <Card variant="clean" padding="md" className="bg-[#F8F7F2]">
          <div className="flex flex-wrap items-center justify-between gap-3 pb-3 mb-3 border-b border-[#E5E3DA]">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#737373]">
                Invoice Amount
              </p>
              <p className="text-2xl font-display font-bold text-[#202020]">
                ${payment.amountUsd} USD
              </p>
            </div>
            <PaymentStatusBadge status={payment.status} />
          </div>

          <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div>
              <dt className="text-[#737373]">Payment Reference ID</dt>
              <dd className="font-mono font-bold text-[#202020] mt-0.5">
                {payment.paymentReference}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Payment Type</dt>
              <dd className="font-semibold text-[#202020] mt-0.5 flex items-center gap-1">
                <Receipt className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{payment.paymentType}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Due Date</dt>
              <dd className="font-semibold text-[#202020] mt-0.5 flex items-center gap-1">
                <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{payment.dueDate}</span>
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Payment Date</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {payment.paidDate ?? 'Not settled yet'}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Related Booking Card */}
        <section className="space-y-1.5">
          <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#737373]">
            Related Booking
          </h2>
          {relatedBooking ? (
            <div className="p-3.5 rounded-2xl border border-[#E5E3DA] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-3">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs font-bold text-[#202020]">
                    {relatedBooking.bookingReference}
                  </span>
                  <BookingStatusBadge status={relatedBooking.status} />
                </div>
                <p className="text-sm font-semibold text-[#202020] mt-1">
                  {relatedBooking.propertyTitle}
                </p>
                <p className="text-xs text-[#737373]">
                  {relatedBooking.roomLabel} &middot; {relatedBooking.district}
                </p>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onOpenBooking(relatedBooking)}
              >
                <span>View Booking</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          ) : (
            <p className="text-xs text-[#737373]">
              Booking Reference: {payment.bookingReference}
            </p>
          )}
        </section>

        {/* Notes */}
        <section className="space-y-1">
          <h2 className="text-xs font-display font-bold uppercase tracking-wider text-[#737373]">
            Payment Notes
          </h2>
          <p className="text-sm text-[#202020] leading-relaxed p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
            {payment.notes}
          </p>
        </section>
      </div>
    </ModalDialog>
  );
}
