import { useMemo, useState } from 'react';
import {
  Clock,
  Handshake,
  Lock,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { MyRoommatePreferencesSection } from '../components/roommates/MyRoommatePreferencesSection';
import { RoommateCard } from '../components/roommates/RoommateCard';
import {
  INITIAL_ROOMMATE_FILTERS,
  RoommateFiltersPanel,
  type RoommateFilterCriteria,
} from '../components/roommates/RoommateFiltersPanel';
import { TopMatchSpotlight } from '../components/roommates/TopMatchSpotlight';
import { Badge, Button, Card } from '../components/ui';
import { ROOMMATES_DATA } from '../data/roommates';
import { useAuth } from '../hooks/useAuth';
import { useRoommateMatches } from '../hooks/useRoommateMatches';
import type { RoommateCompatibilityResult, RoommateProfile } from '../types';
import { calculateRoommateCompatibility } from '../utils/roommateCompatibility';

type RoommateSortMode = 'compatibility' | 'budget-asc' | 'newest';

interface ScoredRoommate {
  profile: RoommateProfile;
  compatibility: RoommateCompatibilityResult;
}

export function FindRoommates() {
  const { currentUser } = useAuth();
  const userPrefs = currentUser.questionnaireAnswers;
  const {
    getMatchStatus,
    agreeToMatch,
    simulateCandidateAgree,
    withdrawMatch,
    mutualMatchCount,
    incomingRequestCount,
  } = useRoommateMatches(currentUser.id);

  const [showFilters, setShowFilters] = useState(false);
  const [draftFilters, setDraftFilters] = useState<RoommateFilterCriteria>(
    INITIAL_ROOMMATE_FILTERS
  );
  const [appliedFilters, setAppliedFilters] = useState<RoommateFilterCriteria>(
    INITIAL_ROOMMATE_FILTERS
  );
  const [sortBy, setSortBy] = useState<RoommateSortMode>('compatibility');

  // Dynamically calculate compatibility for all 14 profiles whenever user preferences change
  const scoredProfiles = useMemo<ScoredRoommate[]>(() => {
    return ROOMMATES_DATA.map((profile) => ({
      profile,
      compatibility: calculateRoommateCompatibility(userPrefs, profile),
    }));
  }, [userPrefs]);

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters.location !== 'All') count += 1;
    if (appliedFilters.minBudget || appliedFilters.maxBudget) count += 1;
    if (appliedFilters.university !== 'All') count += 1;
    if (appliedFilters.gender !== 'All') count += 1;
    if (appliedFilters.smoking !== 'All') count += 1;
    if (appliedFilters.cleanliness !== 'All') count += 1;
    if (appliedFilters.sleepSchedule !== 'All') count += 1;
    if (appliedFilters.petPreference !== 'All') count += 1;
    return count;
  }, [appliedFilters]);

  const hasActiveFiltersOrSort =
    activeFilterCount > 0 || sortBy !== 'compatibility';

  const filteredProfiles = useMemo(() => {
    const minB =
      appliedFilters.minBudget !== '' ? Number(appliedFilters.minBudget) : null;
    const maxB =
      appliedFilters.maxBudget !== '' ? Number(appliedFilters.maxBudget) : null;

    const list = scoredProfiles.filter(({ profile }) => {
      if (
        appliedFilters.location !== 'All' &&
        !profile.preferredLocations.includes(appliedFilters.location)
      ) {
        return false;
      }

      // Check overlapping budget ranges when min/max filter is provided
      if (minB !== null && !Number.isNaN(minB) && profile.budgetMaxUsd < minB) {
        return false;
      }
      if (maxB !== null && !Number.isNaN(maxB) && profile.budgetMinUsd > maxB) {
        return false;
      }

      if (
        appliedFilters.university !== 'All' &&
        profile.universityGroup !== appliedFilters.university
      ) {
        return false;
      }

      if (
        appliedFilters.gender !== 'All' &&
        profile.gender !== appliedFilters.gender
      ) {
        return false;
      }

      if (
        appliedFilters.smoking !== 'All' &&
        profile.smoking !== appliedFilters.smoking
      ) {
        return false;
      }

      if (
        appliedFilters.cleanliness !== 'All' &&
        profile.cleanliness !== appliedFilters.cleanliness
      ) {
        return false;
      }

      if (
        appliedFilters.sleepSchedule !== 'All' &&
        profile.sleepSchedule !== appliedFilters.sleepSchedule
      ) {
        return false;
      }

      if (
        appliedFilters.petPreference !== 'All' &&
        profile.petPreference !== appliedFilters.petPreference
      ) {
        return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'budget-asc':
          return a.profile.budgetMinUsd - b.profile.budgetMinUsd;
        case 'newest':
          return b.profile.joinedDate.localeCompare(a.profile.joinedDate);
        case 'compatibility':
        default:
          return b.compatibility.score - a.compatibility.score;
      }
    });
  }, [scoredProfiles, appliedFilters, sortBy]);

  // Curated Sections
  const recommendedRoommates = useMemo(() => {
    const preferredGender = userPrefs.preferredRoommateGender;
    return [...scoredProfiles]
      .filter(({ profile }) => {
        if (preferredGender === 'Female only') return profile.gender === 'Female';
        if (preferredGender === 'Male only') return profile.gender === 'Male';
        return true;
      })
      .sort((a, b) => b.compatibility.score - a.compatibility.score)
      .slice(0, 3);
  }, [scoredProfiles, userPrefs.preferredRoommateGender]);

  const highestCompatibility = useMemo(() => {
    return [...scoredProfiles]
      .sort((a, b) => b.compatibility.score - a.compatibility.score)
      .slice(0, 3);
  }, [scoredProfiles]);

  const spotlightMatches = useMemo(() => {
    const preferredGender = userPrefs.preferredRoommateGender;
    const pool = [...scoredProfiles]
      .filter(({ profile }) => {
        if (preferredGender === 'Female only') return profile.gender === 'Female';
        if (preferredGender === 'Male only') return profile.gender === 'Male';
        return true;
      })
      .sort((a, b) => b.compatibility.score - a.compatibility.score);

    return (pool.length > 0 ? pool : highestCompatibility).slice(0, 4);
  }, [scoredProfiles, userPrefs.preferredRoommateGender, highestCompatibility]);

  const recentlyJoined = useMemo(() => {
    return [...scoredProfiles]
      .sort((a, b) => b.profile.joinedDate.localeCompare(a.profile.joinedDate))
      .slice(0, 3);
  }, [scoredProfiles]);

  const recentIdSet = useMemo(
    () => new Set(recentlyJoined.map((item) => item.profile.id)),
    [recentlyJoined]
  );

  const handleApplyFilters = () => {
    setAppliedFilters(draftFilters);
    setShowFilters(false);
  };

  const handleClearFilters = () => {
    setDraftFilters(INITIAL_ROOMMATE_FILTERS);
    setAppliedFilters(INITIAL_ROOMMATE_FILTERS);
    setSortBy('compatibility');
  };

  return (
    <div className="space-y-8 pb-12">
      {/* 1. Hero Header */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lime" brutal>
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              Weighted Lifestyle Matching
            </Badge>
            <Badge variant="highlight" brutal>
              {ROOMMATES_DATA.length} Active Profiles
            </Badge>
          </div>
          <h1 className="text-3xl sm:text-4xl font-display font-bold text-[#202020] tracking-tight">
            Find Your Roommate
          </h1>
          <p className="text-sm sm:text-base text-[#737373] max-w-2xl">
            Find someone who matches your lifestyle.
          </p>
        </div>

        <div className="text-xs text-[#737373] bg-[#FFFFFF] px-3.5 py-2 rounded-xl border border-[#E5E3DA] shrink-0">
          Matching for <strong className="text-[#202020]">{currentUser.fullName}</strong>{' '}
          &middot; {userPrefs.preferredRoommateGender}
        </div>
      </section>

      {/* 2. Top Match Orbital Spotlight */}
      <TopMatchSpotlight
        currentUser={currentUser}
        topMatches={spotlightMatches}
        getMatchStatus={getMatchStatus}
        onAgreeToMatch={agreeToMatch}
        onSimulateCandidateAgree={simulateCandidateAgree}
        onWithdrawMatch={withdrawMatch}
      />

      {/* 3. My Roommate Preferences (Editable + LocalStorage Sync) */}
      <MyRoommatePreferencesSection />

      {/* 3. Sort, Filter & Mutual-Match Safety Toolbar */}
      <Card variant="featured" padding="md" className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="neutral" brutal>
                <Lock className="h-3 w-3" aria-hidden="true" />
                Mutual-Match Privacy Gate
              </Badge>
              {mutualMatchCount > 0 && (
                <Badge variant="lime" brutal>
                  <Handshake className="h-3 w-3" aria-hidden="true" />
                  {mutualMatchCount} Mutual Match
                  {mutualMatchCount > 1 ? 'es' : ''}
                </Badge>
              )}
              {incomingRequestCount > 0 && (
                <Badge variant="highlight" brutal>
                  {incomingRequestCount} Wants to Match
                </Badge>
              )}
            </div>
            <p className="text-xs sm:text-sm text-[#737373]">
              Social media links stay hidden until <strong className="text-[#202020]">both users agree</strong> to match.
            </p>
          </div>

          <div className="flex flex-wrap items-end gap-3">
            <div className="sm:w-52 space-y-1">
              <label
                htmlFor="roommate-sort-select"
                className="block text-xs font-bold text-[#202020]"
              >
                Sort Profiles
              </label>
              <select
                id="roommate-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as RoommateSortMode)}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                <option value="compatibility">Highest Compatibility</option>
                <option value="budget-asc">Budget: Low to High</option>
                <option value="newest">Recently Joined</option>
              </select>
            </div>

            <div className="flex items-center gap-2">
              <Button
                type="button"
                variant={showFilters || activeFilterCount > 0 ? 'highlight' : 'brutal-outline'}
                size="md"
                aria-expanded={showFilters}
                onClick={() => {
                  setDraftFilters(appliedFilters);
                  setShowFilters((prev) => !prev);
                }}
              >
                <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
                <span>Filter</span>
                {activeFilterCount > 0 && (
                  <Badge variant="lime" brutal>
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>

              {hasActiveFiltersOrSort && (
                <Button
                  type="button"
                  variant="outline"
                  size="md"
                  onClick={handleClearFilters}
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  <span>Clear</span>
                </Button>
              )}
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#737373] pt-2 border-t border-[#E5E3DA]">
          <span>
            Showing <strong className="text-[#202020]">{filteredProfiles.length}</strong> of{' '}
            {ROOMMATES_DATA.length} roommate profiles
          </span>
          <span>
            Weights: Budget 25% &middot; Location 20% &middot; Cleanliness 15% &middot; Sleep 15% &middot; Smoking 10% &middot; Social 10% &middot; Pets 5%
          </span>
        </div>
      </Card>

      {/* Collapsible Filters Panel */}
      {showFilters && (
        <RoommateFiltersPanel
          draftFilters={draftFilters}
          onDraftChange={setDraftFilters}
          onApply={handleApplyFilters}
          onClear={handleClearFilters}
          onClose={() => setShowFilters(false)}
          userBudgetMin={userPrefs.budgetMinUsd}
          userBudgetMax={userPrefs.budgetMaxUsd}
        />
      )}

      {/* Results View vs Discovery Sections */}
      {hasActiveFiltersOrSort ? (
        <section aria-labelledby="filtered-roommates-heading" className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              id="filtered-roommates-heading"
              className="text-xl font-display font-bold text-[#202020]"
            >
              Matching Roommates ({filteredProfiles.length})
            </h2>
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={handleClearFilters}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Clear Filters
            </Button>
          </div>

          {filteredProfiles.length === 0 ? (
            <Card variant="clean" padding="lg" className="text-center space-y-3">
              <p className="text-lg font-display font-bold text-[#202020]">
                No roommate profiles matched your filters
              </p>
              <p className="text-sm text-[#737373] max-w-md mx-auto">
                Try clearing a lifestyle filter or widening your USD budget range to view
                all {ROOMMATES_DATA.length} candidates.
              </p>
              <div className="pt-1">
                <Button
                  type="button"
                  variant="primary"
                  size="md"
                  onClick={handleClearFilters}
                >
                  Clear Filters
                </Button>
              </div>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProfiles.map(({ profile, compatibility }, idx) => (
                <RoommateCard
                  key={profile.id}
                  profile={profile}
                  compatibility={compatibility}
                  matchStatus={getMatchStatus(profile.id)}
                  isRecent={recentIdSet.has(profile.id)}
                  priorityImage={idx === 0}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        <div className="space-y-10">
          {/* Section A: Recommended Roommates */}
          <section aria-labelledby="recommended-rm-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="recommended-rm-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Sparkles className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  <span>Recommended Roommates</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Matched to your {userPrefs.preferredRoommateGender} preference, $
                  {userPrefs.budgetMinUsd}&ndash;${userPrefs.budgetMaxUsd}/mo budget, and lifestyle habits.
                </p>
              </div>
              <Badge variant="lime" brutal>
                Top {recommendedRoommates.length} Picks
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendedRoommates.map(({ profile, compatibility }, idx) => (
                <RoommateCard
                  key={profile.id}
                  profile={profile}
                  compatibility={compatibility}
                  matchStatus={getMatchStatus(profile.id)}
                  isRecent={recentIdSet.has(profile.id)}
                  priorityImage={idx === 0}
                />
              ))}
            </div>
          </section>

          {/* Section B: Highest Compatibility */}
          <section aria-labelledby="highest-compat-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="highest-compat-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Trophy className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  <span>Highest Compatibility</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Highest overall lifestyle &amp; budget scores across all candidates regardless of gender filter.
                </p>
              </div>
              <Badge variant="blue" brutal>
                Top Scores
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {highestCompatibility.map(({ profile, compatibility }) => (
                <RoommateCard
                  key={profile.id}
                  profile={profile}
                  compatibility={compatibility}
                  matchStatus={getMatchStatus(profile.id)}
                  isRecent={recentIdSet.has(profile.id)}
                />
              ))}
            </div>
          </section>

          {/* Section C: Recently Joined */}
          <section aria-labelledby="recently-joined-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="recently-joined-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Clock className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  <span>Recently Joined</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Students and young professionals who joined Roomly this week.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentlyJoined.map(({ profile, compatibility }) => (
                <RoommateCard
                  key={profile.id}
                  profile={profile}
                  compatibility={compatibility}
                  matchStatus={getMatchStatus(profile.id)}
                  isRecent
                />
              ))}
            </div>
          </section>

          {/* Section D: All Roommate Profiles */}
          <section aria-labelledby="all-roommates-heading" className="space-y-4">
            <div>
              <h2
                id="all-roommates-heading"
                className="text-xl font-display font-bold text-[#202020]"
              >
                All Roommate Profiles ({ROOMMATES_DATA.length})
              </h2>
              <p className="text-sm text-[#737373]">
                Browse every active roommate profile in Phnom Penh, sorted by your dynamic compatibility score.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredProfiles.map(({ profile, compatibility }) => (
                <RoommateCard
                  key={profile.id}
                  profile={profile}
                  compatibility={compatibility}
                  matchStatus={getMatchStatus(profile.id)}
                  isRecent={recentIdSet.has(profile.id)}
                />
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}
