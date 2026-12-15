import {
  useEffect,
  useRef,
  useState,
  type ChangeEvent,
  type FormEvent,
} from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Pencil,
  RotateCcw,
  Save,
  Upload,
  User,
  X,
} from 'lucide-react';
import { USER_GENDER_OPTIONS } from '../../data/questionnaireOptions';
import { DEFAULT_AVATAR_URL, useAuth } from '../../hooks/useAuth';
import type { UserGenderOption, UserRoleType } from '../../types';
import { Badge, Button, Card, Input } from '../ui';
import { processAvatarFile } from './avatarUploadUtils';

interface PersonalInfoSectionProps {
  isEditing: boolean;
  onEditingChange: (editing: boolean) => void;
}

export function PersonalInfoSection({
  isEditing,
  onEditingChange,
}: PersonalInfoSectionProps) {
  const { currentUser, updatePersonalProfile } = useAuth();

  const [fullName, setFullName] = useState(currentUser.fullName);
  const [email, setEmail] = useState(currentUser.email);
  const [phone, setPhone] = useState(currentUser.phone);
  const [gender, setGender] = useState<UserGenderOption>(
    currentUser.gender ?? 'Prefer not to say'
  );
  const [dateOfBirth, setDateOfBirth] = useState(
    currentUser.dateOfBirth ?? ''
  );
  const [roleType, setRoleType] = useState<UserRoleType>(currentUser.roleType);
  const [roleTitle, setRoleTitle] = useState(currentUser.roleTitle);
  const [organization, setOrganization] = useState(currentUser.organization);
  const [bio, setBio] = useState(currentUser.bio);
  const [avatarUrl, setAvatarUrl] = useState(
    currentUser.avatarUrl || DEFAULT_AVATAR_URL
  );

  const [avatarError, setAvatarError] = useState<string | null>(null);
  const [fieldError, setFieldError] = useState<string | null>(null);
  const [errorField, setErrorField] = useState<
    'fullName' | 'email' | 'phone' | 'organization' | 'dateOfBirth' | null
  >(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setFullName(currentUser.fullName);
    setEmail(currentUser.email);
    setPhone(currentUser.phone);
    setGender(currentUser.gender ?? 'Prefer not to say');
    setDateOfBirth(currentUser.dateOfBirth ?? '');
    setRoleType(currentUser.roleType);
    setRoleTitle(currentUser.roleTitle);
    setOrganization(currentUser.organization);
    setBio(currentUser.bio);
    setAvatarUrl(currentUser.avatarUrl || DEFAULT_AVATAR_URL);
  }, [currentUser]);

  const handleCancel = () => {
    setFullName(currentUser.fullName);
    setEmail(currentUser.email);
    setPhone(currentUser.phone);
    setGender(currentUser.gender ?? 'Prefer not to say');
    setDateOfBirth(currentUser.dateOfBirth ?? '');
    setRoleType(currentUser.roleType);
    setRoleTitle(currentUser.roleTitle);
    setOrganization(currentUser.organization);
    setBio(currentUser.bio);
    setAvatarUrl(currentUser.avatarUrl || DEFAULT_AVATAR_URL);
    setAvatarError(null);
    setFieldError(null);
    setErrorField(null);
    onEditingChange(false);
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    setAvatarError(null);
    const result = await processAvatarFile(file);
    if (!result.ok) {
      setAvatarError(result.error);
      return;
    }
    setAvatarUrl(result.dataUrl);
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFieldError(null);
    setErrorField(null);
    setSuccessMsg(null);

    const res = updatePersonalProfile({
      fullName,
      email,
      phone,
      gender,
      dateOfBirth,
      roleType,
      roleTitle,
      organization,
      bio,
      avatarUrl,
    });

    if (!res.ok) {
      setFieldError(res.message);
      setErrorField(res.field ?? null);
      return;
    }

    onEditingChange(false);
    setSuccessMsg(res.message);
  };

  return (
    <Card
      id="personal-info-section"
      variant="clean"
      padding="lg"
      className="space-y-5 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <User className="h-5 w-5 text-[#202020]" aria-hidden="true" />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Personal Information
            </h2>
            <Badge variant="neutral">LocalStorage Sync</Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Manage your identity details, university or occupation, bio, and profile portrait.
          </p>
        </div>

        <Button
          type="button"
          variant={isEditing ? 'outline' : 'brutal-outline'}
          size="sm"
          onClick={() => {
            if (isEditing) {
              handleCancel();
            } else {
              setSuccessMsg(null);
              onEditingChange(true);
            }
          }}
        >
          {isEditing ? (
            <>
              <X className="h-4 w-4" aria-hidden="true" />
              <span>Cancel</span>
            </>
          ) : (
            <>
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </>
          )}
        </Button>
      </div>

      {successMsg && !isEditing && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs sm:text-sm font-semibold text-[#202020] flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{successMsg}</span>
        </div>
      )}

      {!isEditing ? (
        <div className="space-y-4">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Full Name</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {currentUser.fullName}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Email Address</dt>
              <dd className="font-bold text-[#202020] mt-0.5 break-all">
                {currentUser.email}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Phone Number</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {currentUser.phone}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Gender</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {currentUser.gender ?? 'Prefer not to say'}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Date of Birth</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {currentUser.dateOfBirth
                  ? `${currentUser.dateOfBirth} (Age ${currentUser.age})`
                  : `Not specified (Age ${currentUser.age})`}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">
                University / Occupation
              </dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {currentUser.roleTitle} &middot; {currentUser.organization}
              </dd>
            </div>
          </dl>

          <div className="p-4 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-1">
            <p className="text-xs font-semibold text-[#737373]">
              Short Personal Introduction
            </p>
            <p className="text-sm text-[#202020] leading-relaxed">
              {currentUser.bio}
            </p>
          </div>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          aria-labelledby="personal-info-edit-note"
          className="space-y-5"
        >
          <p id="personal-info-edit-note" className="text-xs text-[#737373]">
            Fields marked with <span className="text-red-700 font-bold">*</span>{' '}
            are required. Email changes are validated for format and duplicate accounts.
          </p>

          {/* Profile Picture Uploader */}
          <div className="p-4 rounded-2xl bg-[#F8F7F2] border-2 border-[#242424] flex flex-col sm:flex-row sm:items-center gap-4">
            <img
              src={avatarUrl || DEFAULT_AVATAR_URL}
              alt="Profile picture preview"
              className="h-20 w-20 rounded-2xl object-cover object-top bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] shrink-0"
            />
            <div className="flex-1 space-y-2">
              <div>
                <p className="text-sm font-display font-bold text-[#202020]">
                  Profile Picture
                </p>
                <p className="text-xs text-[#737373]">
                  JPG, PNG, or WebP up to 2.5 MB (automatically cropped and compressed to fit LocalStorage).
                </p>
              </div>

              <input
                ref={fileInputRef}
                id="profile-avatar-upload"
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleFileChange}
                className="sr-only"
              />

              <div className="flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  variant="highlight"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Upload From Device</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setAvatarUrl(DEFAULT_AVATAR_URL);
                    setAvatarError(null);
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Use Default Image</span>
                </Button>
              </div>

              {avatarError && (
                <p
                  role="alert"
                  className="text-xs font-semibold text-red-700 flex items-center gap-1.5"
                >
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{avatarError}</span>
                </p>
              )}
            </div>
          </div>

          {/* Core Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input
              label="Full Name"
              name="fullName"
              required
              autoComplete="name"
              value={fullName}
              errorText={
                errorField === 'fullName' ? (fieldError ?? undefined) : undefined
              }
              onChange={(e) => {
                setFullName(e.target.value);
                setFieldError(null);
                setErrorField(null);
              }}
            />

            <Input
              label="Email Address"
              name="email"
              type="email"
              required
              autoComplete="email"
              value={email}
              errorText={
                errorField === 'email' ? (fieldError ?? undefined) : undefined
              }
              helperText="Must be a valid, unique email address."
              onChange={(e) => {
                setEmail(e.target.value);
                setFieldError(null);
                setErrorField(null);
              }}
            />

            <Input
              label="Phone Number"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              errorText={
                errorField === 'phone' ? (fieldError ?? undefined) : undefined
              }
              placeholder="+855 12 845 392"
              onChange={(e) => {
                setPhone(e.target.value);
                setFieldError(null);
                setErrorField(null);
              }}
            />

            <Input
              label="Date of Birth (Optional)"
              name="dateOfBirth"
              type="date"
              autoComplete="bday"
              value={dateOfBirth}
              errorText={
                errorField === 'dateOfBirth'
                  ? (fieldError ?? undefined)
                  : undefined
              }
              onChange={(e) => {
                setDateOfBirth(e.target.value);
                setFieldError(null);
                setErrorField(null);
              }}
            />

            <div className="space-y-1.5">
              <label
                htmlFor="profile-gender-select"
                className="block text-sm font-semibold text-[#202020]"
              >
                Gender (Optional)
              </label>
              <select
                id="profile-gender-select"
                name="gender"
                value={gender}
                onChange={(e) => setGender(e.target.value as UserGenderOption)}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {USER_GENDER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="profile-role-type"
                className="block text-sm font-semibold text-[#202020]"
              >
                Primary Status
              </label>
              <select
                id="profile-role-type"
                name="roleType"
                value={roleType}
                onChange={(e) => setRoleType(e.target.value as UserRoleType)}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                <option value="University Student">University Student</option>
                <option value="Young Professional">Young Professional</option>
              </select>
            </div>

            <Input
              label="University or Employer"
              name="organization"
              required
              autoComplete="organization"
              value={organization}
              errorText={
                errorField === 'organization'
                  ? (fieldError ?? undefined)
                  : undefined
              }
              onChange={(e) => {
                setOrganization(e.target.value);
                setFieldError(null);
                setErrorField(null);
              }}
            />

            <Input
              label="Major or Job Title"
              name="roleTitle"
              autoComplete="organization-title"
              value={roleTitle}
              placeholder="e.g., Year 3 Computer Science Student"
              onChange={(e) => setRoleTitle(e.target.value)}
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="profile-bio-textarea"
              className="block text-sm font-semibold text-[#202020]"
            >
              Short Personal Introduction
            </label>
            <textarea
              id="profile-bio-textarea"
              name="bio"
              rows={3}
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              placeholder="Tell potential landlords and roommates about your daily schedule, study focus, or neighborhood preferences..."
              className="w-full rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] p-3 text-sm text-[#202020] placeholder:text-[#737373]/75 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
            />
          </div>

          {fieldError && !errorField && (
            <div
              role="alert"
              className="p-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-center gap-2"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{fieldError}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#E5E3DA]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleCancel}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Personal Info</span>
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
