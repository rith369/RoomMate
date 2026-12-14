import { CheckCircle2, Info } from 'lucide-react';
import type { PaymentRecord } from '../../types';
import { Button, Card, ModalDialog } from '../ui';

interface MarkPaidConfirmModalProps {
  payment: PaymentRecord | null;
  onClose: () => void;
  onConfirmMarkPaid: (payment: PaymentRecord) => void;
}

export function MarkPaidConfirmModal({
  payment,
  onClose,
  onConfirmMarkPaid,
}: MarkPaidConfirmModalProps) {
  if (!payment) return null;

  return (
    <ModalDialog
      isOpen={Boolean(payment)}
      onClose={onClose}
      title="Mark Demo Payment as Paid"
      subtitle="Update local demonstration payment tracking status."
      maxWidthClass="max-w-md"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => onConfirmMarkPaid(payment)}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Mark as Paid</span>
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-2xl border-2 border-[#242424] bg-[#A8C7FA]/35 text-xs text-[#202020] flex items-start gap-2.5">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            This is a <strong>simulated prototype action</strong>. No real money
            is transferred, no card or bank details are collected, and this
            update is saved only in your browser&apos;s LocalStorage.
          </p>
        </div>

        <Card variant="clean" padding="sm" className="bg-[#F8F7F2] space-y-1.5">
          <div className="flex items-center justify-between text-xs text-[#737373]">
            <span className="font-mono font-bold text-[#202020]">
              {payment.paymentReference}
            </span>
            <span>{payment.paymentType}</span>
          </div>
          <p className="text-sm font-display font-bold text-[#202020]">
            {payment.propertyTitle}
          </p>
          <p className="text-xs text-[#737373]">{payment.label}</p>
          <p className="text-base font-display font-bold text-[#202020] pt-1">
            Amount: ${payment.amountUsd} USD
          </p>
        </Card>
      </div>
    </ModalDialog>
  );
}
