import { Calendar } from 'lucide-react';
import {
  CAMBODIA_HOMETOWN_SUGGESTIONS,
  CAMBODIA_INSTITUTION_SUGGESTIONS,
  OCCUPATION_STATUS_OPTIONS,
  PHNOM_PENH_DISTRICT_OPTIONS,
  USER_GENDER_OPTIONS,
} from '../../data/questionnaireOptions';
import type { QuestionnaireDraft } from '../../types';
import { Input } from '../ui';
import { MultiChoiceCards, SingleChoiceCards } from './ChoiceCardGroup';

export interface Step1Errors {
  gender?: string;
  age?: string;
  hometown?: string;
  occupationStatus?: string;
  institutionOrEmployer?: string;
  preferredDistricts?: string;
  moveInDate?: string;
}

interface StepPersonalInfoProps {
  draft: QuestionnaireDraft;
  errors: Step1Errors;
  onUpdate: <K extends keyof QuestionnaireDraft>(
    key: K,
    value: QuestionnaireDraft[K]
  ) => void;
  onClearError: (field: keyof Step1Errors) => void;
}

function addDaysIso(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return date.toISOString().slice(0, 10);
}

function nextMonthFirstIso(): string {
  const date = new Date();
  const next = new Date(date.getFullYear(), date.getMonth() + 1, 1);
  return `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-01`;
}

export function StepPersonalInfo({
  draft,
  errors,
  onUpdate,
  onClearError,
}: StepPersonalInfoProps) {
  const quickDates = [
    { label: 'In 2 Weeks', value: addDaysIso(14) },
    { label: '1st of Next Month', value: nextMonthFirstIso() },
    { label: 'Next Semester (Feb 1)', value: '2027-02-01' },
  ];

  return (
    <div className="space-y-6">
      <SingleChoiceCards
        legend="1. Your Gender"
        name="gender"
        options={USER_GENDER_OPTIONS}
        value={draft.gender}
        onChange={(val) => {
          onUpdate('gender', val);
          onClearError('gender');
        }}
        columnsClass="grid-cols-2 sm:grid-cols-4"
        errorText={errors.gender}
      />

      {/* Age & Hometown ("From Where") */}
      <div className="space-y-2">
        <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
          <div className="sm:col-span-4">
            <Input
              id="q-age"
              name="age"
              type="number"
              inputMode="numeric"
              min={16}
              max={99}
              label="2. Age"
              required
              placeholder="e.g. 21"
              value={draft.age}
              onChange={(e) => {
                onUpdate('age', e.target.value);
                if (errors.age) onClearError('age');
              }}
              errorText={errors.age}
            />
          </div>

          <div className="sm:col-span-8">
            <Input
              id="q-hometown"
              name="hometown"
              type="text"
              label="3. Where are you from? (Province / City / Country)"
              required
              placeholder="e.g. Siem Reap, Battambang, Phnom Penh..."
              value={draft.hometown}
              onChange={(e) => {
                onUpdate('hometown', e.target.value);
                if (errors.hometown) onClearError('hometown');
              }}
              errorText={errors.hometown}
            />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] font-medium text-[#737373] mr-1">
            Origin quick pick:
          </span>
          {CAMBODIA_HOMETOWN_SUGGESTIONS.map((origin) => (
            <button
              key={origin}
              type="button"
              onClick={() => {
                onUpdate('hometown', origin);
                onClearError('hometown');
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                draft.hometown === origin
                  ? 'bg-[#B9E769] border-[#242424] text-[#202020] font-semibold'
                  : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
              }`}
            >
              {origin}
            </button>
          ))}
        </div>
      </div>

      <SingleChoiceCards
        legend="4. What best describes you right now?"
        name="occupationStatus"
        options={OCCUPATION_STATUS_OPTIONS}
        value={draft.occupationStatus}
        onChange={(val) => {
          onUpdate('occupationStatus', val);
          onClearError('occupationStatus');
        }}
        errorText={errors.occupationStatus}
      />

      <div className="space-y-2">
        <Input
          id="q-institution"
          name="institutionOrEmployer"
          type="text"
          label="5. University or Occupation"
          required
          placeholder="e.g. Royal University of Phnom Penh (RUPP) or UX Designer"
          value={draft.institutionOrEmployer}
          onChange={(e) => {
            onUpdate('institutionOrEmployer', e.target.value);
            if (errors.institutionOrEmployer) {
              onClearError('institutionOrEmployer');
            }
          }}
          errorText={errors.institutionOrEmployer}
        />
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="text-[11px] font-medium text-[#737373] mr-1">
            Quick pick:
          </span>
          {CAMBODIA_INSTITUTION_SUGGESTIONS.slice(0, 5).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => {
                onUpdate('institutionOrEmployer', item);
                onClearError('institutionOrEmployer');
              }}
              className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                draft.institutionOrEmployer === item
                  ? 'bg-[#B9E769] border-[#242424] text-[#202020] font-semibold'
                  : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <MultiChoiceCards
        legend="6. Preferred Location(s) in Phnom Penh"
        helperText="Choose 1 or more districts"
        required
        options={PHNOM_PENH_DISTRICT_OPTIONS}
        values={draft.preferredDistricts}
        onChange={(vals) => {
          onUpdate('preferredDistricts', vals);
          if (vals.length > 0) onClearError('preferredDistricts');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.preferredDistricts}
      />

      <div className="space-y-2">
        <label
          htmlFor="q-move-in-date"
          className="block text-sm font-semibold text-[#202020]"
        >
          7. Target Move-In Date
          <span className="text-red-700 ml-0.5" aria-hidden="true">
            *
          </span>
        </label>
        <div className="flex flex-col sm:flex-row sm:items-center gap-3">
          <div className="relative sm:w-64">
            <Calendar
              className="h-4 w-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id="q-move-in-date"
              name="moveInDate"
              type="date"
              required
              value={draft.moveInDate}
              aria-invalid={errors.moveInDate ? 'true' : undefined}
              onChange={(e) => {
                onUpdate('moveInDate', e.target.value);
                if (errors.moveInDate) onClearError('moveInDate');
              }}
              className={`w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] pl-10 pr-3.5 text-sm text-[#202020] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424] ${
                errors.moveInDate ? 'border-red-600' : 'border-[#D6D3C9]'
              }`}
            />
          </div>

          <div className="flex flex-wrap gap-1.5">
            {quickDates.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onUpdate('moveInDate', item.value);
                  onClearError('moveInDate');
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors cursor-pointer ${
                  draft.moveInDate === item.value
                    ? 'bg-[#FFD166] border-[#242424] text-[#202020]'
                    : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        {errors.moveInDate && (
          <p role="alert" className="text-xs font-medium text-red-700">
            {errors.moveInDate}
          </p>
        )}
      </div>
    </div>
  );
}
