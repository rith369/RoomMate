import { useMemo, useState } from 'react';
import {
  Clock,
  GitCompareArrows,
  Heart,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
  Star,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { BookingRequestModal } from '../components/rooms/BookingRequestModal';
import { CompareRoomsModal } from '../components/rooms/CompareRoomsModal';
import { CompareTrayBar } from '../components/rooms/CompareTrayBar';
import { PopularLocationsSection } from '../components/rooms/PopularLocationsSection';
import { RoomCard } from '../components/rooms/RoomCard';
import {
  RoomFiltersBar,
  type RoomFilterState,
  type RoomViewMode,
} from '../components/rooms/RoomFiltersBar';
import { RoomMapView } from '../components/rooms/RoomMapView';
import { Badge, Button, Card } from '../components/ui';
import { ROOMS_DATA, scoreRoomForQuestionnaire } from '../data/rooms';
import { useAuth } from '../hooks/useAuth';
import { useRoomComparison } from '../hooks/useRoomComparison';
import type { PhnomPenhAreaGroup, RoomListing } from '../types';

const INITIAL_FILTERS: RoomFilterState = {
  searchQuery: '',
  areaGroup: 'All',
  minPrice: '',
  maxPrice: '',
  roomType: 'All',
  facilities: [],
  sortBy: 'recommended',
  savedOnly: false,
};

export function FindRoomPage() {
  const { currentUser, isRoomSaved } = useAuth();
  const navigate = useNavigate();
  const ans = currentUser.questionnaireAnswers;

  const {
    comparedRooms,
    isComparing,
    toggleCompare,
    removeFromCompare,
    clearCompare,
    isCompareModalOpen,
    setIsCompareModalOpen,
    compareNotice,
  } = useRoomComparison();

  const [filters, setFilters] = useState<RoomFilterState>(INITIAL_FILTERS);
  const [viewMode, setViewMode] = useState<RoomViewMode>('list');
  const [bookingRoom, setBookingRoom] = useState<RoomListing | null>(null);

  const scoredRoomsMap = useMemo(() => {
    const map = new Map<string, { score: number; matchReasons: string[] }>();
    for (const room of ROOMS_DATA) {
      map.set(room.id, scoreRoomForQuestionnaire(room, ans));
    }
    return map;
  }, [ans]);

  const hasActiveFilters = Boolean(
    filters.searchQuery.trim() ||
      filters.areaGroup !== 'All' ||
      filters.minPrice !== '' ||
      filters.maxPrice !== '' ||
      filters.roomType !== 'All' ||
      filters.facilities.length > 0 ||
      filters.savedOnly ||
      filters.sortBy !== 'recommended'
  );

  const filteredRooms = useMemo(() => {
    const q = filters.searchQuery.trim().toLowerCase();
    const minP = filters.minPrice !== '' ? Number(filters.minPrice) : null;
    const maxP = filters.maxPrice !== '' ? Number(filters.maxPrice) : null;

    const matching = ROOMS_DATA.filter((room) => {
      if (q) {
        const haystack = `${room.title} ${room.district} ${room.street} ${room.campusProximity} ${room.shortDescription} ${room.roomType}`.toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      if (filters.areaGroup !== 'All' && room.areaGroup !== filters.areaGroup) {
        return false;
      }
      if (minP !== null && !Number.isNaN(minP) && room.monthlyRentUsd < minP) {
        return false;
      }
      if (maxP !== null && !Number.isNaN(maxP) && room.monthlyRentUsd > maxP) {
        return false;
      }
      if (filters.roomType !== 'All' && room.roomType !== filters.roomType) {
        return false;
      }
      if (
        filters.facilities.length > 0 &&
        !filters.facilities.every((f) => room.facilities.includes(f))
      ) {
        return false;
      }
      if (filters.savedOnly && !isRoomSaved(room.id)) {
        return false;
      }
      return true;
    });

    return [...matching].sort((a, b) => {
      switch (filters.sortBy) {
        case 'price-asc':
          return a.monthlyRentUsd - b.monthlyRentUsd;
        case 'price-desc':
          return b.monthlyRentUsd - a.monthlyRentUsd;
        case 'rating-desc':
          return b.averageRating - a.averageRating;
        case 'newest':
          return b.listedDate.localeCompare(a.listedDate);
        case 'recommended':
        default: {
          const scoreA = scoredRoomsMap.get(a.id)?.score ?? 0;
          const scoreB = scoredRoomsMap.get(b.id)?.score ?? 0;
          return scoreB - scoreA || a.monthlyRentUsd - b.monthlyRentUsd;
        }
      }
    });
  }, [filters, isRoomSaved, scoredRoomsMap]);

  const featuredRooms = useMemo(
    () => ROOMS_DATA.filter((room) => room.isFeatured),
    []
  );

  const recommendedRooms = useMemo(() => {
    return [...ROOMS_DATA]
      .sort((a, b) => {
        const scoreA = scoredRoomsMap.get(a.id)?.score ?? 0;
        const scoreB = scoredRoomsMap.get(b.id)?.score ?? 0;
        return scoreB - scoreA;
      })
      .slice(0, 3);
  }, [scoredRoomsMap]);

  const recentlyAddedRooms = useMemo(() => {
    return [...ROOMS_DATA]
      .sort((a, b) => b.listedDate.localeCompare(a.listedDate))
      .slice(0, 3);
  }, []);

  const handleSelectPopularArea = (area: PhnomPenhAreaGroup | 'All') => {
    setFilters((prev) => ({ ...prev, areaGroup: area }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const firstName = currentUser.fullName.split(' ')[0] ?? currentUser.fullName;

  return (
    <div className="space-y-8 pb-24">
      {/* Welcome Heading & Quick Context Strip */}
      <section className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="lime" brutal>
              Phnom Penh Housing Discovery
            </Badge>
            <Badge variant="neutral">
              Budget Target: ${ans.budgetMinUsd}&ndash;${ans.budgetMaxUsd}/mo
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020] tracking-tight">
            Welcome, {firstName} &mdash; find your next room in Phnom Penh
          </h1>
          <p className="text-sm sm:text-base text-[#737373] max-w-2xl">
            Curated studios, private bedrooms, and shared student accommodations tailored
            to your {ans.preferredRoomType} &amp; {ans.preferredDistricts.slice(0, 2).join(', ')} preferences.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <Button
            variant={filters.savedOnly ? 'highlight' : 'outline'}
            size="sm"
            onClick={() =>
              setFilters((prev) => ({ ...prev, savedOnly: !prev.savedOnly }))
            }
          >
            <Heart
              className={`h-4 w-4 ${filters.savedOnly ? 'fill-[#202020]' : ''}`}
              aria-hidden="true"
            />
            <span>Saved ({currentUser.savedRooms.length})</span>
          </Button>

          <Button
            variant={comparedRooms.length > 0 ? 'secondary' : 'outline'}
            size="sm"
            onClick={() => setIsCompareModalOpen(true)}
          >
            <GitCompareArrows className="h-4 w-4" aria-hidden="true" />
            <span>Compare ({comparedRooms.length}/3)</span>
          </Button>

          <Button
            variant="outline"
            size="sm"
            onClick={() => navigate('/questionnaire')}
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            <span>Edit Preferences</span>
          </Button>
        </div>
      </section>

      {/* Search, Filters, Sort & View Mode Toggle */}
      <RoomFiltersBar
        filters={filters}
        onChange={setFilters}
        onReset={() => setFilters(INITIAL_FILTERS)}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        totalCount={ROOMS_DATA.length}
        filteredCount={filteredRooms.length}
        savedCount={currentUser.savedRooms.length}
        userBudgetMin={ans.budgetMinUsd}
        userBudgetMax={ans.budgetMaxUsd}
        hasActiveFilters={hasActiveFilters}
      />

      {/* Map View or List View */}
      {viewMode === 'map' ? (
        <RoomMapView
          rooms={filteredRooms}
          isComparing={isComparing}
          onToggleCompare={toggleCompare}
        />
      ) : hasActiveFilters ? (
        <div className="space-y-10">
          <section aria-labelledby="filtered-results-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                id="filtered-results-heading"
                className="text-xl font-display font-bold text-[#202020]"
              >
                {filters.savedOnly
                  ? `Your Saved Rooms (${filteredRooms.length})`
                  : `Matching Accommodations (${filteredRooms.length})`}
              </h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setFilters(INITIAL_FILTERS)}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Clear All Filters
              </Button>
            </div>

            {filteredRooms.length === 0 ? (
              <Card variant="clean" padding="lg" className="text-center space-y-3">
                <p className="text-lg font-display font-bold text-[#202020]">
                  No accommodations matched your filter combination
                </p>
                <p className="text-sm text-[#737373] max-w-md mx-auto">
                  Try widening your monthly USD price range, removing a facility
                  filter, or resetting filters to browse all {ROOMS_DATA.length}{' '}
                  Phnom Penh properties.
                </p>
                <div className="pt-1">
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => setFilters(INITIAL_FILTERS)}
                  >
                    Reset All Filters
                  </Button>
                </div>
              </Card>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredRooms.map((room, index) => {
                  const match = scoredRoomsMap.get(room.id);
                  return (
                    <RoomCard
                      key={room.id}
                      room={room}
                      matchScore={match?.score}
                      matchReason={match?.matchReasons[0]}
                      isComparing={isComparing(room.id)}
                      onToggleCompare={toggleCompare}
                      priorityImage={index === 0}
                    />
                  );
                })}
              </div>
            )}
          </section>

          <PopularLocationsSection
            selectedArea={filters.areaGroup}
            onSelectArea={handleSelectPopularArea}
          />
        </div>
      ) : (
        <div className="space-y-10">
          {/* 1. Featured Accommodation */}
          <section aria-labelledby="featured-rooms-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="featured-rooms-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Star
                    className="h-5 w-5 fill-[#FFD166] text-[#242424]"
                    aria-hidden="true"
                  />
                  <span>Featured Accommodation</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Hand-picked Phnom Penh residences with transparent utilities and fast campus access.
                </p>
              </div>
              <Badge variant="highlight" brutal>
                {featuredRooms.length} Featured
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {featuredRooms.map((room, idx) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  isComparing={isComparing(room.id)}
                  onToggleCompare={toggleCompare}
                  priorityImage={idx === 0}
                />
              ))}
            </div>
          </section>

          {/* 2. Recommended Rooms (Based on Questionnaire Answers) */}
          <section aria-labelledby="recommended-rooms-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="recommended-rooms-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Sparkles className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  <span>Recommended for You</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Ranked using your questionnaire answers (${ans.budgetMinUsd}&ndash;$
                  {ans.budgetMaxUsd}/mo &middot; {ans.preferredDistricts.join(', ')}).
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('/questionnaire')}
                className="text-xs font-bold text-[#202020] underline underline-offset-4 cursor-pointer"
              >
                Update questionnaire
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recommendedRooms.map((room) => {
                const match = scoredRoomsMap.get(room.id);
                return (
                  <RoomCard
                    key={room.id}
                    room={room}
                    matchScore={match?.score}
                    matchReason={match?.matchReasons[0]}
                    isComparing={isComparing(room.id)}
                    onToggleCompare={toggleCompare}
                  />
                );
              })}
            </div>
          </section>

          {/* 3. Popular Locations in Phnom Penh */}
          <PopularLocationsSection
            selectedArea={filters.areaGroup}
            onSelectArea={handleSelectPopularArea}
          />

          {/* 4. Recently Added Rooms */}
          <section aria-labelledby="recent-rooms-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="recent-rooms-heading"
                  className="text-xl font-display font-bold text-[#202020] flex items-center gap-2"
                >
                  <Clock className="h-5 w-5 text-[#202020]" aria-hidden="true" />
                  <span>Recently Added Rooms</span>
                </h2>
                <p className="text-sm text-[#737373]">
                  Newest student and young-professional listings added across Phnom Penh.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  setFilters((prev) => ({ ...prev, sortBy: 'newest' }))
                }
                className="text-xs font-bold text-[#202020] underline underline-offset-4 cursor-pointer"
              >
                Sort all by newest
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {recentlyAddedRooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  isComparing={isComparing(room.id)}
                  onToggleCompare={toggleCompare}
                />
              ))}
            </div>
          </section>

          {/* 5. Complete Phnom Penh Catalog */}
          <section aria-labelledby="all-rooms-heading" className="space-y-4">
            <div className="flex flex-wrap items-end justify-between gap-2">
              <div>
                <h2
                  id="all-rooms-heading"
                  className="text-xl font-display font-bold text-[#202020]"
                >
                  All Accommodations in Phnom Penh ({ROOMS_DATA.length})
                </h2>
                <p className="text-sm text-[#737373]">
                  Tap &ldquo;Compare&rdquo; on up to 3 properties to generate a side-by-side comparison table.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {filteredRooms.map((room) => {
                const match = scoredRoomsMap.get(room.id);
                return (
                  <RoomCard
                    key={room.id}
                    room={room}
                    matchScore={match?.score}
                    isComparing={isComparing(room.id)}
                    onToggleCompare={toggleCompare}
                  />
                );
              })}
            </div>
          </section>
        </div>
      )}

      {/* Floating Compare Tray */}
      <CompareTrayBar
        rooms={comparedRooms}
        notice={compareNotice}
        onRemove={removeFromCompare}
        onClearAll={clearCompare}
        onOpenCompare={() => setIsCompareModalOpen(true)}
      />

      {/* Side-by-Side Comparison Table Modal */}
      <CompareRoomsModal
        isOpen={isCompareModalOpen}
        rooms={comparedRooms}
        onClose={() => setIsCompareModalOpen(false)}
        onRemoveRoom={removeFromCompare}
        onClearAll={clearCompare}
        onBookRoom={(room) => setBookingRoom(room)}
      />

      {/* Simulated Booking Request Modal */}
      <BookingRequestModal
        room={bookingRoom}
        onClose={() => setBookingRoom(null)}
      />
    </div>
  );
}
