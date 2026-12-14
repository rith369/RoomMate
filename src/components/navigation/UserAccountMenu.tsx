import { useEffect, useId, useRef, useState } from 'react';
import {
  ChevronDown,
  Database,
  LogOut,
  RefreshCw,
  SlidersHorizontal,
  UserCheck,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { Avatar, Badge } from '../ui';

interface UserAccountMenuProps {
  onOpenOverview: () => void;
  onOpenSwitch: () => void;
}

export function UserAccountMenu({
  onOpenOverview,
  onOpenSwitch,
}: UserAccountMenuProps) {
  const { currentUser, resetDemoData, logout } = useAuth();
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const menuId = useId();
  const navigate = useNavigate();

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
      }
    };

    document.addEventListener('pointerdown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open]);

  const firstName = currentUser.fullName.split(' ')[0] ?? currentUser.fullName;

  return (
    <div ref={containerRef} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((prev) => !prev)}
        className="inline-flex items-center gap-2.5 h-10 pl-1.5 pr-3 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] hover:bg-[#F8F7F2] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
      >
        <Avatar
          src={currentUser.avatarUrl}
          alt={currentUser.fullName}
          fullName={currentUser.fullName}
          size="sm"
          verified={currentUser.verifiedId}
          brutal={false}
        />
        <span className="hidden sm:flex flex-col items-start leading-tight text-left">
          <span className="text-xs font-bold text-[#202020]">{firstName}</span>
          <span className="text-[10px] text-[#737373] max-w-[100px] truncate">
            {currentUser.currentDistrict}
          </span>
        </span>
        <ChevronDown
          className={`h-3.5 w-3.5 text-[#737373] transition-transform duration-150 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        />
      </button>

      {open && (
        <div
          id={menuId}
          className="absolute right-0 mt-2.5 w-72 rounded-2xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[4px_4px_0px_#242424] p-2 z-50"
        >
          <div className="px-3 py-2.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] mb-1.5">
            <div className="flex items-center justify-between gap-2">
              <p className="text-sm font-display font-bold text-[#202020] truncate">
                {currentUser.fullName}
              </p>
              <Badge variant="lime" brutal>
                Demo
              </Badge>
            </div>
            <p className="text-xs text-[#737373] truncate mt-0.5">
              {currentUser.email}
            </p>
            <p className="text-[11px] font-medium text-[#202020] mt-1.5">
              {currentUser.savedRooms.length} saved &middot;{' '}
              {currentUser.bookings.length} bookings &middot; $
              {currentUser.roommatePreferences.budgetMinUsd}&ndash;$
              {currentUser.roommatePreferences.budgetMaxUsd}/mo
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              navigate('/questionnaire');
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#202020] hover:bg-[#B9E769]/30 transition-colors cursor-pointer text-left"
          >
            <SlidersHorizontal className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            Edit Preferences Questionnaire
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenOverview();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#202020] hover:bg-[#B9E769]/30 transition-colors cursor-pointer text-left"
          >
            <Database className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            Inspect Pre-Loaded Demo Data
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              onOpenSwitch();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#202020] hover:bg-[#A8C7FA]/30 transition-colors cursor-pointer text-left"
          >
            <UserCheck className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            Switch Demo Persona
          </button>

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              resetDemoData();
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium text-[#202020] hover:bg-[#FFD166]/35 transition-colors cursor-pointer text-left"
          >
            <RefreshCw className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            Reset LocalStorage Demo Data
          </button>

          <div className="my-1.5 border-t border-[#E5E3DA]" />

          <button
            type="button"
            onClick={() => {
              setOpen(false);
              logout();
              navigate('/login', {
                state: { notice: 'You have been logged out safely.' },
              });
            }}
            className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-red-700 hover:bg-red-50 transition-colors cursor-pointer text-left"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </button>
        </div>
      )}
    </div>
  );
}
