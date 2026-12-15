import { AlertTriangle, Info, LogOut, ShieldAlert } from 'lucide-react';
import { Button, Card, ModalDialog } from '../ui';

interface LogoutConfirmModalProps {
  isOpen: boolean;
  userName: string;
  onClose: () => void;
  onConfirmLogout: () => void;
}

export function LogoutConfirmModal({
  isOpen,
  userName,
  onClose,
  onConfirmLogout,
}: LogoutConfirmModalProps) {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Logout"
      subtitle={`Signing out of ${userName}'s Roomly session.`}
      maxWidthClass="max-w-md"
      footer={
        <>
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Stay Signed In
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onConfirmLogout}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Confirm Logout</span>
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-2xl border-2 border-[#242424] bg-[#A8C7FA]/30 text-xs text-[#202020] flex items-start gap-2.5">
          <Info className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            Logging out only clears your active session and returns you to the login screen. Your saved rooms, bookings, simulated payments, roommate matches, and preferences remain safely stored in browser LocalStorage.
          </p>
        </div>
      </div>
    </ModalDialog>
  );
}

interface DeleteAccountConfirmModalProps {
  isOpen: boolean;
  userName: string;
  userEmail: string;
  onClose: () => void;
  onConfirmDelete: () => void;
}

export function DeleteAccountConfirmModal({
  isOpen,
  userName,
  userEmail,
  onClose,
  onConfirmDelete,
}: DeleteAccountConfirmModalProps) {
  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Confirm Simulated Account Deletion"
      subtitle="Prototype action — removes data from browser LocalStorage only."
      maxWidthClass="max-w-lg"
      footer={
        <>
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Keep My Account
          </Button>
          <Button
            type="button"
            variant="primary"
            size="sm"
            onClick={onConfirmDelete}
            className="bg-[#FEE2E2] text-[#7F1D1D] border-[#991B1B] shadow-[3px_3px_0px_#991B1B] hover:bg-[#FCA5A5]"
          >
            <ShieldAlert className="h-4 w-4" aria-hidden="true" />
            <span>Delete Local Account</span>
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="p-3.5 rounded-2xl border-2 border-[#991B1B] bg-[#FEE2E2]/65 text-xs text-[#7F1D1D] flex items-start gap-2.5">
          <AlertTriangle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
          <p className="leading-relaxed">
            <strong>Important Prototype Notice:</strong> Account deletion in Roomly is simulated and does <strong>not</strong> remove data from a real backend server. Confirming removes this demo account entry from your browser&apos;s LocalStorage and signs you out.
          </p>
        </div>

        <Card variant="clean" padding="sm" className="bg-[#F8F7F2] space-y-1">
          <p className="text-sm font-display font-bold text-[#202020]">
            {userName}
          </p>
          <p className="text-xs text-[#737373]">{userEmail}</p>
        </Card>
      </div>
    </ModalDialog>
  );
}
