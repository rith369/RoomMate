import { useOutletContext } from 'react-router-dom';
import { RoutePlaceholderShell } from '../components/common/RoutePlaceholderShell';
import { MAIN_NAV_ITEMS } from '../data/navigation';
import { useAuth } from '../hooks/useAuth';
import type { MainLayoutOutletContext } from '../layouts/MainLayout';

export function ProfilePage() {
  const { currentUser } = useAuth();
  const { openDemoOverview } = useOutletContext<MainLayoutOutletContext>();
  const section = MAIN_NAV_ITEMS[4];

  return (
    <RoutePlaceholderShell
      section={section}
      onInspectDemoData={openDemoOverview}
      dataReadyLabel={`Verified Profile Ready for ${currentUser.fullName}`}
      dataHighlights={[
        `${currentUser.roleTitle} at ${currentUser.organization}`,
        `District: ${currentUser.currentDistrict} · Phone: ${currentUser.phone}`,
        `${currentUser.savedRooms.length} Saved Rooms · ${currentUser.bookings.length} Lease Bookings`,
      ]}
    />
  );
}
