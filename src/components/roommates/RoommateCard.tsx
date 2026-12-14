import {
  ArrowRight,
  GraduationCap,
  MapPin,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { RoommateCompatibilityResult, RoommateProfile } from '../../types';
import { Badge, Card } from '../ui';
import { CompatibilityBadge } from './CompatibilityBadge';

interface RoommateCardProps {
  profile: RoommateProfile;
  compatibility: RoommateCompatibilityResult;
  isRecent?: boolean;
  priorityImage?: boolean;
}

export function RoommateCard({
  profile,
  compatibility,
  isRecent = false,
  priorityImage = false,
}: RoommateCardProps) {
  return (
    <Card
      variant="clean"
      padding="none"
      className="overflow-hidden flex flex-col transition-all duration-150 hover:border-[#242424] hover:shadow-[4px_4px_0px_#242424]"
    >
      {/* Portrait Header */}
      <div className="relative aspect-[4/3] w-full bg-[#E5E3DA] overflow-hidden">
        <Link
          to={`/find-roommates/${profile.id}`}
          className="block w-full h-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#242424]"
        >
          <img
            src={profile.avatarUrl}
            alt={`${profile.fullName}, ${profile.age}, ${profile.universityOrOccupation}`}
            fetchPriority={priorityImage ? 'high' : undefined}
            loading={priorityImage ? undefined : 'lazy'}
            className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-[1.03]"
          />
        </Link>

        {/* Compatibility Score Pill */}
        <div className="absolute top-3 left-3 pointer-events-none">
          <CompatibilityBadge
            score={compatibility.score}
            label={compatibility.label}
            compact
          />
        </div>

        {/* Verified / Recent Pill */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 pointer-events-none">
          {profile.verifiedProfile && (
            <Badge variant="neutral" brutal>
              <ShieldCheck className="h-3 w-3 text-[#202020]" aria-hidden="true" />
              Verified
            </Badge>
          )}
          {isRecent && (
            <Badge variant="highlight" brutal>
              New
            </Badge>
          )}
        </div>

        {/* Budget Chip */}
        <div className="absolute bottom-3 left-3 px-2.5 py-1 rounded-xl bg-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] pointer-events-none inline-flex items-center gap-1.5">
          <Wallet className="h-3.5 w-3.5 text-[#202020]" aria-hidden="true" />
          <span className="text-xs font-display font-bold text-[#202020]">
            ${profile.budgetMinUsd}&ndash;${profile.budgetMaxUsd}
          </span>
          <span className="text-[11px] text-[#737373]">/mo</span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col gap-3">
        <div className="space-y-1">
          <div className="flex items-baseline justify-between gap-2">
            <Link
              to={`/find-roommates/${profile.id}`}
              className="group focus-visible:outline-2 focus-visible:outline-[#242424] rounded"
            >
              <h3 className="text-lg font-display font-bold text-[#202020] group-hover:underline decoration-2 decoration-[#B9E769] underline-offset-4">
                {profile.fullName}, {profile.age}
              </h3>
            </Link>
            <span className="text-[11px] font-semibold text-[#737373] shrink-0">
              {profile.preferredRoomType}
            </span>
          </div>

          <p className="text-xs font-medium text-[#202020] flex items-center gap-1.5">
            <GraduationCap className="h-3.5 w-3.5 shrink-0 text-[#737373]" aria-hidden="true" />
            <span className="truncate">{profile.universityOrOccupation}</span>
          </p>

          <p className="text-xs text-[#737373] flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-[#202020]" aria-hidden="true" />
            <span className="truncate">
              {profile.preferredLocations.join(' · ')}
            </span>
          </p>
        </div>

        <p className="text-xs text-[#737373] leading-relaxed line-clamp-2">
          {profile.shortBio}
        </p>

        {/* Lifestyle Tags */}
        <div className="flex flex-wrap gap-1.5">
          {profile.lifestyleTags.slice(0, 4).map((tag) => (
            <span
              key={tag}
              className="text-[11px] font-medium px-2 py-0.5 rounded-md bg-[#F8F7F2] border border-[#E5E3DA] text-[#202020]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Dynamic Match Reason */}
        <p className="mt-auto text-[11px] font-semibold text-[#202020] px-2.5 py-1.5 rounded-xl bg-[#B9E769]/25 border border-[#242424]/25 leading-snug">
          {compatibility.matchReasons[0]}
        </p>

        {/* View Profile CTA */}
        <div className="pt-2 border-t border-[#E5E3DA]">
          <Link
            to={`/find-roommates/${profile.id}`}
            className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 text-sm font-semibold rounded-xl bg-[#B9E769] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] active:translate-x-[1px] active:translate-y-[1px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
          >
            <span>View Profile</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
