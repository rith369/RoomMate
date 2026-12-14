import { CheckCircle2, ShieldCheck } from 'lucide-react';
import { Button, ModalDialog } from '../ui';

interface TermsModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAccept: () => void;
}

export function TermsModal({ isOpen, onClose, onAccept }: TermsModalProps) {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="RoomMate Terms & Community Guidelines"
      subtitle="Prototype agreement for Cambodian student & young-professional housing."
      maxWidthClass="max-w-lg"
      footer={
        <>
          <Button variant="outline" size="sm" onClick={onClose}>
            Close
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={() => {
              onAccept();
              onClose();
            }}
          >
            <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
            Agree to Terms
          </Button>
        </>
      }
    >
      <div className="space-y-4 text-sm text-[#202020]">
        <div className="p-3.5 rounded-xl bg-[#A8C7FA]/25 border border-[#242424] flex items-start gap-2.5">
          <ShieldCheck className="h-5 w-5 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="text-xs leading-relaxed">
            <strong>Frontend-Only Prototype Notice:</strong> RoomMate stores your demo
            account, roommate preferences, saved listings, and bookings exclusively in
            your browser&apos;s LocalStorage. No external server or payment gateway is connected.
          </p>
        </div>

        <ul className="space-y-2.5 text-xs sm:text-sm text-[#737373] leading-relaxed list-disc pl-5">
          <li>
            <strong className="text-[#202020]">Accurate Profiles:</strong> Provide honest
            study/work schedules, monthly USD budget ranges, and lifestyle preferences
            for fair roommate compatibility matching.
          </li>
          <li>
            <strong className="text-[#202020]">Transparent Housing Info:</strong> Listings
            show monthly USD rent, refundable deposit terms, and utility expectations
            for Phnom Penh districts.
          </li>
          <li>
            <strong className="text-[#202020]">Respectful Communication:</strong> Treat
            prospective roommates, landlords, and student housing coordinators respectfully
            during viewings and shared living.
          </li>
        </ul>
      </div>
    </ModalDialog>
  );
}
