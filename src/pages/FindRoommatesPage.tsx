import { useOutletContext } from 'react-router-dom';
import { RoutePlaceholderShell } from '../components/common/RoutePlaceholderShell';
import { MAIN_NAV_ITEMS } from '../data/navigation';
import { useAuth } from '../hooks/useAuth';
import type { MainLayoutOutletContext } from '../layouts/MainLayout';

export function FindRoommatesPage() {
  const { currentUser } = useAuth();
  const { openDemoOverview } = useOutletContext<MainLayoutOutletContext>();
  const section = MAIN_NAV_ITEMS[2];
  const prefs = currentUser.roommatePreferences;

  return (
    <RoutePlaceholderShell
      section={section}
      onInspectDemoData={openDemoOverview}
      dataReadyLabel="Roommate Compatibility Criteria Loaded from LocalStorage"
      dataHighlights={[
        `Budget & Move-in: $${prefs.budgetMinUsd}-$${prefs.budgetMaxUsd}/mo by ${prefs.moveInDate}`,
        `Lifestyle: ${prefs.sleepSchedule} · ${prefs.cleanlinessLevel}`,
        `Preferences: ${prefs.genderPreference} · ${prefs.smokingPolicy} · ${prefs.languages.join(' & ')}`,
      ]}
    />
  );
}
