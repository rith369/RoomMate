import { useEffect, useId, useRef } from 'react';
import { Database, LogOut, SlidersHorizontal, UserCheck, X } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { RoomMateLogo } from '../../assets/brand/RoomMateLogo';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';
import { Avatar, Badge, Button } from '../ui';
import { NavSectionIcon } from './NavSectionIcon';

interface MobileNavDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOverview: () => void;
  onOpenSwitch: () => void;
}

export function MobileNavDrawer({
  isOpen,
  onClose,
  onOpenOverview,
  onOpenSwitch,
}: MobileNavDrawerProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const pressedOutsideRef = useRef(false);
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      if (isOpen) onClose();
    };

    dialog.addEventListener('close', handleClose);
    return () => dialog.removeEventListener('close', handleClose);
  }, [isOpen, onClose]);

  // Light-dismiss fallback for browsers without <dialog closedby="any">
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const outside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };

    const onDown = (e: PointerEvent) => {
      pressedOutsideRef.current = outside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (pressedOutsideRef.current && outside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutsideRef.current = false;
    };

    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      {...({ closedby: 'any' } as Record<string, string>)}
      className="m-0 ml-auto h-dvh max-h-dvh w-[min(21rem,88dvw)] bg-[#F8F7F2] text-[#202020] border-l-2 border-[#242424] shadow-[-6px_0px_0px_#242424] p-0 open:flex open:flex-col"
    >
      <div className="flex items-center justify-between px-5 py-4 bg-[#FFFFFF] border-b border-[#E5E3DA]">
        <h1 id={titleId} className="sr-only">
          RoomMate Navigation Menu
        </h1>
        <RoomMateLogo size="sm" />
        <button
          type="button"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close navigation menu"
          className="h-9 w-9 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer hover:bg-[#FFD166] transition-colors"
        >
          <X className="h-4 w-4 text-[#202020]" aria-hidden="true" />
        </button>
      </div>

      <div className="p-4 flex-1 overflow-y-auto space-y-5">
        {/* Active Demo User Summary */}
        <div className="p-3.5 rounded-2xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[3px_3px_0px_#242424]">
          <div className="flex items-center gap-3">
            <Avatar
              src={currentUser.avatarUrl}
              alt={currentUser.fullName}
              fullName={currentUser.fullName}
              size="md"
              verified={currentUser.verifiedId}
            />
            <div className="min-w-0">
              <p className="text-sm font-display font-bold text-[#202020] truncate">
                {currentUser.fullName}
              </p>
              <p className="text-xs text-[#737373] truncate">
                {currentUser.currentDistrict} &middot; {currentUser.roleType}
              </p>
            </div>
          </div>
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            <Badge variant="lime">{currentUser.savedRooms.length} Saved</Badge>
            <Badge variant="highlight">{currentUser.bookings.length} Bookings</Badge>
          </div>
        </div>

        {/* 5 Primary Navigation Links */}
        <nav aria-label="Mobile primary navigation">
          <ul className="space-y-1.5">
            {MAIN_NAV_ITEMS.map((item) => {
              const badgeCount =
                item.id === 'my-bookings' ? currentUser.bookings.length : null;
              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    onClick={() => dialogRef.current?.close()}
                    className={({ isActive }) =>
                      `flex items-center justify-between px-3.5 py-2.5 rounded-xl text-sm transition-all ${
                        isActive
                          ? 'bg-[#B9E769] text-[#202020] font-semibold border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                          : 'bg-[#FFFFFF] text-[#202020] font-medium border border-[#E5E3DA] hover:border-[#242424]'
                      }`
                    }
                  >
                    <span className="flex items-center gap-2.5">
                      <NavSectionIcon name={item.iconName} className="h-4 w-4" />
                      <span>{item.label}</span>
                    </span>
                    {badgeCount !== null && (
                      <span className="px-2 py-0.5 text-[11px] font-bold rounded-full bg-[#FFFFFF] border border-[#242424] text-[#202020]">
                        {badgeCount}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Quick Demo Controls */}
        <div className="space-y-2 pt-2 border-t border-[#E5E3DA]">
          <Button
            variant="secondary"
            size="sm"
            fullWidth
            onClick={() => {
              dialogRef.current?.close();
              navigate('/questionnaire');
            }}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Edit Preferences
          </Button>
          <Button
            variant="highlight"
            size="sm"
            fullWidth
            onClick={() => {
              dialogRef.current?.close();
              onOpenOverview();
            }}
          >
            <Database className="h-4 w-4" aria-hidden="true" />
            Inspect Demo Data
          </Button>
          <Button
            variant="brutal-outline"
            size="sm"
            fullWidth
            onClick={() => {
              dialogRef.current?.close();
              onOpenSwitch();
            }}
          >
            <UserCheck className="h-4 w-4" aria-hidden="true" />
            Switch Demo Persona
          </Button>
          <Button
            variant="ghost"
            size="sm"
            fullWidth
            className="text-red-700 hover:bg-red-50"
            onClick={() => {
              dialogRef.current?.close();
              logout();
              navigate('/login', {
                state: { notice: 'You have been logged out safely.' },
              });
            }}
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            Sign Out
          </Button>
        </div>
      </div>
    </dialog>
  );
}
