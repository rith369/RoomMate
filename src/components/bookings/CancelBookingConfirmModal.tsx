import { useEffect, useState } from 'react';
import { AlertTriangle } from 'lucide-react';
import type { BookingSummary } from '../../types';
import { Button, Card, ModalDialog } from '../ui';
import { BookingStatusBadge } from './BookingStatusBadge';

interface CancelBookingConfirmModalProps {
  booking: BookingSummary | null;
  onClose: () => void;
  onConfirmCancel: (booking: BookingSummary, reason: string) => void;
}

export function CancelBookingConfirmModal({
  booking,
  onClose,
  onConfirmCancel,
}: CancelBookingConfirmModalProps) {
  const [reason, setReason] = useState('');

  useEffect(() => {
    setReason('');
  }, [booking?.id]);

  if (!booking) return null;

  return (
    <ModalDialog
      isOpen={Boolean(booking)}
      onClose={onClose}
      title="Confirm Booking Cancellation"
      subtitle="Please review this reservation before cancelling."
      maxWidthClass="max-w-lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Keep Booking
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onConfirmCancel(booking, reason)}
            className="bg-[#FEE2E2] text-[#7F1D1D] border-[#991B1B] shadow-[3px_3px_0px_#991B1B] hover:bg-[#FCA5A5]"
          >
            Confirm Cancellation
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-2xl border-2 border-[#991B1B] bg-[#FEE2E2]/60 text-[#7F1D1D] text-xs flex items-start gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Cancelling moves this reservation to <strong>Booking History</strong>{' '}
            and clears any unpaid upcoming invoices on this booking. Completed,
            rejected, or already cancelled bookings cannot be reversed.
          </p>
        </div>

        <Card variant="clean" padding="sm" className="bg-[#F8F7F2] space-y-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-mono text-xs font-bold text-[#737373]">
                {booking.bookingReference}
              </p>
              <p className="text-sm font-display font-bold text-[#202020]">
                {booking.propertyTitle}
              </p>
              <p className="text-xs text-[#737373]">
                {booking.district} &middot; Move-in {booking.moveInDate}
              </p>
            </div>
            <BookingStatusBadge status={booking.status} />
          </div>
        </Card>

        <div className="space-y-1.5">
          <label
            htmlFor="cancel-booking-reason"
            className="block text-sm font-semibold text-[#202020]"
          >
            Reason for cancellation (optional)
          </label>
          <textarea
            id="cancel-booking-reason"
            rows={3}
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="E.g., Found a closer room near RUPP, or lease dates changed..."
            className="w-full rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] p-3 text-sm text-[#202020] placeholder:text-[#737373]/75 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
          />
        </div>
      </div>
    </ModalDialog>
  );
}
