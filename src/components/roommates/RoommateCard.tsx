import {
  ArrowRight,
  Clock,
  ExternalLink,
  GraduationCap,
  Handshake,
  Lock,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type {
  MutualMatchStatus,
  RoommateCompatibilityResult,
  RoommateProfile,
} from '../../types';
import { Badge, Card } from '../ui';
import { CompatibilityBadge } from './CompatibilityBadge';

interface RoommateCardProps {
  profile: RoommateProfile;
  compatibility: RoommateCompatibilityResult;
  matchStatus: MutualMatchStatus;
  isRecent?: boolean;
  priorityImage?: boolean;
}

export function RoommateCard({
  profile,
  compatibility,
  matchStatus,
  isRecent = false,
  priorityImage = false,
}: RoommateCardProps) {
  const isMutualMatch = matchStatus === 'mutual_match';
  const hasTelegram =
    isMutualMatch &&
    profile.contact.shareTelegram &&
    Boolean(profile.contact.telegramUrl);
  const hasMessenger =
    isMutualMatch &&
    profile.contact.shareMessenger &&
    Boolean(profile.contact.messengerUrl);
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

        {/* Verified / Recent / Mutual Match Pill */}
        <div className="absolute top-3 right-3 flex flex-col items-end gap-1.5 pointer-events-none">
          {matchStatus === 'mutual_match' && (
            <Badge variant="lime" brutal>
              <Handshake className="h-3 w-3 text-[#202020]" aria-hidden="true" />
              Mutual Match
            </Badge>
          )}
          {matchStatus === 'incoming_request' && (
            <Badge variant="highlight" brutal>
              Wants to Match
            </Badge>
          )}
          {matchStatus === 'request_sent' && (
            <Badge variant="blue" brutal>
              <Clock className="h-3 w-3 text-[#202020]" aria-hidden="true" />
              Requested
            </Badge>
          )}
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

        {/* Social Links (Unlocked ONLY when 2/2 mutually agreed) */}
        <div className="pt-2 border-t border-[#E5E3DA] space-y-2">
          {isMutualMatch ? (
            <div className="flex flex-wrap gap-1.5">
              {hasTelegram && profile.contact.telegramUrl && (
                <a
                  href={profile.contact.telegramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 h-9 px-2.5 text-xs font-bold rounded-xl bg-[#A8C7FA] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 transition-all"
                >
                  <Send className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Telegram</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
              {hasMessenger && profile.contact.messengerUrl && (
                <a
                  href={profile.contact.messengerUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[110px] inline-flex items-center justify-center gap-1.5 h-9 px-2.5 text-xs font-bold rounded-xl bg-[#FFD166] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 transition-all"
                >
                  <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Messenger</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              )}
            </div>
          ) : (
            <p className="text-[11px] text-[#737373] flex items-center gap-1.5">
              <Lock className="h-3 w-3 shrink-0" aria-hidden="true" />
              <span>Social links unlock when both users agree</span>
            </p>
          )}

          <Link
            to={`/find-roommates/${profile.id}`}
            className="w-full inline-flex items-center justify-center gap-1.5 h-10 px-4 text-sm font-semibold rounded-xl bg-[#B9E769] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] active:translate-x-[1px] active:translate-y-[1px] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
          >
            <span>
              {matchStatus === 'incoming_request'
                ? 'Review Match & Unlock'
                : 'View Profile'}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </Card>
  );
}
