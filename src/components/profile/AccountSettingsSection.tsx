import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Bell,
  CheckCircle2,
  Eye,
  EyeOff,
  Globe,
  KeyRound,
  Lock,
  LogOut,
  Settings,
  Shield,
} from 'lucide-react';
import {
  DEFAULT_USER_ACCOUNT_SETTINGS,
  useAuth,
} from '../../hooks/useAuth';
import type {
  AppLanguageOption,
  NotificationPreferences,
} from '../../types';
import { Badge, Button, Card } from '../ui';

interface AccountSettingsSectionProps {
  onJumpToPrivacy: () => void;
  onRequestLogout: () => void;
}

const NOTIFICATION_ITEMS: Array<{
  key: keyof NotificationPreferences;
  label: string;
  description: string;
}> = [
  {
    key: 'bookingUpdates',
    label: 'Booking updates',
    description:
      'Receive alerts when landlords confirm, update, or respond to your reservation requests.',
  },
  {
    key: 'paymentReminders',
    label: 'Payment reminders',
    description:
      'Upcoming rent due dates and monthly EDC utility notice reminders in demo mode.',
  },
  {
    key: 'newRoomRecommendations',
    label: 'New room recommendations',
    description:
      'Matches in your preferred Phnom Penh districts and monthly USD budget.',
  },
  {
    key: 'roommateRecommendations',
    label: 'Roommate recommendations',
    description:
      'High-compatibility roommate suggestions and mutual-match agreement alerts.',
  },
];

