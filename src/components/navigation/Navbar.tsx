import { useState } from 'react';
import { Database, Menu } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import { RoomMateLogo } from '../../assets/brand/RoomMateLogo';
import { MAIN_NAV_ITEMS } from '../../data/navigation';
import { useAuth } from '../../hooks/useAuth';
import { MobileNavDrawer } from './MobileNavDrawer';
import { NavSectionIcon } from './NavSectionIcon';
import { UserAccountMenu } from './UserAccountMenu';

interface NavbarProps {
  onOpenOverview: () => void;
  onOpenSwitch: () => void;
}

export function Navbar({ onOpenOverview, onOpenSwitch }: NavbarProps) {
  const { currentUser } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#F8F7F2]/95 backdrop-blur-md border-b border-[#E5E3DA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <RoomMateLogo to="/find-room" />

        {/* Desktop 5-Section Primary Navigation */}
        <nav aria-label="Primary" className="hidden lg:flex items-center">
          <ul className="flex items-center gap-1.5 bg-[#FFFFFF] p-1 rounded-2xl border border-[#E5E3DA] shadow-[0_2px_8px_rgba(32,32,32,0.03)]">
            {MAIN_NAV_ITEMS.map((item) => {
              const badgeCount =
                item.id === 'my-bookings' ? currentUser.bookings.length : null;
              const isCenter = item.id === 'find-roommates';

              return (
                <li key={item.id}>
                  <NavLink
                    to={item.path}
                    className={({ isActive }) =>
                      isCenter
                        ? `inline-flex items-center gap-2 whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] -my-2 -translate-y-0.5 px-4 py-2.5 rounded-2xl text-sm font-bold border-2 border-[#242424] ${
                            isActive
                              ? 'bg-[#B9E769] text-[#202020] shadow-[3px_3px_0px_#242424]'
                              : 'bg-[#FFD166] text-[#202020] shadow-[2px_2px_0px_#242424] hover:-translate-y-1 hover:bg-[#FFD166] hover:shadow-[3px_3px_0px_#242424]'
                          }`
                        : `inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm whitespace-nowrap transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                            isActive
                              ? 'bg-[#B9E769] text-[#202020] font-semibold border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                              : 'text-[#737373] font-medium border-2 border-transparent hover:text-[#202020] hover:bg-[#F8F7F2]'
                          }`
                    }
                  >
                    <NavSectionIcon name={item.iconName} className="h-4 w-4" />
                    <span>{item.label}</span>
                    {badgeCount !== null && (
                      <span className="px-1.5 py-0.5 text-[11px] font-bold leading-none rounded-full bg-[#FFD166] text-[#202020] border border-[#242424]">
                        {badgeCount}
                      </span>
                    )}
                  </NavLink>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right Utility Controls */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenOverview}
            className="hidden sm:inline-flex items-center gap-1.5 h-9 px-3 rounded-full bg-[#FFD166]/65 hover:bg-[#FFD166] text-xs font-semibold text-[#202020] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
          >
            <Database className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Demo Snapshot</span>
          </button>

          <UserAccountMenu
            onOpenOverview={onOpenOverview}
            onOpenSwitch={onOpenSwitch}
          />

          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileOpen}
            className="lg:hidden h-10 w-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center cursor-pointer hover:bg-[#B9E769] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
          >
            <Menu className="h-5 w-5 text-[#202020]" aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileNavDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenOverview={onOpenOverview}
        onOpenSwitch={onOpenSwitch}
      />
    </header>
  );
}
