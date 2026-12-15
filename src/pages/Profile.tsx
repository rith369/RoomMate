import { useMemo, useState } from 'react';
import {
  Building2,
  Heart,
  Settings,
  ShieldCheck,
  Sparkles,
  User,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import {
  AccommodationPreferencesSection,
  AccountSettingsSection,
  DeleteAccountConfirmModal,
  LogoutConfirmModal,
  PersonalInfoSection,
  PrivacySecuritySection,
  ProfileOverviewHeader,
  RoommatePreferencesSection,
  SavedRoomsSection,
} from '../components/profile';
import { ROOMMATES_DATA } from '../data/roommates';
import { useAuth } from '../hooks/useAuth';
import { useRoommateMatches } from '../hooks/useRoommateMatches';
import { calculateRoommateCompatibility } from '../utils/roommateCompatibility';

const SECTION_LINKS = [
  { id: 'personal-info-section', label: 'Personal Info', Icon: User },
  {
    id: 'accommodation-prefs-section',
    label: 'Accommodation',
    Icon: Building2,
  },
  { id: 'roommate-prefs-section', label: 'Roommate Match', Icon: Sparkles },
  { id: 'saved-rooms-section', label: 'Saved Rooms', Icon: Heart },
  { id: 'account-settings-section', label: 'Account Settings', Icon: Settings },
  {
    id: 'privacy-security-section',
    label: 'Privacy & Security',
    Icon: ShieldCheck,
  },
] as const;

export function Profile() {
  const { currentUser, logout, deleteCurrentAccount } = useAuth();
  const { mutualMatchCount } = useRoommateMatches(currentUser.id);
  const navigate = useNavigate();

  const [isEditingPersonal, setIsEditingPersonal] = useState(false);
  const [logoutModalOpen, setLogoutModalOpen] = useState(false);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);

  const compatibleMatchesCount = useMemo(() => {
    return ROOMMATES_DATA.filter(
      (candidate) =>
        calculateRoommateCompatibility(
          currentUser.questionnaireAnswers,
          candidate
        ).score >= 75
    ).length;
  }, [currentUser.questionnaireAnswers]);

  const completedBookingsCount = useMemo(() => {
    return currentUser.bookings.filter((b) => b.status === 'Completed').length;
  }, [currentUser.bookings]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleEditProfileClick = () => {
    setIsEditingPersonal(true);
    window.requestAnimationFrame(() => {
      scrollToSection('personal-info-section');
    });
  };

  const handleConfirmLogout = () => {
    setLogoutModalOpen(false);
    logout();
    navigate('/login', {
      replace: true,
      state: {
        notice:
          'You have signed out of Roomly. Your bookings, saved rooms, and preferences remain preserved locally.',
      },
    });
  };

  const handleConfirmDeleteAccount = () => {
    setDeleteModalOpen(false);
    const { redirectTo } = deleteCurrentAccount();
    navigate(redirectTo, {
      replace: true,
      state: {
        notice:
          'Simulated account deletion complete: local account data was removed from this browser.',
      },
    });
  };

  return (
    <div className="space-y-7 pb-12">
      {/* 1. Profile Overview & Calculated Activity Stats */}
      <ProfileOverviewHeader
        user={currentUser}
        savedRoomsCount={currentUser.savedRooms.length}
        compatibleMatchesCount={compatibleMatchesCount}
        mutualMatchesCount={mutualMatchCount}
        totalBookingsCount={currentUser.bookings.length}
        completedBookingsCount={completedBookingsCount}
        onEditProfile={handleEditProfileClick}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      {/* Quick Section Navigation Strip */}
      <nav aria-label="Profile sections">
        <ul className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1.5">
          {SECTION_LINKS.map(({ id, label, Icon }) => (
            <li key={id} className="shrink-0">
              <button
                type="button"
                onClick={() => scrollToSection(id)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FFFFFF] border-[1.5px] border-[#E5E3DA] hover:border-[#242424] hover:bg-[#B9E769]/35 text-xs font-bold text-[#202020] transition-colors cursor-pointer"
              >
                <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </nav>

      {/* 2. Personal Information */}
      <PersonalInfoSection
        isEditing={isEditingPersonal}
        onEditingChange={setIsEditingPersonal}
      />

      {/* 3. Accommodation Preferences (Synced with Find a Room) */}
      <AccommodationPreferencesSection />

      {/* 4. Roommate Preferences (Synced with Find Roommates) */}
      <RoommatePreferencesSection />

      {/* 5. Saved Rooms (Synced with Find a Room Favorites) */}
      <SavedRoomsSection />

      {/* 6. Account Settings */}
      <AccountSettingsSection
        onJumpToPrivacy={() => scrollToSection('privacy-security-section')}
        onRequestLogout={() => setLogoutModalOpen(true)}
      />

      {/* 7. Privacy & Security */}
      <PrivacySecuritySection
        onRequestDeleteAccount={() => setDeleteModalOpen(true)}
      />

      {/* 8. Confirmation Modals */}
      <LogoutConfirmModal
        isOpen={logoutModalOpen}
        userName={currentUser.fullName}
        onClose={() => setLogoutModalOpen(false)}
        onConfirmLogout={handleConfirmLogout}
      />

      <DeleteAccountConfirmModal
        isOpen={deleteModalOpen}
        userName={currentUser.fullName}
        userEmail={currentUser.email}
        onClose={() => setDeleteModalOpen(false)}
        onConfirmDelete={handleConfirmDeleteAccount}
      />
    </div>
  );
}
