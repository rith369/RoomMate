import {
  Calendar,
  CheckCircle2,
  CreditCard,
  Eye,
  Hash,
  Receipt,
} from 'lucide-react';
import type { PaymentRecord } from '../../types';
import { Button, Card } from '../ui';
import { PaymentStatusBadge } from './BookingStatusBadge';

interface PaymentCardProps {
  payment: PaymentRecord;
  onViewDetails: (payment: PaymentRecord) => void;
  onRequestMarkPaid: (payment: PaymentRecord) => void;
}

export function PaymentCard({
  payment,
  onViewDetails,
  onRequestMarkPaid,
}: PaymentCardProps) {
  const isPaid = payment.status === 'Paid';

  return (
    <Card
      variant="clean"
      padding="md"
      className="transition-all duration-150 hover:border-[#242424]/40 hover:shadow-[0_4px_16px_rgba(32,32,32,0.06)]"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Left: Info */}
        <div className="space-y-2 flex-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 font-mono text-xs font-bold text-[#202020] bg-[#F8F7F2] px-2.5 py-0.5 rounded-md border border-[#E5E3DA]">
              <Hash className="h-3 w-3" aria-hidden="true" />
              {payment.paymentReference}
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold bg-[#F8F7F2] border border-[#242424]/20 text-[#202020]">
              <Receipt className="h-3 w-3" aria-hidden="true" />
              {payment.paymentType}
            </span>
            <PaymentStatusBadge status={payment.status} />
          </div>

          <div>
            <h3 className="text-base font-display font-bold text-[#202020] truncate">
              {payment.propertyTitle}
            </h3>
            <p className="text-xs text-[#737373] mt-0.5">
              {payment.label} &middot; Ref {payment.bookingReference}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs text-[#737373]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
              Due: <strong className="text-[#202020]">{payment.dueDate}</strong>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2
                className={`h-3.5 w-3.5 ${isPaid ? 'text-emerald-700' : 'text-[#737373]'}`}
                aria-hidden="true"
              />
              {payment.paidDate ? (
                <span>
                  Paid on:{' '}
                  <strong className="text-[#202020]">{payment.paidDate}</strong>
                </span>
              ) : (
                <span>Not paid yet</span>
              )}
            </span>
          </div>
        </div>

        {/* Right: Amount & Actions */}
        <div className="flex flex-wrap sm:flex-nowrap items-center justify-between lg:justify-end gap-4 pt-3 lg:pt-0 border-t lg:border-t-0 border-[#E5E3DA]">
          <div className="text-left lg:text-right">
            <p className="text-[11px] uppercase tracking-wider font-semibold text-[#737373]">
              Amount (Demo)
            </p>
            <p className="text-xl font-display font-bold text-[#202020]">
              ${payment.amountUsd} USD
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {!isPaid && (
              <Button
                variant="primary"
                size="sm"
                onClick={() => onRequestMarkPaid(payment)}
              >
                <CreditCard className="h-4 w-4" aria-hidden="true" />
                <span>Mark as Paid</span>
              </Button>
            )}
            <Button
              variant="outline"
              size="sm"
              onClick={() => onViewDetails(payment)}
            >
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>View Details</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
