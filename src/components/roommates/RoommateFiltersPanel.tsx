import { RotateCcw, SlidersHorizontal, X } from 'lucide-react';
import {
  CLEANLINESS_OPTIONS,
  PET_PREFERENCE_OPTIONS,
  PHNOM_PENH_DISTRICT_OPTIONS,
  SLEEP_SCHEDULE_OPTIONS,
  SMOKING_OPTIONS,
} from '../../data/questionnaireOptions';
import { ROOMMATE_UNIVERSITY_FILTERS } from '../../data/roommates';
import type {
  CambodianDistrict,
  CleanlinessOption,
  PetPreferenceOption,
  RoommateUniversityGroup,
  SleepScheduleOption,
  SmokingOption,
} from '../../types';
import { Button, Card } from '../ui';

export interface RoommateFilterCriteria {
  location: CambodianDistrict | 'All';
  minBudget: string;
  maxBudget: string;
  university: RoommateUniversityGroup | 'All';
  gender: 'All' | 'Female' | 'Male' | 'Non-binary';
  smoking: SmokingOption | 'All';
  cleanliness: CleanlinessOption | 'All';
  sleepSchedule: SleepScheduleOption | 'All';
  petPreference: PetPreferenceOption | 'All';
}

export const INITIAL_ROOMMATE_FILTERS: RoommateFilterCriteria = {
  location: 'All',
  minBudget: '',
  maxBudget: '',
  university: 'All',
  gender: 'All',
  smoking: 'All',
  cleanliness: 'All',
  sleepSchedule: 'All',
  petPreference: 'All',
};

interface RoommateFiltersPanelProps {
  draftFilters: RoommateFilterCriteria;
  onDraftChange: (next: RoommateFilterCriteria) => void;
  onApply: () => void;
  onClear: () => void;
  onClose: () => void;
  userBudgetMin: number;
  userBudgetMax: number;
}

export function RoommateFiltersPanel({
  draftFilters,
  onDraftChange,
  onApply,
  onClear,
  onClose,
  userBudgetMin,
  userBudgetMax,
}: RoommateFiltersPanelProps) {
  return (
    <Card variant="featured" padding="md" className="space-y-5">
      <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E5E3DA]">
        <div className="flex items-center gap-2">
          <SlidersHorizontal className="h-4 w-4 text-[#202020]" aria-hidden="true" />
          <h2 className="text-base font-display font-bold text-[#202020]">
            Filter Roommate Profiles
          </h2>
        </div>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close filter panel"
          className="h-8 w-8 rounded-lg bg-[#F8F7F2] border border-[#E5E3DA] hover:border-[#242424] flex items-center justify-center cursor-pointer"
        >
          <X className="h-4 w-4 text-[#202020]" aria-hidden="true" />
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* 1. Location */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-location"
            className="block text-xs font-bold text-[#202020]"
          >
            Location
          </label>
          <select
            id="rm-filter-location"
            value={draftFilters.location}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                location: e.target.value as CambodianDistrict | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">All Phnom Penh Districts</option>
            {PHNOM_PENH_DISTRICT_OPTIONS.map((dist) => (
              <option key={dist.value} value={dist.value}>
                {dist.value}
              </option>
            ))}
          </select>
        </div>

        {/* 2. Monthly Budget */}
        <div className="space-y-1">
          <div className="flex items-center justify-between gap-2">
            <span className="block text-xs font-bold text-[#202020]">
              Monthly Budget ($ USD)
            </span>
            <button
              type="button"
              onClick={() =>
                onDraftChange({
                  ...draftFilters,
                  minBudget: String(userBudgetMin),
                  maxBudget: String(userBudgetMax),
                })
              }
              className="text-[11px] font-semibold text-[#202020] underline underline-offset-2 cursor-pointer"
            >
              My range
            </button>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <input
              type="number"
              aria-label="Minimum monthly budget USD"
              placeholder="Min $"
              min={0}
              step={10}
              value={draftFilters.minBudget}
              onChange={(e) =>
                onDraftChange({ ...draftFilters, minBudget: e.target.value })
              }
              className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
            />
            <input
              type="number"
              aria-label="Maximum monthly budget USD"
              placeholder="Max $"
              min={0}
              step={10}
              value={draftFilters.maxBudget}
              onChange={(e) =>
                onDraftChange({ ...draftFilters, maxBudget: e.target.value })
              }
              className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-2.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
            />
          </div>
        </div>

        {/* 3. University / Occupation */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-university"
            className="block text-xs font-bold text-[#202020]"
          >
            University / Group
          </label>
          <select
            id="rm-filter-university"
            value={draftFilters.university}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                university: e.target.value as RoommateUniversityGroup | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">All Universities &amp; Pros</option>
            {ROOMMATE_UNIVERSITY_FILTERS.map((uni) => (
              <option key={uni} value={uni}>
                {uni}
              </option>
            ))}
          </select>
        </div>

        {/* 4. Gender Preference */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-gender"
            className="block text-xs font-bold text-[#202020]"
          >
            Gender Preference
          </label>
          <select
            id="rm-filter-gender"
            value={draftFilters.gender}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                gender: e.target.value as RoommateFilterCriteria['gender'],
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">Any Gender</option>
            <option value="Female">Female</option>
            <option value="Male">Male</option>
            <option value="Non-binary">Non-binary</option>
          </select>
        </div>

        {/* 5. Smoking Preference */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-smoking"
            className="block text-xs font-bold text-[#202020]"
          >
            Smoking Preference
          </label>
          <select
            id="rm-filter-smoking"
            value={draftFilters.smoking}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                smoking: e.target.value as SmokingOption | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">Any Smoking Habit</option>
            {SMOKING_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 6. Cleanliness */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-cleanliness"
            className="block text-xs font-bold text-[#202020]"
          >
            Cleanliness
          </label>
          <select
            id="rm-filter-cleanliness"
            value={draftFilters.cleanliness}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                cleanliness: e.target.value as CleanlinessOption | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">Any Cleanliness Level</option>
            {CLEANLINESS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 7. Sleeping Schedule */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-sleep"
            className="block text-xs font-bold text-[#202020]"
          >
            Sleeping Schedule
          </label>
          <select
            id="rm-filter-sleep"
            value={draftFilters.sleepSchedule}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                sleepSchedule: e.target.value as SleepScheduleOption | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">Any Sleep Schedule</option>
            {SLEEP_SCHEDULE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* 8. Pet Preference */}
        <div className="space-y-1">
          <label
            htmlFor="rm-filter-pets"
            className="block text-xs font-bold text-[#202020]"
          >
            Pet Preference
          </label>
          <select
            id="rm-filter-pets"
            value={draftFilters.petPreference}
            onChange={(e) =>
              onDraftChange({
                ...draftFilters,
                petPreference: e.target.value as PetPreferenceOption | 'All',
              })
            }
            className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
          >
            <option value="All">Any Pet Preference</option>
            {PET_PREFERENCE_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Filter Footer Actions */}
      <div className="pt-3 border-t border-[#E5E3DA] flex flex-wrap items-center justify-end gap-2.5">
        <Button type="button" variant="outline" size="sm" onClick={onClear}>
          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Clear Filters</span>
        </Button>
        <Button type="button" variant="primary" size="sm" onClick={onApply}>
          <span>Apply Filters</span>
        </Button>
      </div>
    </Card>
  );
}
