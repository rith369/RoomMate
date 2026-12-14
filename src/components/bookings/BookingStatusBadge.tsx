import {
  AlertTriangle,
  BadgeCheck,
  Ban,
  CheckCircle2,
  Clock,
  Receipt,
  XCircle,
} from 'lucide-react';
import type { BookingStatus, PaymentStatus } from '../../types';

interface BookingStatusBadgeProps {
  status: BookingStatus;
  className?: string;
}

const BOOKING_STATUS_CONFIG: Record<
  BookingStatus,
  {
    styles: string;
    Icon: typeof CheckCircle2;
  }
> = {
  Confirmed: {
    styles:
      'bg-[#B9E769] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]',
    Icon: CheckCircle2,
  },
  Pending: {
    styles:
      'bg-[#FFD166] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]',
    Icon: Clock,
  },
  Completed: {
    styles:
      'bg-[#A8C7FA] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]',
    Icon: BadgeCheck,
  },
  Cancelled: {
    styles:
      'bg-[#F8F7F2] text-[#737373] border-[1.5px] border-[#737373]',
    Icon: Ban,
  },
  Rejected: {
    styles:
      'bg-[#FEE2E2] text-[#991B1B] border-[1.5px] border-[#991B1B] shadow-[1.5px_1.5px_0px_#991B1B]',
    Icon: XCircle,
  },
};

export function BookingStatusBadge({
  status,
  className = '',
}: BookingStatusBadgeProps) {
  const { styles, Icon } = BOOKING_STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold leading-none ${styles} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

interface PaymentStatusBadgeProps {
  status: PaymentStatus;
  className?: string;
}

const PAYMENT_STATUS_CONFIG: Record<
  PaymentStatus,
  {
    styles: string;
    Icon: typeof CheckCircle2;
  }
> = {
  Paid: {
    styles:
      'bg-[#B9E769] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]',
    Icon: CheckCircle2,
  },
  Pending: {
    styles:
      'bg-[#FFD166] text-[#202020] border-[1.5px] border-[#242424] shadow-[1.5px_1.5px_0px_#242424]',
    Icon: Clock,
  },
  Unpaid: {
    styles:
      'bg-[#A8C7FA] text-[#202020] border-[1.5px] border-[#242424]',
    Icon: Receipt,
  },
  Overdue: {
    styles:
      'bg-[#FEE2E2] text-[#7F1D1D] border-[1.5px] border-[#991B1B] shadow-[1.5px_1.5px_0px_#991B1B]',
    Icon: AlertTriangle,
  },
};

export function PaymentStatusBadge({
  status,
  className = '',
}: PaymentStatusBadgeProps) {
  const { styles, Icon } = PAYMENT_STATUS_CONFIG[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-bold leading-none ${styles} ${className}`}
    >
      <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}
