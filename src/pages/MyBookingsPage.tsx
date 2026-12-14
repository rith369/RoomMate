import { useOutletContext } from 'react-router-dom';
import { RoutePlaceholderShell } from '../components/common/RoutePlaceholderShell';
import { MAIN_NAV_ITEMS } from '../data/navigation';
import { useAuth } from '../hooks/useAuth';
import type { MainLayoutOutletContext } from '../layouts/MainLayout';

export function MyBookingsPage() {
  const { currentUser } = useAuth();
  const { openDemoOverview } = useOutletContext<MainLayoutOutletContext>();
  const section = MAIN_NAV_ITEMS[3];

  const totalPayments = currentUser.bookings.reduce(
    (sum, b) => sum + b.payments.length,
    0
  );

  return (
    <RoutePlaceholderShell
      section={section}
      onInspectDemoData={openDemoOverview}
      dataReadyLabel={`${currentUser.bookings.length} Rental Bookings & ${totalPayments} Payment Records Loaded`}
      dataHighlights={currentUser.bookings.map(
        (b) =>
          `${b.propertyTitle} (${b.roomLabel}) — ${b.status} · $${b.monthlyRentUsd}/mo`
      )}
    />
  );
}
