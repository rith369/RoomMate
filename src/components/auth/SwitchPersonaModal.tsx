import { Check, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Avatar, Badge, Button, ModalDialog } from '../ui';

interface SwitchPersonaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SwitchPersonaModal({
  isOpen,
  onClose,
}: SwitchPersonaModalProps) {
  const { accounts, currentUser, switchAccount, logout } = useAuth();
  const navigate = useNavigate();

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Switch Demo Account"
      subtitle="Preview RoomMate from different Cambodian student or young-professional profiles."
      maxWidthClass="max-w-xl"
      footer={
        <>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              onClose();
              logout();
              navigate('/login', {
                state: { notice: 'You have been logged out safely.' },
              });
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out to Login Screen
          </Button>
          <Button variant="primary" size="sm" onClick={onClose}>
            Keep Current
          </Button>
        </>
      }
    >
      <div className="space-y-3">
        {accounts.map((account) => {
          const isCurrent = account.id === currentUser.id;
          return (
            <button
              key={account.id}
              type="button"
              onClick={() => {
                switchAccount(account.id);
                onClose();
              }}
              className={`w-full text-left p-4 rounded-2xl transition-all cursor-pointer flex items-center gap-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                isCurrent
                  ? 'bg-[#B9E769]/25 border-2 border-[#242424] shadow-[3px_3px_0px_#242424]'
                  : 'bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] hover:bg-[#F8F7F2]'
              }`}
            >
              <Avatar
                src={account.avatarUrl}
                alt={account.fullName}
                fullName={account.fullName}
                size="lg"
                verified={account.verifiedId}
              />
              <div className="flex-1 min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-display font-bold text-[#202020]">
                    {account.fullName}
                  </span>
                  <Badge variant={isCurrent ? 'lime' : 'neutral'} brutal={isCurrent}>
                    {account.roleType}
                  </Badge>
                </div>
                <p className="text-xs text-[#737373] mt-0.5 truncate">
                  {account.roleTitle} &middot; {account.organization}
                </p>
                <p className="text-xs font-medium text-[#202020] mt-1.5">
                  {account.savedRooms.length} Saved Rooms &middot; $
                  {account.roommatePreferences.budgetMinUsd}&ndash;$
                  {account.roommatePreferences.budgetMaxUsd}/mo &middot;{' '}
                  {account.bookings.length} Bookings
                </p>
              </div>
              {isCurrent && (
                <span className="h-8 w-8 rounded-full bg-[#B9E769] border-2 border-[#242424] flex items-center justify-center shrink-0">
                  <Check className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                </span>
              )}
            </button>
          );
        })}
      </div>
    </ModalDialog>
  );
}
