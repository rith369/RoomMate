import { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Eye,
  Info,
  Lock,
  ShieldCheck,
  Trash2,
} from 'lucide-react';
import {
  DEFAULT_USER_ACCOUNT_SETTINGS,
  useAuth,
} from '../../hooks/useAuth';
import type {
  ContactVisibilityOption,
  ProfileVisibilityOption,
} from '../../types';
import { Badge, Button, Card } from '../ui';

interface PrivacySecuritySectionProps {
  onRequestDeleteAccount: () => void;
}

const PROFILE_VISIBILITY_OPTIONS: Array<{
  value: ProfileVisibilityOption;
  label: string;
  description: string;
}> = [
  {
    value: 'Roomly Members Only',
    label: 'Roomly Members Only',
    description:
      'Visible to signed-in Cambodia students & young professionals looking for roommates.',
  },
  {
    value: 'Public Preview',
    label: 'Public Preview',
    description:
      'First name, district, and compatibility highlights appear in discovery listings.',
  },
  {
    value: 'Hidden / Private',
    label: 'Hidden / Private',
    description:
      'Pauses your roommate discovery visibility while keeping your bookings and favorites active.',
  },
];

const CONTACT_VISIBILITY_OPTIONS: Array<{
  value: ContactVisibilityOption;
  label: string;
  description: string;
}> = [
  {
    value: 'Mutual Matches Only',
    label: 'Mutual Matches Only (Recommended)',
    description:
      'External social links unlock only after both you and a roommate agree to match.',
  },
  {
    value: 'Never Share Externally',
    label: 'Never Share Externally',
    description:
      'Locks all external contact sharing across roommate discovery; private phone & email always stay hidden.',
  },
];

