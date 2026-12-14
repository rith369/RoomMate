import {
  CLEANLINESS_OPTIONS,
  PET_PREFERENCE_OPTIONS,
  SLEEP_SCHEDULE_OPTIONS,
  SMOKING_OPTIONS,
  SOCIAL_HABIT_OPTIONS,
  STUDY_HABIT_OPTIONS,
} from '../../data/questionnaireOptions';
import type { QuestionnaireDraft } from '../../types';
import { SingleChoiceCards } from './ChoiceCardGroup';

export interface Step3Errors {
  cleanliness?: string;
  sleepSchedule?: string;
  smoking?: string;
  studyHabit?: string;
  socialHabit?: string;
  petPreference?: string;
}

interface StepLifestylePrefsProps {
  draft: QuestionnaireDraft;
  errors: Step3Errors;
  onUpdate: <K extends keyof QuestionnaireDraft>(
    key: K,
    value: QuestionnaireDraft[K]
  ) => void;
  onClearError: (field: keyof Step3Errors) => void;
}

export function StepLifestylePrefs({
  draft,
  errors,
  onUpdate,
  onClearError,
}: StepLifestylePrefsProps) {
  return (
    <div className="space-y-6">
      <SingleChoiceCards
        legend="1. Cleanliness Habits"
        name="cleanliness"
        options={CLEANLINESS_OPTIONS}
        value={draft.cleanliness}
        onChange={(val) => {
          onUpdate('cleanliness', val);
          onClearError('cleanliness');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.cleanliness}
      />

      <SingleChoiceCards
        legend="2. Sleeping Schedule"
        name="sleepSchedule"
        options={SLEEP_SCHEDULE_OPTIONS}
        value={draft.sleepSchedule}
        onChange={(val) => {
          onUpdate('sleepSchedule', val);
          onClearError('sleepSchedule');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.sleepSchedule}
      />

      <SingleChoiceCards
        legend="3. Smoking Preference"
        name="smoking"
        options={SMOKING_OPTIONS}
        value={draft.smoking}
        onChange={(val) => {
          onUpdate('smoking', val);
          onClearError('smoking');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.smoking}
      />

      <SingleChoiceCards
        legend="4. Study or Remote Work Habits"
        name="studyHabit"
        options={STUDY_HABIT_OPTIONS}
        value={draft.studyHabit}
        onChange={(val) => {
          onUpdate('studyHabit', val);
          onClearError('studyHabit');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.studyHabit}
      />

      <SingleChoiceCards
        legend="5. Social Habits at Home"
        name="socialHabit"
        options={SOCIAL_HABIT_OPTIONS}
        value={draft.socialHabit}
        onChange={(val) => {
          onUpdate('socialHabit', val);
          onClearError('socialHabit');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-3"
        errorText={errors.socialHabit}
      />

      <SingleChoiceCards
        legend="6. Pet Preference"
        name="petPreference"
        options={PET_PREFERENCE_OPTIONS}
        value={draft.petPreference}
        onChange={(val) => {
          onUpdate('petPreference', val);
          onClearError('petPreference');
        }}
        columnsClass="grid-cols-1 sm:grid-cols-2"
        errorText={errors.petPreference}
      />
    </div>
  );
}
