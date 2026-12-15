import { useEffect, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Handshake,
  Home,
  Info,
  Lock,
  MessageCircle,
  Send,
  Sparkles,
  Users,
  Wallet,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type {
  DemoUserAccount,
  MutualMatchStatus,
  RoommateCompatibilityResult,
  RoommateProfile,
} from '../../types';
import { Avatar, Badge, Button, Card } from '../ui';

export interface TopMatchCandidate {
  profile: RoommateProfile;
  compatibility: RoommateCompatibilityResult;
}

interface TopMatchSpotlightProps {
  currentUser: DemoUserAccount;
  topMatches: TopMatchCandidate[];
  getMatchStatus: (roommateId: string) => MutualMatchStatus;
  onAgreeToMatch: (roommateId: string) => void;
  onSimulateCandidateAgree: (roommateId: string) => void;
  onWithdrawMatch: (roommateId: string) => void;
}

interface HighlightMetricRow {
  id: string;
  label: string;
  detail: string;
  statusText: string;
  passed: boolean;
  iconBgClass: string;
  Icon: typeof Wallet;
}

function getTierBadgeVariant(score: number): 'lime' | 'blue' | 'highlight' {
  if (score >= 90) return 'lime';
  if (score >= 75) return 'blue';
  return 'highlight';
}

function buildHighlightRows(
  currentUser: DemoUserAccount,
  profile: RoommateProfile,
  compatibility: RoommateCompatibilityResult
): HighlightMetricRow[] {
  const userPrefs = currentUser.questionnaireAnswers;
  const firstName = profile.fullName.split(' ')[0];

  const getDim = (key: string) =>
    compatibility.dimensions.find((d) => d.key === key);

  // 1. Budget Range (Budget dimension: 25%)
  const budgetDim = getDim('budget');
  const budgetPercent = budgetDim?.scorePercent ?? 0;
  const budgetStatus =
    budgetPercent >= 90
      ? 'Perfect Match'
      : budgetPercent >= 75
        ? 'Great Match'
        : budgetPercent >= 55
          ? 'Compatible'
          : 'Partial Overlap';

  // 2. Lifestyle (Cleanliness 15% + Smoking 10% + Social 10% + Pets 5% = 40 pts)
  const lifestyleDims = ['cleanliness', 'smoking', 'social', 'pets']
    .map(getDim)
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const lifestyleEarned = lifestyleDims.reduce(
    (sum, d) => sum + d.earnedPoints,
    0
  );
  const lifestyleMax = lifestyleDims.reduce(
    (sum, d) => sum + d.weightPercent,
    0
  );
  const lifestylePercent =
    lifestyleMax > 0 ? Math.round((lifestyleEarned / lifestyleMax) * 100) : 0;
  const lifestyleStatus =
    lifestylePercent >= 85
      ? 'Great Sync'
      : lifestylePercent >= 70
        ? 'Good Sync'
        : lifestylePercent >= 55
          ? 'Compatible'
          : 'Mixed Habits';

  // 3. Schedule & Location (Sleep 15% + Location 20% = 35 pts)
  const scheduleDims = ['sleep', 'location']
    .map(getDim)
    .filter((d): d is NonNullable<typeof d> => Boolean(d));
  const scheduleEarned = scheduleDims.reduce(
    (sum, d) => sum + d.earnedPoints,
    0
  );
  const scheduleMax = scheduleDims.reduce((sum, d) => sum + d.weightPercent, 0);
  const schedulePercent =
    scheduleMax > 0 ? Math.round((scheduleEarned / scheduleMax) * 100) : 0;
  const scheduleStatus =
    schedulePercent >= 85
      ? 'Exact Sync'
      : schedulePercent >= 65
        ? 'Compatible'
        : schedulePercent >= 50
          ? 'Flexible Fit'
          : 'Needs Chat';

  return [
    {
      id: 'budget',
      label: 'Budget Range',
      detail: `You: $${userPrefs.budgetMinUsd}-$${userPrefs.budgetMaxUsd} · ${firstName}: $${profile.budgetMinUsd}-$${profile.budgetMaxUsd}/mo`,
      statusText: budgetStatus,
      passed: budgetPercent >= 55,
      iconBgClass: 'bg-[#FFD166]',
      Icon: Wallet,
    },
    {
      id: 'lifestyle',
      label: 'Lifestyle',
      detail: `${profile.cleanliness} · ${profile.smoking} · ${profile.socialHabit}`,
      statusText: lifestyleStatus,
      passed: lifestylePercent >= 55,
      iconBgClass: 'bg-[#A8C7FA]',
      Icon: Sparkles,
    },
    {
      id: 'schedule',
      label: 'Schedule',
      detail: `${profile.sleepSchedule.split(' (')[0]} · Move-in ${profile.moveInDate} · ${profile.preferredLocations[0]}`,
      statusText: scheduleStatus,
      passed: schedulePercent >= 50,
      iconBgClass: 'bg-[#B9E769]',
      Icon: Calendar,
    },
  ];
}

export function TopMatchSpotlight({
  currentUser,
  topMatches,
  getMatchStatus,
  onAgreeToMatch,
  onSimulateCandidateAgree,
  onWithdrawMatch,
}: TopMatchSpotlightProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (activeIndex >= topMatches.length) {
      setActiveIndex(0);
    }
  }, [activeIndex, topMatches.length]);

  const activeCandidate = topMatches[activeIndex] ?? topMatches[0];
  if (!activeCandidate) return null;

  const { profile, compatibility } = activeCandidate;
  const firstName = profile.fullName.split(' ')[0];
  const matchStatus = getMatchStatus(profile.id);
  const isMutualMatch = matchStatus === 'mutual_match';
  const hasTelegram =
    isMutualMatch &&
    profile.contact.shareTelegram &&
    Boolean(profile.contact.telegramUrl);
  const hasMessenger =
    isMutualMatch &&
    profile.contact.shareMessenger &&
    Boolean(profile.contact.messengerUrl);

  const highlightRows = buildHighlightRows(
    currentUser,
    profile,
    compatibility
  );

  // Decorative orbital arc calculation (radius = 84)
  const arcRadius = 84;
  const arcCircumference = 2 * Math.PI * arcRadius;
  const arcDashOffset =
    arcCircumference * (1 - Math.min(100, Math.max(0, compatibility.score)) / 100);

  const goPrev = () => {
    setActiveIndex((prev) =>
      prev <= 0 ? topMatches.length - 1 : prev - 1
    );
  };

  const goNext = () => {
    setActiveIndex((prev) =>
      prev >= topMatches.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <Card
      variant="featured"
      padding="lg"
      className="relative overflow-hidden bg-[#FFFFFF]"
    >
      {/* Top Header & Candidate Switcher */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-5 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lime" brutal>
              <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
              Top Match Spotlight
            </Badge>
            <Badge variant="highlight" brutal>
              #{activeIndex + 1} Match for {currentUser.fullName.split(' ')[0]}
            </Badge>
          </div>
          <h2 className="text-xl sm:text-2xl font-display font-bold text-[#202020]">
            Your Highest Lifestyle Sync Right Now
          </h2>
        </div>

        {/* Flexible Switcher Between Top Candidates */}
        {topMatches.length > 1 && (
          <div
            className="flex flex-wrap items-center gap-2"
            aria-label="Switch spotlight match"
          >
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous top match"
              className="h-9 w-9 rounded-xl bg-[#F8F7F2] border-2 border-[#242424] flex items-center justify-center hover:bg-[#FFD166] transition-colors cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            </button>

            <div className="flex flex-wrap items-center gap-1.5">
              {topMatches.map((item, idx) => {
                const selected = idx === activeIndex;
                return (
                  <button
                    key={item.profile.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => setActiveIndex(idx)}
                    className={`inline-flex items-center gap-1.5 pl-1.5 pr-2.5 py-1 rounded-full text-xs font-bold border-2 transition-all cursor-pointer ${
                      selected
                        ? 'bg-[#B9E769] text-[#202020] border-[#242424] shadow-[2px_2px_0px_#242424]'
                        : 'bg-[#F8F7F2] text-[#737373] border-[#E5E3DA] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    <img
                      src={item.profile.avatarUrl}
                      alt=""
                      className="h-5 w-5 rounded-full object-cover object-top border border-[#242424]"
                    />
                    <span>{item.profile.fullName.split(' ')[0]}</span>
                    <span className="text-[11px] opacity-80">
                      {item.compatibility.score}%
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={goNext}
              aria-label="Next top match"
              className="h-9 w-9 rounded-xl bg-[#F8F7F2] border-2 border-[#242424] flex items-center justify-center hover:bg-[#FFD166] transition-colors cursor-pointer"
            >
              <ChevronRight className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {/* Main Split: Orbit Compatibility Stage + 3 Highlight Rows & CTA */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-8 items-center pt-6">
        {/* Left: Concentric Dashed Orbit & Dual Avatars */}
        <div className="lg:col-span-5 flex flex-col items-center">
          <div className="relative w-full max-w-[330px] h-[270px] sm:h-[296px] flex items-center justify-center">
            {/* Outer Concentric Dashed Circle */}
            <div
              aria-hidden="true"
              className="absolute h-[240px] w-[240px] sm:h-[268px] sm:w-[268px] rounded-full border-2 border-dashed border-[#242424]/20"
            />
            {/* Inner Concentric Dashed Circle */}
            <div
              aria-hidden="true"
              className="absolute h-[182px] w-[182px] sm:h-[202px] sm:w-[202px] rounded-full border-2 border-dashed border-[#242424]/30"
            />

            {/* Progress Arc Accent */}
            <svg
              aria-hidden="true"
              viewBox="0 0 200 200"
              className="absolute h-[190px] w-[190px] sm:h-[212px] sm:w-[212px] -rotate-90 pointer-events-none"
            >
              <circle
                cx="100"
                cy="100"
                r={arcRadius}
                fill="none"
                stroke="#B9E769"
                strokeWidth="5"
                strokeLinecap="round"
                strokeDasharray={arcCircumference}
                strokeDashoffset={arcDashOffset}
              />
            </svg>

            {/* Center Score Display */}
            <div className="relative z-10 text-center space-y-1.5 px-6">
              <p className="text-4xl sm:text-5xl font-display font-bold text-[#202020] leading-none">
                {compatibility.score}%
              </p>
              <p className="text-xs font-semibold text-[#737373]">
                Compatibility Score
              </p>
              <div className="pt-0.5">
                <Badge variant={getTierBadgeVariant(compatibility.score)} brutal>
                  {compatibility.label}
                </Badge>
              </div>
            </div>

            {/* Left Orbit Avatar: Current User */}
            <div className="absolute left-0 sm:-left-1 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1.5">
              <div className="p-0.5 rounded-full bg-[#FFFFFF] border-2 border-[#242424] shadow-[3px_3px_0px_#242424]">
                <Avatar
                  src={currentUser.avatarUrl}
                  alt={currentUser.fullName}
                  fullName={currentUser.fullName}
                  size="lg"
                  brutal={false}
                />
              </div>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-5 w-5 rounded-md bg-[#FFD166] border border-[#242424] flex items-center justify-center">
                  <BookOpen className="h-2.5 w-2.5 text-[#202020]" />
                </span>
                <span className="h-5 w-5 rounded-md bg-[#A8C7FA] border border-[#242424] flex items-center justify-center">
                  <Sparkles className="h-2.5 w-2.5 text-[#202020]" />
                </span>
                <span className="h-5 w-5 rounded-md bg-[#B9E769] border border-[#242424] flex items-center justify-center">
                  <Users className="h-2.5 w-2.5 text-[#202020]" />
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#FFFFFF] border border-[#242424] text-[10px] font-bold text-[#202020]">
                You
              </span>
            </div>

            {/* Right Orbit Avatar: Top Matched Roommate */}
            <Link
              to={`/find-roommates/${profile.id}`}
              className="group absolute right-0 sm:-right-1 top-1/2 -translate-y-1/2 z-20 flex flex-col items-center gap-1.5 focus-visible:outline-2 focus-visible:outline-[#242424] rounded-2xl"
            >
              <div className="h-14 w-14 sm:h-16 sm:w-16 rounded-full bg-[#FFFFFF] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] overflow-hidden transition-transform group-hover:-translate-y-0.5">
                <img
                  src={profile.avatarUrl}
                  alt={`${profile.fullName}, ${profile.age}`}
                  fetchPriority="high"
                  className="h-full w-full object-cover object-top"
                />
              </div>
              <div className="flex items-center gap-1" aria-hidden="true">
                <span className="h-5 w-5 rounded-md bg-[#B9E769] border border-[#242424] flex items-center justify-center">
                  <Wallet className="h-2.5 w-2.5 text-[#202020]" />
                </span>
                <span className="h-5 w-5 rounded-md bg-[#FFD166] border border-[#242424] flex items-center justify-center">
                  <Clock className="h-2.5 w-2.5 text-[#202020]" />
                </span>
                <span className="h-5 w-5 rounded-md bg-[#A8C7FA] border border-[#242424] flex items-center justify-center">
                  <Home className="h-2.5 w-2.5 text-[#202020]" />
                </span>
              </div>
              <span className="px-2 py-0.5 rounded-full bg-[#B9E769] border border-[#242424] text-[10px] font-bold text-[#202020]">
                {firstName}, {profile.age}
              </span>
            </Link>
          </div>

          {/* Candidate Bio Summary Under Orbit */}
          <div className="text-center space-y-1 mt-1">
            <p className="text-sm font-display font-bold text-[#202020]">
              {profile.fullName} &middot; {profile.universityOrOccupation}
            </p>
            <p className="text-xs text-[#737373]">
              Prefers {profile.preferredLocations.join(', ')} &middot;{' '}
              <Link
                to={`/find-roommates/${profile.id}`}
                className="font-bold text-[#202020] underline underline-offset-4 hover:text-[#737373]"
              >
                View Full Breakdown
              </Link>
            </p>
          </div>
        </div>

        {/* Right: 3 Sync Rows + Full-Width Action Bar */}
        <div className="lg:col-span-7 space-y-3">
          {highlightRows.map((row) => {
            const RowIcon = row.Icon;
            return (
              <div
                key={row.id}
                className="flex items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F8F7F2] border-2 border-[#242424]/15 hover:border-[#242424]/40 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`h-10 w-10 rounded-xl border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center shrink-0 ${row.iconBgClass}`}
                  >
                    <RowIcon
                      className="h-4 w-4 text-[#202020]"
                      aria-hidden="true"
                    />
                  </span>
                  <div className="min-w-0">
                    <p className="text-sm font-display font-bold text-[#202020]">
                      {row.label}
                    </p>
                    <p className="text-xs text-[#737373] truncate">
                      {row.detail}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs sm:text-sm font-bold text-[#202020]">
                    {row.statusText}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-7 w-7 rounded-full border-2 border-[#242424] flex items-center justify-center ${
                      row.passed ? 'bg-[#B9E769]' : 'bg-[#FFD166]'
                    }`}
                  >
                    {row.passed ? (
                      <Check className="h-3.5 w-3.5 text-[#202020]" />
                    ) : (
                      <Info className="h-3.5 w-3.5 text-[#202020]" />
                    )}
                  </span>
                </div>
              </div>
            );
          })}

          {/* Bottom Full-Width Action Area with Mutual-Match Safety Gate */}
          <div
            role="status"
            aria-live="polite"
            className="pt-2 space-y-2.5"
          >
            {isMutualMatch && (
              <>
                <div className="flex flex-col sm:flex-row gap-2.5">
                  {hasTelegram && profile.contact.telegramUrl && (
                    <a
                      href={profile.contact.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-12 px-5 py-3 rounded-xl bg-[#B9E769] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] transition-all inline-flex items-center justify-center gap-2 text-sm font-display font-bold text-[#202020]"
                    >
                      <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>
                        Start Conversation on Telegram (
                        {profile.contact.telegramHandle ?? firstName})
                      </span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                  {hasMessenger && profile.contact.messengerUrl && (
                    <a
                      href={profile.contact.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 min-h-12 px-5 py-3 rounded-xl bg-[#A8C7FA] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] transition-all inline-flex items-center justify-center gap-2 text-sm font-display font-bold text-[#202020]"
                    >
                      <MessageCircle
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <span>Start Conversation on Messenger</span>
                      <ExternalLink
                        className="h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373] px-1">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[#202020]">
                    <Handshake className="h-3.5 w-3.5" aria-hidden="true" />
                    Mutual match (2/2 agreed) — social media links unlocked
                  </span>
                  <button
                    type="button"
                    onClick={() => onWithdrawMatch(profile.id)}
                    className="font-semibold underline underline-offset-4 hover:text-[#202020] cursor-pointer"
                  >
                    Withdraw Match
                  </button>
                </div>
              </>
            )}

            {matchStatus === 'incoming_request' && (
              <div className="space-y-1.5">
                <Button
                  type="button"
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => onAgreeToMatch(profile.id)}
                  className="min-h-12 text-sm sm:text-base"
                >
                  <Handshake className="h-4 w-4" aria-hidden="true" />
                  <span>Agree to Match &amp; Start Conversation</span>
                </Button>
                <p className="text-xs text-[#737373] text-center">
                  <strong className="text-[#202020]">{firstName}</strong> already
                  agreed to match (1/2) &mdash; confirm to unlock direct social
                  media links.
                </p>
              </div>
            )}

            {matchStatus === 'unmatched' && (
              <div className="space-y-1.5">
                <Button
                  type="button"
                  variant="highlight"
                  size="lg"
                  fullWidth
                  onClick={() => onAgreeToMatch(profile.id)}
                  className="min-h-12 text-sm sm:text-base"
                >
                  <Lock className="h-4 w-4" aria-hidden="true" />
                  <span>Agree to Match to Start Conversation</span>
                </Button>
                <p className="text-xs text-[#737373] text-center">
                  Safety first: social links stay hidden until both you and{' '}
                  {firstName} agree to match (0/2).
                </p>
              </div>
            )}

            {matchStatus === 'request_sent' && (
              <div className="p-3.5 rounded-2xl bg-[#A8C7FA]/25 border-2 border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div className="text-xs text-[#202020]">
                  <p className="font-bold flex items-center gap-1.5">
                    <Clock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>Match Request Sent (1/2 Agreed)</span>
                  </p>
                  <p className="text-[#737373] mt-0.5">
                    Waiting for {firstName} to agree before unlocking social links.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <Button
                    type="button"
                    variant="highlight"
                    size="sm"
                    onClick={() => onSimulateCandidateAgree(profile.id)}
                  >
                    <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Simulate {firstName} Agrees</span>
                  </Button>
                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onWithdrawMatch(profile.id)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}

            <div className="pt-1 flex justify-end">
              <Link
                to={`/find-roommates/${profile.id}`}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#202020] hover:underline underline-offset-4"
              >
                <span>Open {firstName}&apos;s Full Profile</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
