import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  ExternalLink,
  GraduationCap,
  Home,
  Info,
  Lock,
  MapPin,
  MessageCircle,
  Send,
  ShieldCheck,
  Sparkles,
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
import { calculateRoommateCompatibility } from '../utils/roommateCompatibility';

export function RoommateDetails() {
  const { roommateId } = useParams<{ roommateId: string }>();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  const [contactOpen, setContactOpen] = useState(false);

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

  const hasTelegram =
    profile.contact.shareTelegram && Boolean(profile.contact.telegramUrl);
  const hasMessenger =
    profile.contact.shareMessenger && Boolean(profile.contact.messengerUrl);
  const hasAnyContact = hasTelegram || hasMessenger;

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
            variant="primary"
            size="sm"
            onClick={() => setContactOpen(true)}
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Contact {profile.fullName.split(' ')[0]}</span>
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

        {/* Right Sticky Privacy-First Contact Sidebar */}
        <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
          <Card variant="featured" padding="lg" className="space-y-4">
            <div className="space-y-1 pb-3 border-b border-[#E5E3DA]">
              <h2 className="text-lg font-display font-bold text-[#202020]">
                Contact {profile.fullName.split(' ')[0]}
              </h2>
              <p className="text-xs text-[#737373]">
                Voluntarily shared external links only &mdash; private info is never exposed without consent.
              </p>
            </div>

            {hasAnyContact ? (
              <div className="space-y-2.5">
                {hasTelegram && profile.contact.telegramUrl && (
                  <a
                    href={profile.contact.telegramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2 h-11 px-4 rounded-xl bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-bold text-[#202020] hover:-translate-y-0.5 transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Telegram (Demo)</span>
                    </span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                {hasMessenger && profile.contact.messengerUrl && (
                  <a
                    href={profile.contact.messengerUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-between gap-2 h-11 px-4 rounded-xl bg-[#A8C7FA] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-bold text-[#202020] hover:-translate-y-0.5 transition-all"
                  >
                    <span className="inline-flex items-center gap-2">
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Messenger (Demo)</span>
                    </span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                )}

                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  fullWidth
                  onClick={() => setContactOpen(true)}
                >
                  Open Contact Card &amp; Intro Note
                </Button>
              </div>
            ) : (
              <div className="p-3.5 rounded-xl bg-[#FFD166]/25 border-2 border-[#242424] space-y-2 text-xs text-[#202020]">
                <div className="flex items-center gap-1.5 font-bold">
                  <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Contact Links Kept Private</span>
                </div>
                <p className="leading-relaxed">
                  {profile.contact.contactNote ??
                    `${profile.fullName} has not shared public Telegram or Messenger links.`}
                </p>
              </div>
            )}

            <div className="pt-2 border-t border-[#E5E3DA] text-[11px] text-[#737373] space-y-1">
              <p>Joined RoomMate: {profile.joinedDate}</p>
              <p>
                Demo prototype: external Telegram &amp; Messenger URLs are fictional placeholder links.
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
      />
    </div>
  );
}
