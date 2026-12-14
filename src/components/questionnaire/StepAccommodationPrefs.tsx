import { DollarSign } from 'lucide-react';
import {
  ACCOMMODATION_STYLE_OPTIONS,
  BUDGET_PRESETS,
  FACILITY_OPTIONS,
  FURNISHING_OPTIONS,
  ROOM_TYPE_OPTIONS,
} from '../../data/questionnaireOptions';
import type { QuestionnaireDraft } from '../../types';
import { MultiChoiceCards, SingleChoiceCards } from './ChoiceCardGroup';

export interface Step2Errors {
  budget?: string;
  preferredRoomType?: string;
  accommodationTypes?: string;
  furnishing?: string;
}

interface StepAccommodationPrefsProps {
  draft: QuestionnaireDraft;
  errors: Step2Errors;
  onUpdate: <K extends keyof QuestionnaireDraft>(
    key: K,
    value: QuestionnaireDraft[K]
  ) => void;
  onClearError: (field: keyof Step2Errors) => void;
}

export function StepAccommodationPrefs({
  draft,
  errors,
  onUpdate,
  onClearError,
}: StepAccommodationPrefsProps) {
  return (
    <div className="space-y-6">
      {/* Monthly USD Budget */}
      <fieldset
        aria-invalid={errors.budget ? 'true' : undefined}
        className="space-y-3"
      >
        <legend className="text-sm font-semibold text-[#202020]">
          1. Monthly Rent Budget (USD / month)
          <span className="text-red-700 ml-0.5" aria-hidden="true">
            *
          </span>
        </legend>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {BUDGET_PRESETS.map((preset) => {
            const isActive =
              draft.budgetMinUsd === preset.min &&
              draft.budgetMaxUsd === preset.max;
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => {
                  onUpdate('budgetMinUsd', preset.min);
                  onUpdate('budgetMaxUsd', preset.max);
                  onClearError('budget');
                }}
                className={`text-left p-3 rounded-2xl transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                  isActive
                    ? 'bg-[#FFD166]/45 border-2 border-[#242424] shadow-[3px_3px_0px_#242424]'
                    : 'bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] hover:bg-[#F8F7F2]'
                }`}
              >
                <p className="text-sm font-display font-bold text-[#202020]">
                  {preset.label}
                </p>
                <p className="text-xs text-[#737373] mt-0.5">
                  {preset.description}
                </p>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div className="space-y-1">
            <label
              htmlFor="q-budget-min"
              className="block text-xs font-semibold text-[#737373]"
            >
              Minimum ($ USD)
            </label>
            <div className="relative">
              <DollarSign
                className="h-4 w-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="q-budget-min"
                type="number"
                min={50}
                max={2000}
                step={5}
                value={draft.budgetMinUsd || ''}
                onChange={(e) => {
                  onUpdate('budgetMinUsd', Number(e.target.value));
                  onClearError('budget');
                }}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] pl-8 pr-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="q-budget-max"
              className="block text-xs font-semibold text-[#737373]"
            >
              Maximum ($ USD)
            </label>
            <div className="relative">
              <DollarSign
                className="h-4 w-4 text-[#737373] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="q-budget-max"
                type="number"
                min={50}
                max={2500}
                step={5}
                value={draft.budgetMaxUsd || ''}
                onChange={(e) => {
                  onUpdate('budgetMaxUsd', Number(e.target.value));
                  onClearError('budget');
                }}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] pl-8 pr-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
              />
            </div>
          </div>
        </div>

        {errors.budget && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errors.budget}
          </p>
        )}
      </fieldset>

      <SingleChoiceCards
        legend="2. Preferred Room Type"
        name="preferredRoomType"
        options={ROOM_TYPE_OPTIONS}
        value={draft.preferredRoomType}
        onChange={(val) => {
          onUpdate('preferredRoomType', val);
          onClearError('preferredRoomType');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.preferredRoomType}
      />

      <MultiChoiceCards
        legend="3. Preferred Accommodation Type"
        helperText="Choose 1 or more styles"
        required
        options={ACCOMMODATION_STYLE_OPTIONS}
        values={draft.accommodationTypes}
        onChange={(vals) => {
          onUpdate('accommodationTypes', vals);
          if (vals.length > 0) onClearError('accommodationTypes');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.accommodationTypes}
      />

      <MultiChoiceCards
        legend="4. Required Facilities"
        helperText="Optional — select must-haves"
        options={FACILITY_OPTIONS}
        values={draft.requiredFacilities}
        onChange={(vals) => onUpdate('requiredFacilities', vals)}
        columnsClass="grid-cols-1 sm:grid-cols-2"
      />

      <SingleChoiceCards
        legend="5. Furnishing Preference"
        name="furnishing"
        options={FURNISHING_OPTIONS}
        value={draft.furnishing}
        onChange={(val) => {
          onUpdate('furnishing', val);
          onClearError('furnishing');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.furnishing}
      />
    </div>
  );
}
