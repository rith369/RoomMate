import {
  Briefcase,
  Calendar,
  CalendarCheck2,
  CheckCircle2,
  Heart,
  LogOut,
  Mail,
  Pencil,
  Phone,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { DEFAULT_AVATAR_URL } from '../../hooks/useAuth';
import type { DemoUserAccount } from '../../types';
import { Badge, Button, Card } from '../ui';

interface ProfileOverviewHeaderProps {
  user: DemoUserAccount;
  savedRoomsCount: number;
  compatibleMatchesCount: number;
  mutualMatchesCount: number;
  totalBookingsCount: number;
  completedBookingsCount: number;
  onEditProfile: () => void;
  onRequestLogout: () => void;
}

export function ProfileOverviewHeader({
  user,
  savedRoomsCount,
  compatibleMatchesCount,
  mutualMatchesCount,
  totalBookingsCount,
  completedBookingsCount,
  onEditProfile,
  onRequestLogout,
}: ProfileOverviewHeaderProps) {
  const avatarSrc = user.avatarUrl || DEFAULT_AVATAR_URL;

  return (
    <section aria-labelledby="profile-overview-heading" className="space-y-6">
      {/* Main Hero Overview Card */}
      <Card variant="featured" padding="lg" className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 min-w-0">
            <div className="relative shrink-0 self-start sm:self-center">
              <img
                src={avatarSrc}
                alt={`${user.fullName} profile portrait`}
                fetchPriority="high"
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-cover object-top bg-[#F8F7F2] border-2 border-[#242424] shadow-[4px_4px_0px_#242424]"
              />
              {user.verifiedId && (
                <span
                  title="Verified Roomly Member (Demo)"
                  className="absolute -bottom-2 -right-2 h-8 w-8 rounded-xl bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center"
                >
                  <ShieldCheck
                    className="h-4 w-4 text-[#202020]"
                    aria-hidden="true"
                  />
                </span>
              )}
            </div>

            <div className="space-y-2 min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="lime" brutal>
                  Your space, your preferences.
                </Badge>
                <Badge variant="highlight" brutal>
                  {user.roleType}
                </Badge>
                {user.verifiedId && (
                  <Badge variant="blue" brutal>
                    Demo Verified ID
                  </Badge>
                )}
              </div>

              <div>
                <h1
                  id="profile-overview-heading"
                  className="text-2xl sm:text-3xl font-display font-bold text-[#202020] tracking-tight"
                >
                  {user.fullName}
                </h1>
                <p className="text-sm font-medium text-[#737373] mt-0.5 flex items-center gap-1.5">
                  <Briefcase className="h-4 w-4 shrink-0 text-[#202020]" aria-hidden="true" />
                  <span>
                    {user.roleTitle} &middot; {user.organization}
                  </span>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 text-xs sm:text-sm text-[#737373] pt-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
                  <span>{user.email}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Phone className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
                  <span>{user.phone}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
                  <span>Joined {user.memberSince}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <Button
              type="button"
              variant="primary"
              size="md"
              onClick={onEditProfile}
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              <span>Edit Profile</span>
            </Button>
            <Button
              type="button"
              variant="outline"
              size="md"
              onClick={onRequestLogout}
              className="text-red-800 border-red-800/40 hover:bg-red-50 hover:border-red-800"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>Logout</span>
            </Button>
          </div>
        </div>

        {/* Short Bio Preview */}
        <p className="text-sm text-[#202020]/85 leading-relaxed pt-4 border-t border-[#E5E3DA]">
          {user.bio}
        </p>
      </Card>

      {/* 4 Activity Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card variant="clean" padding="md" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#737373]">
              Saved Rooms
            </span>
            <span className="h-8 w-8 rounded-xl bg-[#FFD166] border-[1.5px] border-[#242424] flex items-center justify-center">
              <Heart className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
            {savedRoomsCount}
          </p>
          <p className="text-xs text-[#737373]">Synced with Find a Room</p>
        </Card>

        <Card variant="tinted-lime" padding="md" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#202020]">
              Roommate Matches
            </span>
            <span className="h-8 w-8 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] flex items-center justify-center">
              <Users className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
            {compatibleMatchesCount}
          </p>
          <p className="text-xs text-[#202020]/80">
            75%+ compatibility ({mutualMatchesCount} mutual)
          </p>
        </Card>

        <Card variant="tinted-blue" padding="md" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-[#202020]">
              Total Bookings
            </span>
            <span className="h-8 w-8 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#242424] flex items-center justify-center">
              <CalendarCheck2
                className="h-4 w-4 text-[#202020]"
                aria-hidden="true"
              />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
            {totalBookingsCount}
          </p>
          <p className="text-xs text-[#202020]/80">Synced with My Bookings</p>
        </Card>

        <Card variant="clean" padding="md" className="space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-[#737373]">
              Completed Bookings
            </span>
            <span className="h-8 w-8 rounded-xl bg-[#B9E769] border-[1.5px] border-[#242424] flex items-center justify-center">
              <CheckCircle2
                className="h-4 w-4 text-[#202020]"
                aria-hidden="true"
              />
            </span>
          </div>
          <p className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
            {completedBookingsCount}
          </p>
          <p className="text-xs text-[#737373]">Past completed leases</p>
        </Card>
      </div>
    </section>
  );
}