export function PrivacySecuritySection({
  onRequestDeleteAccount,
}: PrivacySecuritySectionProps) {
  const { currentUser, lastLoginAt, updateAccountSettings } = useAuth();
  const settings = currentUser.accountSettings ?? DEFAULT_USER_ACCOUNT_SETTINGS;
  const [privacyNotice, setPrivacyNotice] = useState<string | null>(null);

  const handleProfileVisibility = (profileVisibility: ProfileVisibilityOption) => {
    updateAccountSettings({
      ...settings,
      privacy: {
        ...settings.privacy,
        profileVisibility,
      },
    });
    setPrivacyNotice(
      `Profile visibility updated to "${profileVisibility}" and saved to LocalStorage.`
    );
  };

  const handleContactVisibility = (contactVisibility: ContactVisibilityOption) => {
    updateAccountSettings({
      ...settings,
      privacy: {
        ...settings.privacy,
        contactVisibility,
      },
    });
    setPrivacyNotice(
      `Contact visibility updated to "${contactVisibility}" and saved to LocalStorage.`
    );
  };

  const handlePrivacyToggle = (
    field: 'showUniversityOrOccupation' | 'allowCompatibilityIndexing'
  ) => {
    updateAccountSettings({
      ...settings,
      privacy: {
        ...settings.privacy,
        [field]: !settings.privacy[field],
      },
    });
    setPrivacyNotice('Privacy settings updated in LocalStorage.');
  };

  return (
    <Card
      id="privacy-security-section"
      variant="clean"
      padding="lg"
      className="space-y-6 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <ShieldCheck
              className="h-5 w-5 text-[#202020]"
              aria-hidden="true"
            />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Privacy &amp; Security
            </h2>
            <Badge variant="lime" brutal>
              Private Contacts Protected
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Control how your Roomly profile appears and manage simulated local account data.
          </p>
        </div>
      </div>

      {privacyNotice && (
        <div
          role="status"
          className="px-4 py-2.5 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs font-semibold text-[#202020] flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{privacyNotice}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Visibility Controls */}
        <div className="lg:col-span-7 space-y-5">
          {/* Profile Visibility */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-display font-bold text-[#202020] flex items-center gap-1.5">
              <Eye className="h-4 w-4" aria-hidden="true" />
              <span>Profile Visibility Settings</span>
            </legend>
            <div className="space-y-2">
              {PROFILE_VISIBILITY_OPTIONS.map((opt) => {
                const selected = settings.privacy.profileVisibility === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      selected
                        ? 'bg-[#B9E769]/35 border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] hover:border-[#242424]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="profile-visibility"
                      value={opt.value}
                      checked={selected}
                      onChange={() => handleProfileVisibility(opt.value)}
                      className="mt-1 accent-[#242424]"
                    />
                    <div>
                      <span className="block text-sm font-bold text-[#202020]">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-[#737373] mt-0.5">
                        {opt.description}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Contact Information Visibility */}
          <fieldset className="space-y-2.5">
            <legend className="text-sm font-display font-bold text-[#202020] flex items-center gap-1.5">
              <Lock className="h-4 w-4" aria-hidden="true" />
              <span>Contact Information Visibility</span>
            </legend>
            <div className="space-y-2">
              {CONTACT_VISIBILITY_OPTIONS.map((opt) => {
                const selected = settings.privacy.contactVisibility === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`p-3.5 rounded-xl border cursor-pointer transition-all flex items-start gap-3 ${
                      selected
                        ? 'bg-[#A8C7FA]/35 border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] hover:border-[#242424]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="contact-visibility"
                      value={opt.value}
                      checked={selected}
                      onChange={() => handleContactVisibility(opt.value)}
                      className="mt-1 accent-[#242424]"
                    />
                    <div>
                      <span className="block text-sm font-bold text-[#202020]">
                        {opt.label}
                      </span>
                      <span className="block text-xs text-[#737373] mt-0.5">
                        {opt.description}
                      </span>
                    </div>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Fine-grained Privacy Switches */}
          <div className="space-y-2">
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex items-center justify-between gap-4">
              <label
                htmlFor="privacy-show-org"
                className="flex-1 cursor-pointer"
              >
                <span className="block text-xs sm:text-sm font-bold text-[#202020]">
                  Show university or occupation on discovery cards
                </span>
                <span className="block text-xs text-[#737373]">
                  Private email and phone number are never shown publicly.
                </span>
              </label>
              <input
                id="privacy-show-org"
                type="checkbox"
                role="switch"
                checked={settings.privacy.showUniversityOrOccupation}
                onChange={() =>
                  handlePrivacyToggle('showUniversityOrOccupation')
                }
                className="relative appearance-none h-7 w-12 rounded-full border-2 border-[#242424] bg-[#FFFFFF] checked:bg-[#B9E769] transition-colors cursor-pointer shrink-0 before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-5 before:w-5 before:rounded-full before:bg-[#242424] checked:before:translate-x-5 before:transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
              />
            </div>

            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex items-center justify-between gap-4">
              <label
                htmlFor="privacy-compat-index"
                className="flex-1 cursor-pointer"
              >
                <span className="block text-xs sm:text-sm font-bold text-[#202020]">
                  Use my lifestyle preferences for roommate compatibility scoring
                </span>
                <span className="block text-xs text-[#737373]">
                  Allows dynamic calculation on Find Roommates.
                </span>
              </label>
              <input
                id="privacy-compat-index"
                type="checkbox"
                role="switch"
                checked={settings.privacy.allowCompatibilityIndexing}
                onChange={() =>
                  handlePrivacyToggle('allowCompatibilityIndexing')
                }
                className="relative appearance-none h-7 w-12 rounded-full border-2 border-[#242424] bg-[#FFFFFF] checked:bg-[#B9E769] transition-colors cursor-pointer shrink-0 before:content-[''] before:absolute before:top-0.5 before:left-0.5 before:h-5 before:w-5 before:rounded-full before:bg-[#242424] checked:before:translate-x-5 before:transition-transform focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
              />
            </div>
          </div>
        </div>

        {/* Account Information & Simulated Delete Account */}
        <div className="lg:col-span-5 space-y-4">
          <div className="p-4 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-3">
            <h3 className="text-sm font-display font-bold uppercase tracking-wider text-[#202020] flex items-center gap-1.5">
              <Info className="h-4 w-4" aria-hidden="true" />
              <span>Account Information</span>
            </h3>
            <dl className="space-y-2 text-xs">
              <div className="flex justify-between gap-2">
                <dt className="text-[#737373]">Account ID</dt>
                <dd className="font-mono font-bold text-[#202020]">
                  {currentUser.id}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#737373]">Account Created</dt>
                <dd className="font-semibold text-[#202020]">
                  {currentUser.memberSince}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#737373]">Last Sign-In</dt>
                <dd className="font-semibold text-[#202020]">
                  {lastLoginAt ? lastLoginAt.slice(0, 10) : 'Current session'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#737373]">Questionnaire Status</dt>
                <dd className="font-semibold text-[#202020]">
                  {currentUser.questionnaireCompleted
                    ? 'Completed'
                    : 'Incomplete'}
                </dd>
              </div>
              <div className="flex justify-between gap-2">
                <dt className="text-[#737373]">Data Storage</dt>
                <dd className="font-semibold text-[#202020]">
                  Browser LocalStorage (Client-Only)
                </dd>
              </div>
            </dl>
          </div>

          <div className="p-5 rounded-2xl border-2 border-[#991B1B] bg-[#FEE2E2]/55 space-y-3">
            <div className="flex items-start gap-2.5 text-[#7F1D1D]">
              <AlertTriangle
                className="h-5 w-5 shrink-0 mt-0.5"
                aria-hidden="true"
              />
              <div>
                <h3 className="text-sm font-display font-bold">
                  Delete Account (Simulated)
                </h3>
                <p className="text-xs leading-relaxed mt-1">
                  Account deletion is simulated in this frontend prototype and only removes your profile from this browser&apos;s LocalStorage—no real server or remote database is involved.
                </p>
              </div>
            </div>

            <Button
              type="button"
              variant="outline"
              size="sm"
              fullWidth
              onClick={onRequestDeleteAccount}
              className="bg-[#FFFFFF] text-[#991B1B] border-2 border-[#991B1B] shadow-[2px_2px_0px_#991B1B] hover:bg-[#FEE2E2]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
              <span>Delete Account</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
