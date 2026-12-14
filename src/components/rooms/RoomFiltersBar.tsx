import { useState } from 'react';
import {
  Heart,
  List,
  Map as MapIcon,
  RotateCcw,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { FACILITY_OPTIONS } from '../../data/questionnaireOptions';
import { POPULAR_LOCATIONS } from '../../data/rooms';
import type {
  FacilityKey,
  PhnomPenhAreaGroup,
  RoomCategory,
} from '../../types';
import { Badge, Button, Card } from '../ui';

export type RoomSortOption =
  | 'recommended'
  | 'price-asc'
  | 'price-desc'
  | 'rating-desc'
  | 'newest';

export type RoomViewMode = 'list' | 'map';

export interface RoomFilterState {
  searchQuery: string;
  areaGroup: PhnomPenhAreaGroup | 'All';
  minPrice: string;
  maxPrice: string;
  roomType: RoomCategory | 'All';
  facilities: FacilityKey[];
  sortBy: RoomSortOption;
  savedOnly: boolean;
}

interface RoomFiltersBarProps {
  filters: RoomFilterState;
  onChange: (next: RoomFilterState) => void;
  onReset: () => void;
  viewMode: RoomViewMode;
  onViewModeChange: (mode: RoomViewMode) => void;
  totalCount: number;
  filteredCount: number;
  savedCount: number;
  userBudgetMin: number;
  userBudgetMax: number;
  hasActiveFilters: boolean;
}

const ROOM_TYPE_FILTERS: Array<RoomCategory | 'All'> = [
  'All',
  'Studio',
  'Private Room',
  'Shared Room',
  'Shared Apartment',
  'Student Residence',
];

export function RoomFiltersBar({
  filters,
  onChange,
  onReset,
  viewMode,
  onViewModeChange,
  totalCount,
  filteredCount,
  savedCount,
  userBudgetMin,
  userBudgetMax,
  hasActiveFilters,
}: RoomFiltersBarProps) {
  const [showFacilities, setShowFacilities] = useState(false);

  const toggleFacility = (key: FacilityKey) => {
    const exists = filters.facilities.includes(key);
    const nextFacilities = exists
      ? filters.facilities.filter((f) => f !== key)
      : [...filters.facilities, key];
    onChange({ ...filters, facilities: nextFacilities });
  };

  return (
    <Card variant="featured" padding="md">
      <search aria-label="Search and filter Phnom Penh accommodations" className="space-y-4">
        {/* Top Row: Search + Location + Price + Room Type + Sort */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-3">
          {/* Keyword Search */}
          <div className="lg:col-span-4 space-y-1">
            <label
              htmlFor="room-search-input"
              className="block text-xs font-bold text-[#202020]"
            >
              Search Property or University
            </label>
            <div className="relative">
              <Search
                className="h-4 w-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="room-search-input"
                type="search"
                value={filters.searchQuery}
                onChange={(e) =>
                  onChange({ ...filters, searchQuery: e.target.value })
                }
                placeholder="RUPP, studio, Street 315, balcony..."
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] pl-10 pr-9 text-sm text-[#202020] placeholder:text-[#737373]/75 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => onChange({ ...filters, searchQuery: '' })}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-lg hover:bg-[#F8F7F2] cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 text-[#737373]" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* Location Search / Filter */}
          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="room-location-select"
              className="block text-xs font-bold text-[#202020]"
            >
              Location
            </label>
            <select
              id="room-location-select"
              value={filters.areaGroup}
              onChange={(e) =>
                onChange({
                  ...filters,
                  areaGroup: e.target.value as PhnomPenhAreaGroup | 'All',
                })
              }
              className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
            >
              <option value="All">All Phnom Penh</option>
              {POPULAR_LOCATIONS.map((loc) => (
                <option key={loc.areaGroup} value={loc.areaGroup}>
                  {loc.label}
                </option>
              ))}
              <option value="Tonle Bassac">Tonle Bassac</option>
            </select>
          </div>

          {/* Price Range */}
          <div className="lg:col-span-2 space-y-1">
            <span className="block text-xs font-bold text-[#202020]">
              Price ($ USD/mo)
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <input
                type="number"
                aria-label="Minimum monthly rent USD"
                placeholder="Min $"
                min={0}
                step={10}
                value={filters.minPrice}
                onChange={(e) =>
                  onChange({ ...filters, minPrice: e.target.value })
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              />
              <input
                type="number"
                aria-label="Maximum monthly rent USD"
                placeholder="Max $"
                min={0}
                step={10}
                value={filters.maxPrice}
                onChange={(e) =>
                  onChange({ ...filters, maxPrice: e.target.value })
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              />
            </div>
          </div>

          {/* Room Type */}
          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="room-type-select"
              className="block text-xs font-bold text-[#202020]"
            >
              Room Type
            </label>
            <select
              id="room-type-select"
              value={filters.roomType}
              onChange={(e) =>
                onChange({
                  ...filters,
                  roomType: e.target.value as RoomCategory | 'All',
                })
              }
              className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
            >
              {ROOM_TYPE_FILTERS.map((type) => (
                <option key={type} value={type}>
                  {type === 'All' ? 'All Room Types' : type}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Options */}
          <div className="lg:col-span-2 space-y-1">
            <label
              htmlFor="room-sort-select"
              className="block text-xs font-bold text-[#202020]"
            >
              Sort By
            </label>
            <select
              id="room-sort-select"
              value={filters.sortBy}
              onChange={(e) =>
                onChange({
                  ...filters,
                  sortBy: e.target.value as RoomSortOption,
                })
              }
              className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-medium text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating-desc">Highest Rated</option>
              <option value="newest">Recently Added</option>
            </select>
          </div>
        </div>

        {/* Secondary Controls: Facilities Toggle, My Budget Quick Pill, Saved Toggle, List/Map Switch */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#E5E3DA]">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowFacilities((prev) => !prev)}
              aria-expanded={showFacilities}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                showFacilities || filters.facilities.length > 0
                  ? 'bg-[#A8C7FA]/35 border-2 border-[#242424] text-[#202020]'
                  : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#202020] hover:border-[#242424]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Facilities</span>
              {filters.facilities.length > 0 && (
                <Badge variant="lime" brutal>
                  {filters.facilities.length}
                </Badge>
              )}
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({
                  ...filters,
                  minPrice: String(userBudgetMin),
                  maxPrice: String(userBudgetMax),
                })
              }
              className="inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold bg-[#F8F7F2] border border-[#E5E3DA] hover:border-[#242424] text-[#202020] cursor-pointer transition-colors"
            >
              Match My Budget (${userBudgetMin}&ndash;${userBudgetMax})
            </button>

            <button
              type="button"
              onClick={() =>
                onChange({ ...filters, savedOnly: !filters.savedOnly })
              }
              aria-pressed={filters.savedOnly}
              className={`inline-flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                filters.savedOnly
                  ? 'bg-[#FFD166] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                  : 'bg-[#F8F7F2] border-[#E5E3DA] hover:border-[#242424] text-[#202020]'
              }`}
            >
              <Heart
                className={`h-3.5 w-3.5 ${filters.savedOnly ? 'fill-[#202020]' : ''}`}
                aria-hidden="true"
              />
              <span>Saved ({savedCount})</span>
            </button>

            {hasActiveFilters && (
              <Button variant="ghost" size="sm" onClick={onReset}>
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Reset
              </Button>
            )}
          </div>

          <div className="flex items-center gap-3 ml-auto">
            <span className="text-xs font-medium text-[#737373]">
              Showing <strong className="text-[#202020]">{filteredCount}</strong> of{' '}
              {totalCount} rooms
            </span>

            {/* List / Map View Toggle */}
            <div
              role="group"
              aria-label="Results view mode"
              className="inline-flex p-1 rounded-xl bg-[#F8F7F2] border-[1.5px] border-[#242424]"
            >
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                aria-pressed={viewMode === 'list'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  viewMode === 'list'
                    ? 'bg-[#B9E769] text-[#202020] border border-[#242424] shadow-[1.5px_1.5px_0px_#242424]'
                    : 'text-[#737373] hover:text-[#202020]'
                }`}
              >
                <List className="h-3.5 w-3.5" aria-hidden="true" />
                <span>List View</span>
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('map')}
                aria-pressed={viewMode === 'map'}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer transition-all ${
                  viewMode === 'map'
                    ? 'bg-[#B9E769] text-[#202020] border border-[#242424] shadow-[1.5px_1.5px_0px_#242424]'
                    : 'text-[#737373] hover:text-[#202020]'
                }`}
              >
                <MapIcon className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Map View</span>
              </button>
            </div>
          </div>
        </div>

        {/* Expandable Facilities Filter Chips */}
        {showFacilities && (
          <div className="pt-3 border-t border-[#E5E3DA]">
            <p className="text-xs font-bold text-[#202020] mb-2">
              Filter by Required Facilities
            </p>
            <div className="flex flex-wrap gap-2">
              {FACILITY_OPTIONS.map((opt) => {
                const active = filters.facilities.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleFacility(opt.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#FFFFFF] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </search>
    </Card>
  );
}
