import { useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Pencil,
  Save,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  CLEANLINESS_OPTIONS,
  PET_PREFERENCE_OPTIONS,
  PHNOM_PENH_DISTRICT_OPTIONS,
  ROOMMATE_GENDER_OPTIONS,
  SLEEP_SCHEDULE_OPTIONS,
  SMOKING_OPTIONS,
  SOCIAL_HABIT_OPTIONS,
  STUDY_HABIT_OPTIONS,
} from '../../data/questionnaireOptions';
import { COOKING_HABIT_OPTIONS } from '../../data/roommates';
import { useAuth } from '../../hooks/useAuth';
import type {
  CambodianDistrict,
  CleanlinessOption,
  CookingHabitOption,
  LifestyleQuestionnaireAnswers,
  PetPreferenceOption,
  RoommateGenderOption,
  SleepScheduleOption,
  SmokingOption,
  SocialHabitOption,
  StudyHabitOption,
} from '../../types';
import { Badge, Button, Card } from '../ui';

export function MyRoommatePreferencesSection() {
  const { currentUser, saveQuestionnaireAnswers } = useAuth();
  const ans = currentUser.questionnaireAnswers;

  const [isEditing, setIsEditing] = useState(false);
  const [budgetMin, setBudgetMin] = useState(ans.budgetMinUsd);
  const [budgetMax, setBudgetMax] = useState(ans.budgetMaxUsd);
  const [districts, setDistricts] = useState<CambodianDistrict[]>(
    ans.preferredDistricts
  );
  const [cleanliness, setCleanliness] = useState<CleanlinessOption>(
    ans.cleanliness
  );
  const [sleepSchedule, setSleepSchedule] = useState<SleepScheduleOption>(
    ans.sleepSchedule
  );
  const [smoking, setSmoking] = useState<SmokingOption>(ans.smoking);
  const [socialHabit, setSocialHabit] = useState<SocialHabitOption>(
    ans.socialHabit
  );
  const [studyHabit, setStudyHabit] = useState<StudyHabitOption>(
    ans.studyHabit
  );
  const [petPreference, setPetPreference] = useState<PetPreferenceOption>(
    ans.petPreference
  );
  const [cookingHabit, setCookingHabit] = useState<CookingHabitOption>(
    ans.cookingHabit ?? 'Occasional Home Cooking'
  );
  const [genderPreference, setGenderPreference] =
    useState<RoommateGenderOption>(ans.preferredRoommateGender);

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setBudgetMin(ans.budgetMinUsd);
    setBudgetMax(ans.budgetMaxUsd);
    setDistricts(ans.preferredDistricts);
    setCleanliness(ans.cleanliness);
    setSleepSchedule(ans.sleepSchedule);
    setSmoking(ans.smoking);
    setSocialHabit(ans.socialHabit);
    setStudyHabit(ans.studyHabit);
    setPetPreference(ans.petPreference);
    setCookingHabit(ans.cookingHabit ?? 'Occasional Home Cooking');
    setGenderPreference(ans.preferredRoommateGender);
  }, [ans]);

  const toggleDistrict = (dist: CambodianDistrict) => {
    setDistricts((prev) =>
      prev.includes(dist) ? prev.filter((d) => d !== dist) : [...prev, dist]
    );
    setErrorMsg(null);
  };

  const handleSave = () => {
    if (
      !Number.isFinite(budgetMin) ||
      !Number.isFinite(budgetMax) ||
      budgetMin < 50 ||
      budgetMax < budgetMin
    ) {
      setErrorMsg(
        'Please enter a valid monthly USD budget range (minimum $50, max >= min).'
      );
      return;
    }
    if (districts.length === 0) {
      setErrorMsg('Please select at least 1 preferred Phnom Penh location.');
      return;
    }

    const updated: LifestyleQuestionnaireAnswers = {
      ...ans,
      budgetMinUsd: Math.round(budgetMin),
      budgetMaxUsd: Math.round(budgetMax),
      preferredDistricts: districts,
      cleanliness,
      sleepSchedule,
      smoking,
      socialHabit,
      studyHabit,
      petPreference,
      cookingHabit,
      preferredRoommateGender: genderPreference,
    };

    saveQuestionnaireAnswers(updated);
    setErrorMsg(null);
    setIsEditing(false);
    setSavedMsg(
      'Preferences saved to LocalStorage — all roommate compatibility scores have been recalculated!'
    );
  };

  return (
    <Card variant="clean" padding="md" className="space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <SlidersHorizontal className="h-4 w-4 text-[#202020]" aria-hidden="true" />
            <h2 className="text-base sm:text-lg font-display font-bold text-[#202020]">
              My Roommate Preferences
            </h2>
            <Badge variant="lime" brutal>
              Live Scoring Active
            </Badge>
          </div>
          <p className="text-xs text-[#737373]">
            Compatibility scores update automatically whenever you edit your budget, locations, or habits.
          </p>
        </div>

        <Button
          type="button"
          variant={isEditing ? 'outline' : 'brutal-outline'}
          size="sm"
          onClick={() => {
            setIsEditing((prev) => !prev);
            setErrorMsg(null);
            setSavedMsg(null);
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
              <span>Edit My Preferences</span>
            </>
          )}
        </Button>
      </div>

      {savedMsg && !isEditing && (
        <div
          role="status"
          className="px-3.5 py-2.5 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] text-xs font-semibold text-[#202020] flex items-center gap-2"
        >
          <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
          <span>{savedMsg}</span>
        </div>
      )}

      {!isEditing ? (
        <dl className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-5 gap-3 pt-1 text-xs">
          <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
            <dt className="text-[#737373]">Monthly Budget</dt>
            <dd className="font-bold text-[#202020] mt-0.5">
              ${ans.budgetMinUsd}&ndash;${ans.budgetMaxUsd}/mo
            </dd>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
            <dt className="text-[#737373]">Locations</dt>
            <dd className="font-bold text-[#202020] mt-0.5 truncate">
              {ans.preferredDistricts.join(', ')}
            </dd>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
            <dt className="text-[#737373]">Cleanliness &amp; Sleep</dt>
            <dd className="font-bold text-[#202020] mt-0.5 truncate">
              {ans.cleanliness} &middot; {ans.sleepSchedule.split(' (')[0]}
            </dd>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
            <dt className="text-[#737373]">Smoking &amp; Pets</dt>
            <dd className="font-bold text-[#202020] mt-0.5 truncate">
              {ans.smoking} &middot; {ans.petPreference}
            </dd>
          </div>
          <div className="p-3 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] col-span-2 sm:col-span-4 lg:col-span-1">
            <dt className="text-[#737373]">Social &amp; Match</dt>
            <dd className="font-bold text-[#202020] mt-0.5 truncate">
              {ans.socialHabit} &middot; {ans.preferredRoommateGender}
            </dd>
          </div>
        </dl>
      ) : (
        <div className="space-y-4 pt-3 border-t border-[#E5E3DA]">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="space-y-1">
              <label
                htmlFor="pref-budget-min"
                className="block text-xs font-bold text-[#202020]"
              >
                Min Monthly Budget ($ USD)
              </label>
              <input
                id="pref-budget-min"
                type="number"
                min={50}
                max={2000}
                step={5}
                value={budgetMin}
                onChange={(e) => {
                  setBudgetMin(Number(e.target.value));
                  setErrorMsg(null);
                }}
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424]"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="pref-budget-max"
                className="block text-xs font-bold text-[#202020]"
              >
                Max Monthly Budget ($ USD)
              </label>
              <input
                id="pref-budget-max"
                type="number"
                min={50}
                max={2500}
                step={5}
                value={budgetMax}
                onChange={(e) => {
                  setBudgetMax(Number(e.target.value));
                  setErrorMsg(null);
                }}
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424]"
              />
            </div>

            <div className="space-y-1">
              <label
                htmlFor="pref-cleanliness"
                className="block text-xs font-bold text-[#202020]"
              >
                Cleanliness Level
              </label>
              <select
                id="pref-cleanliness"
                value={cleanliness}
                onChange={(e) =>
                  setCleanliness(e.target.value as CleanlinessOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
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
                htmlFor="pref-sleep"
                className="block text-xs font-bold text-[#202020]"
              >
                Sleeping Schedule
              </label>
              <select
                id="pref-sleep"
                value={sleepSchedule}
                onChange={(e) =>
                  setSleepSchedule(e.target.value as SleepScheduleOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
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
                htmlFor="pref-smoking"
                className="block text-xs font-bold text-[#202020]"
              >
                Smoking Preference
              </label>
              <select
                id="pref-smoking"
                value={smoking}
                onChange={(e) => setSmoking(e.target.value as SmokingOption)}
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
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
                htmlFor="pref-social"
                className="block text-xs font-bold text-[#202020]"
              >
                Social Habits
              </label>
              <select
                id="pref-social"
                value={socialHabit}
                onChange={(e) =>
                  setSocialHabit(e.target.value as SocialHabitOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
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
                htmlFor="pref-pets"
                className="block text-xs font-bold text-[#202020]"
              >
                Pet Preference
              </label>
              <select
                id="pref-pets"
                value={petPreference}
                onChange={(e) =>
                  setPetPreference(e.target.value as PetPreferenceOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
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
                htmlFor="pref-gender-match"
                className="block text-xs font-bold text-[#202020]"
              >
                Match Preference
              </label>
              <select
                id="pref-gender-match"
                value={genderPreference}
                onChange={(e) =>
                  setGenderPreference(e.target.value as RoommateGenderOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {ROOMMATE_GENDER_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label
                htmlFor="pref-study"
                className="block text-xs font-bold text-[#202020]"
              >
                Study / Work Habit
              </label>
              <select
                id="pref-study"
                value={studyHabit}
                onChange={(e) =>
                  setStudyHabit(e.target.value as StudyHabitOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {STUDY_HABIT_OPTIONS.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label
                htmlFor="pref-cooking"
                className="block text-xs font-bold text-[#202020]"
              >
                Cooking Habit
              </label>
              <select
                id="pref-cooking"
                value={cookingHabit}
                onChange={(e) =>
                  setCookingHabit(e.target.value as CookingHabitOption)
                }
                className="w-full h-10 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
              >
                {COOKING_HABIT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Preferred Locations Multi-Select */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#202020]">
              Preferred Phnom Penh Locations (Select 1 or more)
            </p>
            <div className="flex flex-wrap gap-2">
              {PHNOM_PENH_DISTRICT_OPTIONS.map((dist) => {
                const active = districts.includes(dist.value);
                return (
                  <button
                    key={dist.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDistrict(dist.value)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    {dist.value}
                  </button>
                );
              })}
            </div>
          </div>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-center gap-2"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-end gap-2.5 pt-1">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(false)}
            >
              Cancel
            </Button>
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={handleSave}
            >
              <Save className="h-4 w-4" aria-hidden="true" />
              <span>Save &amp; Recalculate Matches</span>
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
