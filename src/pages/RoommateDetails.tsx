import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  ExternalLink,
  GraduationCap,
  Handshake,
  Home,
  Info,
  Lock,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
  UserCheck,
  Utensils,
  Wallet,
} from 'lucide-react';
import { useNavigate, useParams } from 'react-router-dom';
import { CompatibilityBadge } from '../components/roommates/CompatibilityBadge';
import { ContactRoommateModal } from '../components/roommates/ContactRoommateModal';
import { Badge, Button, Card } from '../components/ui';
import { getRoommateTraitLabel } from '../data/questionnaireOptions';
import { getRoommateById } from '../data/roommates';
import { useAuth } from '../hooks/useAuth';
import { useRoommateMatches } from '../hooks/useRoommateMatches';
import { calculateRoommateCompatibility } from '../utils/roommateCompatibility';

export function RoommateDetails() {
  const { roommateId } = useParams<{ roommateId: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const {
    getMatchStatus,
    agreeToMatch,
    simulateCandidateAgree,
    withdrawMatch,
  } = useRoommateMatches(currentUser.id);
  const [contactOpen, setContactOpen] = useState(false);
  const [copiedSidebarIntro, setCopiedSidebarIntro] = useState(false);

  const profile = roommateId ? getRoommateById(roommateId) : undefined;

  const compatibility = useMemo(() => {
    if (!profile) return null;
    return calculateRoommateCompatibility(
      currentUser.questionnaireAnswers,
      profile
    );
  }, [currentUser.questionnaireAnswers, profile]);

  if (!profile || !compatibility) {
    return (
      <div className="max-w-lg mx-auto py-12">
        <Card variant="featured" padding="lg" className="text-center space-y-4">
          <Badge variant="highlight" brutal>
            Profile Not Found
          </Badge>
          <h1 className="text-2xl font-display font-bold text-[#202020]">
            We couldn&apos;t find that roommate profile
          </h1>
          <p className="text-sm text-[#737373]">
            The profile link may be outdated. Return to Find Roommates to browse active matches.
          </p>
          <Button variant="primary" onClick={() => navigate('/find-roommates')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Find Roommates
          </Button>
        </Card>
      </div>
    );
  }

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

  const handleCopySidebarIntro = async () => {
    const intro = `Hi ${firstName}! We mutually matched on Roomly (${compatibility.score}% compatibility). I'm also looking around ${profile.preferredLocations[0]}—would love to chat about teaming up!`;
    try {
      await navigator.clipboard.writeText(intro);
      setCopiedSidebarIntro(true);
      window.setTimeout(() => setCopiedSidebarIntro(false), 2500);
    } catch {
      setCopiedSidebarIntro(false);
    }
  };

  const getFillColor = (percent: number) => {
    if (percent >= 80) return '#B9E769';
    if (percent >= 55) return '#A8C7FA';
    return '#FFD166';
  };

  return (
    <div className="space-y-6 pb-12">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => navigate('/find-roommates')}
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Find Roommates</span>
        </Button>

        <div className="flex flex-wrap items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/questionnaire')}
          >
            Edit My Preferences
          </Button>
          <Button
            variant={isMutualMatch ? 'primary' : 'highlight'}
            size="sm"
            onClick={() => setContactOpen(true)}
          >
            {isMutualMatch ? (
              <Handshake className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Lock className="h-4 w-4" aria-hidden="true" />
            )}
            <span>
              {isMutualMatch
                ? 'Social Links Unlocked'
                : matchStatus === 'incoming_request'
                  ? 'Accept Match to Unlock'
                  : matchStatus === 'request_sent'
                    ? 'Match Pending (1/2)'
                    : 'Match to Unlock Social'}
            </span>
          </Button>
        </div>
      </div>

      {/* Profile Hero Card */}
      <Card variant="featured" padding="lg">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-4">
            <div className="aspect-square max-w-[300px] mx-auto rounded-2xl overflow-hidden border-2 border-[#242424] shadow-[4px_4px_0px_#242424] bg-[#E5E3DA]">
              <img
                src={profile.avatarUrl}
                alt={profile.fullName}
                fetchPriority="high"
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <CompatibilityBadge
                score={compatibility.score}
                label={compatibility.label}
              />
              {profile.verifiedProfile && (
                <Badge variant="neutral" brutal>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  Demo Verified Student/Pro
                </Badge>
              )}
              <Badge variant="neutral">{profile.occupationStatus}</Badge>
            </div>

            <div>
              <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
                {profile.fullName}, {profile.age}
                {profile.gender ? ` · ${profile.gender}` : ''}
              </h1>
              <p className="text-sm font-semibold text-[#202020] flex flex-wrap items-center gap-3 mt-1.5">
                <span className="inline-flex items-center gap-1.5">
                  <GraduationCap className="h-4 w-4 text-[#737373]" aria-hidden="true" />
                  {profile.universityOrOccupation}
                </span>
                <span className="text-[#737373] font-normal">
                  &middot; From {profile.hometown}
                </span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-[#202020]/85 leading-relaxed">
              {profile.fullIntroduction}
            </p>

            {/* Quick Key Facts */}
            <dl className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-xs">
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373] flex items-center gap-1">
                  <Wallet className="h-3.5 w-3.5" aria-hidden="true" />
                  Monthly Budget
                </dt>
                <dd className="font-display font-bold text-sm text-[#202020] mt-0.5">
                  ${profile.budgetMinUsd}&ndash;${profile.budgetMaxUsd} USD/mo
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373] flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  Preferred Locations
                </dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {profile.preferredLocations.join(', ')}
                </dd>
              </div>
              <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <dt className="text-[#737373] flex items-center gap-1">
                  <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                  Target Move-In
                </dt>
                <dd className="font-bold text-[#202020] mt-0.5">
                  {profile.moveInDate}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </Card>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Column: Why You Match + Compatibility Breakdown + Preferences */}
        <div className="lg:col-span-8 space-y-6">
          {/* Why You Match */}
          <Card variant="tinted-lime" padding="lg" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-bold text-[#202020] flex items-center gap-2">
                <Sparkles className="h-5 w-5" aria-hidden="true" />
                <span>Why You Match ({compatibility.score}%)</span>
              </h2>
              <Badge variant="highlight" brutal>
                {compatibility.label}
              </Badge>
            </div>

            <ul className="space-y-2">
              {compatibility.matchReasons.map((reason) => (
                <li
                  key={reason}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#202020]"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 mt-0.5 text-[#202020]"
                    aria-hidden="true"
                  />
                  <span>{reason}</span>
                </li>
              ))}
            </ul>

            {compatibility.considerations.length > 0 && (
              <div className="pt-3 border-t border-[#242424]/20 space-y-1.5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#202020]">
                  Worth Discussing Together
                </p>
                <ul className="space-y-1">
                  {compatibility.considerations.map((note) => (
                    <li
                      key={note}
                      className="text-xs text-[#202020]/80 flex items-start gap-2"
                    >
                      <Info className="h-3.5 w-3.5 shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{note}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Card>

          {/* Weighted Compatibility Breakdown */}
          <Card variant="clean" padding="lg" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-lg font-display font-bold text-[#202020]">
                Compatibility Breakdown
              </h2>
              <span className="text-xs text-[#737373]">
                Calculated live against {currentUser.fullName}&apos;s preferences
              </span>
            </div>

            <div className="space-y-4">
              {compatibility.dimensions.map((dim) => (
                <div key={dim.key} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm">
                    <span className="font-bold text-[#202020]">
                      {dim.label}{' '}
                      <span className="text-[#737373] font-normal">
                        ({dim.weightPercent}% weight)
                      </span>
                    </span>
                    <span className="font-bold text-[#202020]">
                      {dim.earnedPoints}/{dim.weightPercent} pts ({dim.scorePercent}%)
                    </span>
                  </div>

                  <progress
                    value={dim.scorePercent}
                    max={100}
                    aria-label={`${dim.label}: ${dim.scorePercent}%`}
                    style={
                      {
                        '--compat-fill': getFillColor(dim.scorePercent),
                      } as React.CSSProperties
                    }
                    className="compat-progress"
                  />

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#737373]">
                    <span>
                      You: <strong className="text-[#202020]">{dim.userSummary}</strong>
                    </span>
                    <span>
                      {profile.fullName.split(' ')[0]}:{' '}
                      <strong className="text-[#202020]">{dim.candidateSummary}</strong>
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Accommodation & Lifestyle Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <Card variant="clean" padding="md" className="space-y-3">
              <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2 pb-2 border-b border-[#E5E3DA]">
                <Home className="h-4 w-4" aria-hidden="true" />
                Accommodation Preferences
              </h2>
              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Preferred Room Type</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.preferredRoomType}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Monthly Budget</dt>
                  <dd className="font-semibold text-[#202020]">
                    ${profile.budgetMinUsd}&ndash;${profile.budgetMaxUsd}/mo
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Move-In Date</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.moveInDate}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Roommate Gender</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.preferredRoommateGender}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Household Vibe</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.preferredHouseholdVibe}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Guest Policy</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.preferredGuestPolicy}
                  </dd>
                </div>
              </dl>
            </Card>

            <Card variant="clean" padding="md" className="space-y-3">
              <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2 pb-2 border-b border-[#E5E3DA]">
                <Utensils className="h-4 w-4" aria-hidden="true" />
                Lifestyle Details
              </h2>
              <dl className="space-y-2.5 text-xs">
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Cleanliness</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.cleanliness}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Sleeping Schedule</dt>
                  <dd className="font-semibold text-[#202020] text-right">
                    {profile.sleepSchedule}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Smoking</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.smoking}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Study / Work</dt>
                  <dd className="font-semibold text-[#202020] text-right">
                    {profile.studyHabit}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Social Habits</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.socialHabit}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Cooking Habits</dt>
                  <dd className="font-semibold text-[#202020] text-right">
                    {profile.cookingHabit}
                  </dd>
                </div>
                <div className="flex justify-between gap-2">
                  <dt className="text-[#737373]">Pets</dt>
                  <dd className="font-semibold text-[#202020]">
                    {profile.petPreference}
                  </dd>
                </div>
              </dl>
            </Card>
          </div>

          {/* Preferred Roommate Characteristics */}
          <Card variant="clean" padding="md" className="space-y-3">
            <h2 className="text-base font-display font-bold text-[#202020]">
              What {profile.fullName.split(' ')[0]} Looks for in a Roommate
            </h2>
            <div className="flex flex-wrap gap-2">
              {profile.preferredRoommateTraits.map((trait) => (
                <Badge key={trait} variant="blue">
                  {getRoommateTraitLabel(trait)}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Sticky Privacy-First Mutual-Match Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <Card variant="featured" padding="lg" className="space-y-4">
            <div className="space-y-1.5 pb-3 border-b border-[#E5E3DA]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-lg font-display font-bold text-[#202020]">
                  Match &amp; Social Media
                </h2>
                {matchStatus === 'mutual_match' && (
                  <Badge variant="lime" brutal>
                    <Handshake className="h-3 w-3" aria-hidden="true" />
                    2/2 Agreed
                  </Badge>
                )}
                {matchStatus === 'incoming_request' && (
                  <Badge variant="highlight" brutal>
                    1/2 Agreed
                  </Badge>
                )}
                {matchStatus === 'request_sent' && (
                  <Badge variant="blue" brutal>
                    1/2 Pending
                  </Badge>
                )}
                {matchStatus === 'unmatched' && (
                  <Badge variant="neutral" brutal>
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    Locked
                  </Badge>
                )}
              </div>
              <p className="text-xs text-[#737373]">
                For safety, social media links stay private until both you and{' '}
                <strong className="text-[#202020]">{firstName}</strong> agree to
                match.
              </p>
            </div>

            <div role="status" aria-live="polite" className="space-y-3">
              {matchStatus === 'unmatched' && (
                <>
                  <div className="p-3.5 rounded-xl bg-[#F8F7F2] border-2 border-[#242424] space-y-2 text-xs text-[#202020]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>0 of 2 Agreed &mdash; Social Links Hidden</span>
                    </div>
                    <p className="leading-relaxed text-[#737373]">
                      Send a match request to {firstName}. Their Telegram or
                      Messenger link will unlock directly once both of you agree.
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={() => agreeToMatch(profile.id)}
                  >
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    <span>Agree to Match with {firstName}</span>
                  </Button>
                </>
              )}

              {matchStatus === 'incoming_request' && (
                <>
                  <div className="p-3.5 rounded-xl bg-[#FFD166]/35 border-2 border-[#242424] space-y-2 text-xs text-[#202020]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <UserCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{firstName} Agreed to Match With You!</span>
                    </div>
                    <p className="leading-relaxed">
                      Confirm your agreement below to complete the mutual match
                      (2/2) and immediately reveal {firstName}&apos;s social
                      media links.
                    </p>
                  </div>

                  <Button
                    type="button"
                    variant="primary"
                    size="md"
                    fullWidth
                    onClick={() => agreeToMatch(profile.id)}
                  >
                    <Handshake className="h-4 w-4" aria-hidden="true" />
                    <span>Agree &amp; Unlock Social Links</span>
                  </Button>
                </>
              )}

              {matchStatus === 'request_sent' && (
                <>
                  <div className="p-3.5 rounded-xl bg-[#A8C7FA]/30 border-2 border-[#242424] space-y-2 text-xs text-[#202020]">
                    <div className="flex items-center gap-1.5 font-bold">
                      <Clock className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Waiting for {firstName} to Agree (1/2)</span>
                    </div>
                    <p className="leading-relaxed">
                      You agreed to match. For safety, {firstName}&apos;s social
                      media stays locked until they accept your match too.
                    </p>
                  </div>

                  <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-2">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#737373]">
                      Demo Simulation
                    </p>
                    <Button
                      type="button"
                      variant="highlight"
                      size="sm"
                      fullWidth
                      onClick={() => simulateCandidateAgree(profile.id)}
                    >
                      <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                      <span>Simulate {firstName} Agrees to Match</span>
                    </Button>
                  </div>

                  <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    fullWidth
                    onClick={() => withdrawMatch(profile.id)}
                  >
                    Cancel Match Request
                  </Button>
                </>
              )}

              {isMutualMatch && (
                <div className="space-y-3">
                  <div className="p-3 rounded-xl bg-[#B9E769]/30 border-2 border-[#242424] text-xs text-[#202020] space-y-1">
                    <p className="font-bold flex items-center gap-1.5">
                      <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>Mutual Match Confirmed!</span>
                    </p>
                    <p>
                      Both you and {firstName} agreed &mdash; direct social
                      media links are now unlocked below.
                    </p>
                  </div>

                  {hasTelegram && profile.contact.telegramUrl && (
                    <a
                      href={profile.contact.telegramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between gap-2 min-h-11 px-4 py-2 rounded-xl bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-bold text-[#202020] hover:-translate-y-0.5 transition-all"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <Send className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          Telegram &middot;{' '}
                          {profile.contact.telegramHandle ?? 'Open Chat'}
                        </span>
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  {hasMessenger && profile.contact.messengerUrl && (
                    <a
                      href={profile.contact.messengerUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-between gap-2 min-h-11 px-4 py-2 rounded-xl bg-[#A8C7FA] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-bold text-[#202020] hover:-translate-y-0.5 transition-all"
                    >
                      <span className="inline-flex items-center gap-2 min-w-0">
                        <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                        <span className="truncate">
                          Messenger &middot;{' '}
                          {profile.contact.messengerLabel ?? profile.fullName}
                        </span>
                      </span>
                      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </a>
                  )}

                  <div className="flex flex-wrap gap-2">
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="flex-1"
                      onClick={handleCopySidebarIntro}
                    >
                      {copiedSidebarIntro ? (
                        <>
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copied Intro</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy Intro Note</span>
                        </>
                      )}
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setContactOpen(true)}
                    >
                      Open Card
                    </Button>
                  </div>

                  <button
                    type="button"
                    onClick={() => withdrawMatch(profile.id)}
                    className="w-full text-center text-xs font-semibold text-[#737373] underline underline-offset-4 hover:text-[#202020] pt-1 cursor-pointer"
                  >
                    Withdraw Match (Re-lock Social Links)
                  </button>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-[#E5E3DA] text-[11px] text-[#737373] space-y-1">
              <p>Joined Roomly: {profile.joinedDate}</p>
              <p>
                Demo prototype: social media links only appear after mutual agreement and point to fictional demo URLs.
              </p>
            </div>
          </Card>
        </aside>
      </div>

      <ContactRoommateModal
        isOpen={contactOpen}
        onClose={() => setContactOpen(false)}
        profile={profile}
        compatibilityScore={compatibility.score}
        matchStatus={matchStatus}
        onAgreeToMatch={() => agreeToMatch(profile.id)}
        onSimulateCandidateAgree={() => simulateCandidateAgree(profile.id)}
        onWithdrawMatch={() => withdrawMatch(profile.id)}
      />
    </div>
  );
}
