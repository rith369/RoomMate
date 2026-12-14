import { useState } from 'react';
import { CheckCircle2, X } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { DemoAccountOverviewModal } from '../components/auth/DemoAccountOverviewModal';
import { SwitchPersonaModal } from '../components/auth/SwitchPersonaModal';
import { BottomNavBar } from '../components/navigation/BottomNavBar';
import { Navbar } from '../components/navigation/Navbar';
import { useAuth } from '../hooks/useAuth';

export interface MainLayoutOutletContext {
  openDemoOverview: () => void;
  openSwitchPersona: () => void;
}

export function MainLayout() {
  const { statusBanner, clearStatusBanner } = useAuth();
  const [overviewOpen, setOverviewOpen] = useState(false);
  const [switchOpen, setSwitchOpen] = useState(false);

  return (
    <div className="min-h-dvh flex flex-col bg-[#F8F7F2] text-[#202020] pb-[calc(5.5rem+env(safe-area-inset-bottom,0px))] lg:pb-0">
      <Navbar
        onOpenOverview={() => setOverviewOpen(true)}
        onOpenSwitch={() => setSwitchOpen(true)}
      />

      {statusBanner && (
        <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-medium text-[#202020]"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusBanner}</span>
            </span>
            <button
              type="button"
              onClick={clearStatusBanner}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg hover:bg-[#202020]/10 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      <main
        id="main-content"
        className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <Outlet
          context={
            {
              openDemoOverview: () => setOverviewOpen(true),
              openSwitchPersona: () => setSwitchOpen(true),
            } satisfies MainLayoutOutletContext
          }
        />
      </main>

      <footer className="border-t border-[#E5E3DA] bg-[#FFFFFF]/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#737373]">
          <p className="font-medium text-[#202020]">
            RoomMate Cambodia &middot; Student &amp; Young Professional Living
          </p>
          <p>
            Phnom Penh Districts &middot; USD Monthly Pricing &middot; LocalStorage Frontend Prototype
          </p>
        </div>
      </footer>

      <DemoAccountOverviewModal
        isOpen={overviewOpen}
        onClose={() => setOverviewOpen(false)}
        onOpenSwitchModal={() => setSwitchOpen(true)}
      />

      <SwitchPersonaModal
        isOpen={switchOpen}
        onClose={() => setSwitchOpen(false)}
      />

      <BottomNavBar />
    </div>
  );
}