export function AccountSettingsSection({
  onJumpToPrivacy,
  onRequestLogout,
}: AccountSettingsSectionProps) {
  const { currentUser, changePassword, updateAccountSettings } = useAuth();
  const settings = currentUser.accountSettings ?? DEFAULT_USER_ACCOUNT_SETTINGS;

  // Demo password change state
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [pwError, setPwError] = useState<string | null>(null);
  const [pwSuccess, setPwSuccess] = useState<string | null>(null);
  const [settingsNotice, setSettingsNotice] = useState<string | null>(null);

  useEffect(() => {
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
    setPwError(null);
    setPwSuccess(null);
    setSettingsNotice(null);
  }, [currentUser.id]);

  const handleToggleNotification = (key: keyof NotificationPreferences) => {
    const nextValue = !settings.notifications[key];
    updateAccountSettings({
      ...settings,
      notifications: {
        ...settings.notifications,
        [key]: nextValue,
      },
    });
    setSettingsNotice('Notification preferences saved to LocalStorage.');
  };

  const handleLanguageChange = (language: AppLanguageOption) => {
    updateAccountSettings({
      ...settings,
      language,
    });
    setSettingsNotice(
      `Language preference set to ${language} (saved locally for your Roomly profile).`
    );
  };

  const handlePasswordSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setPwError(null);
    setPwSuccess(null);

    if (newPassword !== confirmPassword) {
      setPwError('New password and confirmation do not match.');
      return;
    }

    const res = changePassword(currentPassword, newPassword);
    if (!res.ok) {
      setPwError(res.message);
      return;
    }

    setPwSuccess(res.message);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  };

  return (
    <Card
      id="account-settings-section"
      variant="clean"
      padding="lg"
      className="space-y-6 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Settings className="h-5 w-5 text-[#202020]" aria-hidden="true" />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Account Settings
            </h2>
            <Badge variant="neutral">LocalStorage Sync</Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Manage your demo password, notification alerts, language preference, privacy shortcut, and session.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onJumpToPrivacy}
          >
            <Shield className="h-4 w-4" aria-hidden="true" />
            <span>Account Privacy</span>
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRequestLogout}
            className="text-red-800 border-red-800/40 hover:bg-red-50 hover:border-red-800"
          >
            <LogOut className="h-4 w-4" aria-hidden="true" />
            <span>Logout</span>
          </Button>
        </div>
      </div>

      {settingsNotice && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs font-semibold text-[#202020] flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{settingsNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Notifications & Language */}
        <div className="lg:col-span-7 space-y-6">
          {/* Notification Preferences */}
          <fieldset className="space-y-3">
            <legend className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <Bell className="h-4 w-4 text-[#202020]" aria-hidden="true" />
              <span>Notification Preferences</span>
            </legend>

            <div className="space-y-2.5">
              {NOTIFICATION_ITEMS.map((item) => {
                const enabled = settings.notifications[item.key];
                const switchId = `notif-switch-${item.key}`;
                return (
                  <div
                    key={item.key}
                    className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex items-center justify-between gap-4"
                  >
                    <label
                      htmlFor={switchId}
                      className="flex-1 cursor-pointer space-y-0.5"
                    >
                      <span className="block text-sm font-bold text-[#202020]">
                        {item.label}
                      </span>
                      <span className="block text-xs text-[#737373]">
                        {item.description}
                      </span>
                    </label>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="text-[11px] font-bold text-[#202020] w-7 text-right">
                        {enabled ? 'ON' : 'OFF'}
                      </span>
                      <input
                        id={switchId}
                        type="checkbox"
                        role="switch"
                        checked={enabled}
                        onChange={() => handleToggleNotification(item.key)}
                        className="relative appearance-none h-7 w-12 rounded-full border-2 border-[#242424] bg-[#FFFFFF] checked:bg-[#B9E769] transition-colors cursor-pointer shrink-0 before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-5 before:w-5 before:rounded-full before:bg-[#242424] checked:before:translate-x-5 before:transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </fieldset>

          {/* Language Preferences */}
          <fieldset className="space-y-3">
            <legend className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <Globe className="h-4 w-4 text-[#202020]" aria-hidden="true" />
              <span>Language Preferences</span>
            </legend>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {(['English', 'Khmer'] as AppLanguageOption[]).map((lang) => {
                const selected = settings.language === lang;
                return (
                  <label
                    key={lang}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      selected
                        ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] hover:border-[#242424]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="profile-language"
                      value={lang}
                      checked={selected}
                      onChange={() => handleLanguageChange(lang)}
                      className="mt-0.5 accent-[#242424]"
                    />
                    <div>
                      <span className="block text-sm font-display font-bold text-[#202020]">
                        {lang === 'Khmer' ? 'Khmer (ភាសាខ្មែរ)' : 'English'}
                      </span>
                      <span className="block text-xs text-[#202020]/75 mt-0.5">
                        {lang === 'Khmer'
                          ? 'Saved as preferred future Khmer interface language'
                          : 'Default Roomly Cambodia interface language'}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
            <p className="text-[11px] text-[#737373]">
              Prototype note: your language selection is persisted to your Roomly profile in LocalStorage. Full UI translation is planned for a future localization release.
            </p>
          </fieldset>
        </div>

        {/* Right Column: Change Password (Demo Only) */}
        <div className="lg:col-span-5">
          <div className="p-5 rounded-2xl bg-[#F8F7F2] border-2 border-[#242424] space-y-4">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
                  <KeyRound className="h-4 w-4" aria-hidden="true" />
                  <span>Change Password</span>
                </h3>
                <Badge variant="highlight" brutal>
                  Demo Only
                </Badge>
              </div>
              <p className="text-xs text-[#737373]">
                Updates your local simulated login password in browser LocalStorage (no backend server).
              </p>
            </div>

            <form
              onSubmit={handlePasswordSubmit}
              noValidate
              className="space-y-3"
            >
              <div className="space-y-1">
                <label
                  htmlFor="pw-current"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Current Password
                </label>
                <div className="relative">
                  <input
                    id="pw-current"
                    name="currentPassword"
                    type={showPasswords ? 'text' : 'password'}
                    autoComplete="current-password"
                    required
                    value={currentPassword}
                    onChange={(e) => {
                      setCurrentPassword(e.target.value);
                      setPwError(null);
                      setPwSuccess(null);
                    }}
                    placeholder="Enter current demo password"
                    className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] pl-3 pr-10 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                  />
                  <button
                    type="button"
                    aria-pressed={showPasswords}
                    aria-label={
                      showPasswords ? 'Hide passwords' : 'Show passwords'
                    }
                    onClick={() => setShowPasswords((prev) => !prev)}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#737373] hover:text-[#202020] cursor-pointer"
                  >
                    {showPasswords ? (
                      <EyeOff className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Eye className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>
                </div>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="pw-new"
                  className="block text-xs font-bold text-[#202020]"
                >
                  New Password (min 6 characters)
                </label>
                <input
                  id="pw-new"
                  name="newPassword"
                  type={showPasswords ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={newPassword}
                  onChange={(e) => {
                    setNewPassword(e.target.value);
                    setPwError(null);
                    setPwSuccess(null);
                  }}
                  placeholder="At least 6 characters"
                  className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="pw-confirm"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Confirm New Password
                </label>
                <input
                  id="pw-confirm"
                  name="confirmPassword"
                  type={showPasswords ? 'text' : 'password'}
                  autoComplete="new-password"
                  required
                  value={confirmPassword}
                  onChange={(e) => {
                    setConfirmPassword(e.target.value);
                    setPwError(null);
                    setPwSuccess(null);
                  }}
                  placeholder="Re-enter new password"
                  className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                />
              </div>

              {pwError && (
                <div
                  role="alert"
                  className="p-2.5 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-center gap-2"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pwError}</span>
                </div>
              )}

              {pwSuccess && (
                <div
                  role="status"
                  className="p-2.5 rounded-xl border-2 border-[#242424] bg-[#B9E769]/40 text-[#202020] text-xs font-semibold flex items-center gap-2"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{pwSuccess}</span>
                </div>
              )}

              <Button type="submit" variant="primary" size="sm" fullWidth>
                <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Update Demo Password</span>
              </Button>
            </form>
          </div>
        </div>
      </div>
    </Card>
  );
}
