import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Pencil,
  Save,
  Sparkles,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  CLEANLINESS_OPTIONS,
  PET_PREFERENCE_OPTIONS,
  ROOMMATE_GENDER_OPTIONS,
  ROOMMATE_TRAIT_OPTIONS,
  SLEEP_SCHEDULE_OPTIONS,
  SMOKING_OPTIONS,
  SOCIAL_HABIT_OPTIONS,
  STUDY_HABIT_OPTIONS,
  getRoommateTraitLabel,
} from '../../data/questionnaireOptions';
import { COOKING_HABIT_OPTIONS } from '../../data/roommates';
import { useAuth } from '../../hooks/useAuth';
import type {
  CleanlinessOption,
  CookingHabitOption,
  LifestyleQuestionnaireAnswers,
  PetPreferenceOption,
  RoommateGenderOption,
  RoommateTraitKey,
  SleepScheduleOption,
  SmokingOption,
  SocialHabitOption,
  StudyHabitOption,
} from '../../types';
import { Badge, Button, Card } from '../ui';

export function RoommatePreferencesSection() {
  const { currentUser, saveQuestionnaireAnswers } = useAuth();
  const ans = currentUser.questionnaireAnswers;

  const [isEditing, setIsEditing] = useState(false);
  const [cleanliness, setCleanliness] = useState<CleanlinessOption>(
    ans.cleanliness
  );
  const [sleepSchedule, setSleepSchedule] = useState<SleepScheduleOption>(
    ans.sleepSchedule
  );
  const [smoking, setSmoking] = useState<SmokingOption>(ans.smoking);
  const [studyHabit, setStudyHabit] = useState<StudyHabitOption>(
    ans.studyHabit
  );
  const [socialHabit, setSocialHabit] = useState<SocialHabitOption>(
    ans.socialHabit
  );
  const [petPreference, setPetPreference] = useState<PetPreferenceOption>(
    ans.petPreference
  );
  const [cookingHabit, setCookingHabit] = useState<CookingHabitOption>(
    ans.cookingHabit ?? 'Occasional Home Cooking'
  );
  const [genderPref, setGenderPref] = useState<RoommateGenderOption>(
    ans.preferredRoommateGender
  );
  const [traits, setTraits] = useState<RoommateTraitKey[]>(
    ans.preferredRoommateTraits
  );
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setCleanliness(ans.cleanliness);
    setSleepSchedule(ans.sleepSchedule);
    setSmoking(ans.smoking);
    setStudyHabit(ans.studyHabit);
    setSocialHabit(ans.socialHabit);
    setPetPreference(ans.petPreference);
    setCookingHabit(ans.cookingHabit ?? 'Occasional Home Cooking');
    setGenderPref(ans.preferredRoommateGender);
    setTraits(ans.preferredRoommateTraits);
  }, [ans]);

  const resetDraft = () => {
    setCleanliness(ans.cleanliness);
    setSleepSchedule(ans.sleepSchedule);
    setSmoking(ans.smoking);
    setStudyHabit(ans.studyHabit);
    setSocialHabit(ans.socialHabit);
    setPetPreference(ans.petPreference);
    setCookingHabit(ans.cookingHabit ?? 'Occasional Home Cooking');
    setGenderPref(ans.preferredRoommateGender);
    setTraits(ans.preferredRoommateTraits);
  };

  const toggleTrait = (trait: RoommateTraitKey) => {
    setTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const updated: LifestyleQuestionnaireAnswers = {
      ...ans,
      cleanliness,
      sleepSchedule,
      smoking,
      studyHabit,
      socialHabit,
      petPreference,
      cookingHabit,
      preferredRoommateGender: genderPref,
      preferredRoommateTraits: traits,
    };

    saveQuestionnaireAnswers(updated);
    setIsEditing(false);
    setSavedMsg(
      'Roommate preferences saved — Find Roommates compatibility scores have been updated!'
    );
  };

  return (
    <Card
      id="roommate-prefs-section"
      variant="clean"
      padding="lg"
      className="space-y-5 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Sparkles className="h-5 w-5 text-[#202020]" aria-hidden="true" />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Roommate Preferences
            </h2>
            <Badge variant="blue" brutal>
              Synced with Find Roommates
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Feeds directly into the weighted roommate compatibility algorithm &amp; Top Match Spotlight.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/find-roommates"
            className="text-xs font-bold text-[#202020] underline underline-offset-4 hover:text-[#737373] inline-flex items-center gap-1 mr-1"
          >
            <span>Find Roommates</span>
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>

          <Button
            type="button"
            variant={isEditing ? 'outline' : 'brutal-outline'}
            size="sm"
            onClick={() => {
              if (isEditing) {
                resetDraft();
                setIsEditing(false);
              } else {
                setSavedMsg(null);
                setIsEditing(true);
              }
            }}
          >
            {isEditing ? (
              <>
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Cancel</span>
              </>
            ) : (
              <>
                <Pencil className="h-4 w-4" aria-hidden="true" />
                <span>Edit Preferences</span>
              </>
            )}
          </Button>
        </div>
      </div>

      {savedMsg && !isEditing && (
        <div
          role="status"
          className="px-4 py-3 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs sm:text-sm font-semibold text-[#202020] flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{savedMsg}</span>
        </div>
      )}

      {!isEditing ? (
        <div className="space-y-4">
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Cleanliness Level</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.cleanliness}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Sleeping Schedule</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.sleepSchedule}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Smoking Preference</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.smoking}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Study Habits</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.studyHabit}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Social Habits</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.socialHabit}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Pet Preference</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.petPreference}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Cooking Habits</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.cookingHabit ?? 'Occasional Home Cooking'}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Match Gender</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.preferredRoommateGender}
              </dd>
            </div>
          </dl>

          <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-2">
            <p className="text-xs font-semibold text-[#737373]">
              Preferred Roommate Characteristics
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ans.preferredRoommateTraits.length === 0 ? (
                <span className="text-xs text-[#737373]">
                  No specific traits prioritized.
                </span>
              ) : (
                ans.preferredRoommateTraits.map((trait) => (
                  <Badge key={trait} variant="blue">
                    {getRoommateTraitLabel(trait)}
                  </Badge>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} noValidate className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            <div className="space-y-1">
              <label
                htmlFor="rm-pref-cleanliness"
                className="block text-xs font-bold text-[#202020]"
              >
                Cleanliness Level
              </label>
              <select
                id="rm-pref-cleanliness"
                value={cleanliness}
                onChange={(e) =>
                  setCleanliness(e.target.value as CleanlinessOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {CLEANLINESS_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-sleep"
                className="block text-xs font-bold text-[#202020]"
              >
                Sleeping Schedule
              </label>
              <select
                id="rm-pref-sleep"
                value={sleepSchedule}
                onChange={(e) =>
                  setSleepSchedule(e.target.value as SleepScheduleOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {SLEEP_SCHEDULE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.value}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-smoking"
                className="block text-xs font-bold text-[#202020]"
              >
                Smoking Preference
              </label>
              <select
                id="rm-pref-smoking"
                value={smoking}
                onChange={(e) => setSmoking(e.target.value as SmokingOption)}
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {SMOKING_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-study"
                className="block text-xs font-bold text-[#202020]"
              >
                Study Habits
              </label>
              <select
                id="rm-pref-study"
                value={studyHabit}
                onChange={(e) =>
                  setStudyHabit(e.target.value as StudyHabitOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {STUDY_HABIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-social"
                className="block text-xs font-bold text-[#202020]"
              >
                Social Habits
              </label>
              <select
                id="rm-pref-social"
                value={socialHabit}
                onChange={(e) =>
                  setSocialHabit(e.target.value as SocialHabitOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {SOCIAL_HABIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-pets"
                className="block text-xs font-bold text-[#202020]"
              >
                Pet Preference
              </label>
              <select
                id="rm-pref-pets"
                value={petPreference}
                onChange={(e) =>
                  setPetPreference(e.target.value as PetPreferenceOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {PET_PREFERENCE_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-cooking"
                className="block text-xs font-bold text-[#202020]"
              >
                Cooking Habits
              </label>
              <select
                id="rm-pref-cooking"
                value={cookingHabit}
                onChange={(e) =>
                  setCookingHabit(e.target.value as CookingHabitOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {COOKING_HABIT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label
                htmlFor="rm-pref-gender"
                className="block text-xs font-bold text-[#202020]"
              >
                Roommate Gender Preference
              </label>
              <select
                id="rm-pref-gender"
                value={genderPref}
                onChange={(e) =>
                  setGenderPref(e.target.value as RoommateGenderOption)
                }
                className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {ROOMMATE_GENDER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferred Roommate Characteristics */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#202020]">
              Preferred Roommate Characteristics
            </legend>
            <div className="flex flex-wrap gap-2">
              {ROOMMATE_TRAIT_OPTIONS.map((opt) => {
                const active = traits.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleTrait(opt.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2 border-t border-[#E5E3DA]">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                resetDraft();
                setIsEditing(false);
              }}
            >
              Cancel
            </Button>
            <Button type="submit" variant="primary" size="sm">
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save Roommate Preferences</span>
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
