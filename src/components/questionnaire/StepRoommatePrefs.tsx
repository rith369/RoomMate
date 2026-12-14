import {
  EXPECTATION_QUICK_CHIPS,
  GUEST_POLICY_OPTIONS,
  HOUSEHOLD_VIBE_OPTIONS,
  ROOMMATE_GENDER_OPTIONS,
  ROOMMATE_TRAIT_OPTIONS,
} from '../../data/questionnaireOptions';
import type { QuestionnaireDraft } from '../../types';
import { MultiChoiceCards, SingleChoiceCards } from './ChoiceCardGroup';

export interface Step4Errors {
  preferredRoommateGender?: string;
  preferredRoommateTraits?: string;
  preferredHouseholdVibe?: string;
  preferredGuestPolicy?: string;
}

interface StepRoommatePrefsProps {
  draft: QuestionnaireDraft;
  errors: Step4Errors;
  onUpdate: <K extends keyof QuestionnaireDraft>(
    key: K,
    value: QuestionnaireDraft[K]
  ) => void;
  onClearError: (field: keyof Step4Errors) => void;
}

export function StepRoommatePrefs({
  draft,
  errors,
  onUpdate,
  onClearError,
}: StepRoommatePrefsProps) {
  const appendChip = (chip: string) => {
    const current = draft.additionalExpectations.trim();
    if (current.includes(chip)) return;
    const next = current ? `${current}. ${chip}` : chip;
    onUpdate('additionalExpectations', next.slice(0, 350));
  };

  return (
    <div className="space-y-6">
      <SingleChoiceCards
        legend="1. Preferred Roommate Match"
        name="preferredRoommateGender"
        options={ROOMMATE_GENDER_OPTIONS}
        value={draft.preferredRoommateGender}
        onChange={(val) => {
          onUpdate('preferredRoommateGender', val);
          onClearError('preferredRoommateGender');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.preferredRoommateGender}
      />

      <MultiChoiceCards
        legend="2. Preferred Roommate Characteristics"
        helperText="Choose at least 1 trait"
        required
        options={ROOMMATE_TRAIT_OPTIONS}
        values={draft.preferredRoommateTraits}
        onChange={(vals) => {
          onUpdate('preferredRoommateTraits', vals);
          if (vals.length > 0) onClearError('preferredRoommateTraits');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.preferredRoommateTraits}
      />

      <SingleChoiceCards
        legend="3. Preferred Household Lifestyle"
        name="preferredHouseholdVibe"
        options={HOUSEHOLD_VIBE_OPTIONS}
        value={draft.preferredHouseholdVibe}
        onChange={(val) => {
          onUpdate('preferredHouseholdVibe', val);
          onClearError('preferredHouseholdVibe');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.preferredHouseholdVibe}
      />

      <SingleChoiceCards
        legend="4. Guest & Visitor Policy"
        name="preferredGuestPolicy"
        options={GUEST_POLICY_OPTIONS}
        value={draft.preferredGuestPolicy}
        onChange={(val) => {
          onUpdate('preferredGuestPolicy', val);
          onClearError('preferredGuestPolicy');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.preferredGuestPolicy}
      />

      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2">
          <label
            htmlFor="q-additional-expectations"
            className="block text-sm font-semibold text-[#202020]"
          >
            5. Additional Expectations (Optional)
          </label>
          <span className="text-xs text-[#737373]">
            {draft.additionalExpectations.length}/350
          </span>
        </div>

        <textarea
          id="q-additional-expectations"
          name="additionalExpectations"
          rows={3}
          maxLength={350}
          placeholder="e.g. Prefer splitting EDC electricity & Wi-Fi 50/50, quiet after 10:30 PM on exam weeks..."
          value={draft.additionalExpectations}
          onChange={(e) => onUpdate('additionalExpectations', e.target.value)}
          className="w-full rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] p-3.5 text-sm text-[#202020] placeholder:text-[#737373]/75 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
        />

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] font-medium text-[#737373] mr-1">
            Add note:
          </span>
          {EXPECTATION_QUICK_CHIPS.map((chip) => (
            <button
              key={chip}
              type="button"
              onClick={() => appendChip(chip)}
              className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-[#F8F7F2] border border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020] cursor-pointer transition-colors"
            >
              + {chip}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
