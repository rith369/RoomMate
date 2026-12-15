import { useEffect, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Pencil,
  Save,
  X,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import {
  ACCOMMODATION_STYLE_OPTIONS,
  BUDGET_PRESETS,
  FACILITY_OPTIONS,
  FURNISHING_OPTIONS,
  PHNOM_PENH_DISTRICT_OPTIONS,
  ROOM_TYPE_OPTIONS,
  getFacilityLabel,
} from '../../data/questionnaireOptions';
import { useAuth } from '../../hooks/useAuth';
import type {
  AccommodationStyle,
  CambodianDistrict,
  FacilityKey,
  FurnishingOption,
  LifestyleQuestionnaireAnswers,
  PreferredRoomTypeOption,
} from '../../types';
import { Badge, Button, Card } from '../ui';

export function AccommodationPreferencesSection() {
  const { currentUser, saveQuestionnaireAnswers } = useAuth();
  const ans = currentUser.questionnaireAnswers;

  const [isEditing, setIsEditing] = useState(false);
  const [districts, setDistricts] = useState<CambodianDistrict[]>(
    ans.preferredDistricts
  );
  const [budgetMin, setBudgetMin] = useState<number>(ans.budgetMinUsd);
  const [budgetMax, setBudgetMax] = useState<number>(ans.budgetMaxUsd);
  const [roomType, setRoomType] = useState<PreferredRoomTypeOption>(
    ans.preferredRoomType
  );
  const [accommodationTypes, setAccommodationTypes] = useState<
    AccommodationStyle[]
  >(ans.accommodationTypes);
  const [moveInDate, setMoveInDate] = useState<string>(ans.moveInDate);
  const [facilities, setFacilities] = useState<FacilityKey[]>(
    ans.requiredFacilities
  );
  const [furnishing, setFurnishing] = useState<FurnishingOption>(
    ans.furnishing
  );

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [savedMsg, setSavedMsg] = useState<string | null>(null);

  useEffect(() => {
    setDistricts(ans.preferredDistricts);
    setBudgetMin(ans.budgetMinUsd);
    setBudgetMax(ans.budgetMaxUsd);
    setRoomType(ans.preferredRoomType);
    setAccommodationTypes(ans.accommodationTypes);
    setMoveInDate(ans.moveInDate);
    setFacilities(ans.requiredFacilities);
    setFurnishing(ans.furnishing);
  }, [ans]);

  const resetDraft = () => {
    setDistricts(ans.preferredDistricts);
    setBudgetMin(ans.budgetMinUsd);
    setBudgetMax(ans.budgetMaxUsd);
    setRoomType(ans.preferredRoomType);
    setAccommodationTypes(ans.accommodationTypes);
    setMoveInDate(ans.moveInDate);
    setFacilities(ans.requiredFacilities);
    setFurnishing(ans.furnishing);
    setErrorMsg(null);
  };

  const toggleItem = <T extends string>(
    list: T[],
    item: T,
    setter: (next: T[]) => void
  ) => {
    setter(
      list.includes(item) ? list.filter((x) => x !== item) : [...list, item]
    );
    setErrorMsg(null);
  };

  const handleSave = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMsg(null);
    setSavedMsg(null);

    if (districts.length === 0) {
      setErrorMsg('Please select at least 1 preferred Phnom Penh location.');
      return;
    }
    if (
      !Number.isFinite(budgetMin) ||
      !Number.isFinite(budgetMax) ||
      budgetMin < 50 ||
      budgetMax < budgetMin
    ) {
      setErrorMsg(
        'Please enter a valid monthly budget range ($50 minimum, Max >= Min).'
      );
      return;
    }
    if (accommodationTypes.length === 0) {
      setErrorMsg('Please select at least 1 accommodation type.');
      return;
    }
    if (!moveInDate) {
      setErrorMsg('Please choose your target move-in date.');
      return;
    }

    const updated: LifestyleQuestionnaireAnswers = {
      ...ans,
      preferredDistricts: districts,
      budgetMinUsd: Math.round(budgetMin),
      budgetMaxUsd: Math.round(budgetMax),
      preferredRoomType: roomType,
      accommodationTypes,
      moveInDate,
      requiredFacilities: facilities,
      furnishing,
    };

    saveQuestionnaireAnswers(updated);
    setIsEditing(false);
    setSavedMsg(
      'Accommodation preferences saved — Find a Room recommendations now reflect these settings!'
    );
  };

  return (
    <Card
      id="accommodation-prefs-section"
      variant="clean"
      padding="lg"
      className="space-y-5 scroll-mt-24"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E5E3DA]">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <Building2 className="h-5 w-5 text-[#202020]" aria-hidden="true" />
            <h2 className="text-xl font-display font-bold text-[#202020]">
              Accommodation Preferences
            </h2>
            <Badge variant="lime" brutal>
              Synced with Find a Room
            </Badge>
          </div>
          <p className="text-xs sm:text-sm text-[#737373]">
            Used directly to score and rank recommended rooms across Phnom Penh.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <Link
            to="/find-room"
            className="text-xs font-bold text-[#202020] underline underline-offset-4 hover:text-[#737373] inline-flex items-center gap-1 mr-1"
          >
            <span>Find a Room</span>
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
          <dl className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 text-sm">
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Preferred Locations</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.preferredDistricts.join(', ')}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Monthly Rental Budget</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                ${ans.budgetMinUsd}&ndash;${ans.budgetMaxUsd} USD/mo
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Preferred Room Type</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.preferredRoomType}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Accommodation Types</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.accommodationTypes.join(', ')}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Target Move-In Date</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.moveInDate}
              </dd>
            </div>
            <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA]">
              <dt className="text-xs text-[#737373]">Furnishing</dt>
              <dd className="font-bold text-[#202020] mt-0.5">
                {ans.furnishing}
              </dd>
            </div>
          </dl>

          <div className="p-3.5 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] space-y-2">
            <p className="text-xs font-semibold text-[#737373]">
              Required Facilities ({ans.requiredFacilities.length})
            </p>
            <div className="flex flex-wrap gap-1.5">
              {ans.requiredFacilities.length === 0 ? (
                <span className="text-xs text-[#737373]">
                  No specific facility requirements selected.
                </span>
              ) : (
                ans.requiredFacilities.map((key) => (
                  <Badge key={key} variant="neutral">
                    {getFacilityLabel(key)}
                  </Badge>
                ))
              )}
            </div>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSave} noValidate className="space-y-5">
          {/* Preferred Locations */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#202020]">
              Preferred Phnom Penh Locations (Select 1+)
            </legend>
            <div className="flex flex-wrap gap-2">
              {PHNOM_PENH_DISTRICT_OPTIONS.map((dist) => {
                const active = districts.includes(dist.value);
                return (
                  <button
                    key={dist.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      toggleItem(districts, dist.value, setDistricts)
                    }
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
          </fieldset>

          {/* Budget Range + Presets */}
          <div className="space-y-2.5">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
              <div className="space-y-1">
                <label
                  htmlFor="acc-budget-min"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Min Budget ($ USD/mo)
                </label>
                <input
                  id="acc-budget-min"
                  type="number"
                  min={50}
                  max={2000}
                  step={5}
                  value={budgetMin}
                  onChange={(e) => {
                    setBudgetMin(Number(e.target.value));
                    setErrorMsg(null);
                  }}
                  className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="acc-budget-max"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Max Budget ($ USD/mo)
                </label>
                <input
                  id="acc-budget-max"
                  type="number"
                  min={50}
                  max={2500}
                  step={5}
                  value={budgetMax}
                  onChange={(e) => {
                    setBudgetMax(Number(e.target.value));
                    setErrorMsg(null);
                  }}
                  className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm font-semibold text-[#202020] focus:outline-none focus:border-[#242424]"
                />
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="acc-room-type"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Preferred Room Type
                </label>
                <select
                  id="acc-room-type"
                  value={roomType}
                  onChange={(e) =>
                    setRoomType(e.target.value as PreferredRoomTypeOption)
                  }
                  className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                >
                  {ROOM_TYPE_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label
                  htmlFor="acc-move-in"
                  className="block text-xs font-bold text-[#202020]"
                >
                  Target Move-In Date
                </label>
                <input
                  id="acc-move-in"
                  type="date"
                  value={moveInDate}
                  onChange={(e) => {
                    setMoveInDate(e.target.value);
                    setErrorMsg(null);
                  }}
                  className="w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] border-[#D6D3C9] px-3 text-sm text-[#202020] focus:outline-none focus:border-[#242424]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {BUDGET_PRESETS.map((preset) => (
                <button
                  key={preset.id}
                  type="button"
                  onClick={() => {
                    setBudgetMin(preset.min);
                    setBudgetMax(preset.max);
                    setErrorMsg(null);
                  }}
                  className="px-2.5 py-1 rounded-full text-[11px] font-semibold bg-[#F8F7F2] border border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020] cursor-pointer"
                >
                  {preset.label}
                </button>
              ))}
            </div>
          </div>

          {/* Accommodation Type Multi-Select */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#202020]">
              Accommodation Type (Select 1+)
            </legend>
            <div className="flex flex-wrap gap-2">
              {ACCOMMODATION_STYLE_OPTIONS.map((opt) => {
                const active = accommodationTypes.includes(opt.value);
                return (
                  <button
                    key={opt.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      toggleItem(
                        accommodationTypes,
                        opt.value,
                        setAccommodationTypes
                      )
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#A8C7FA] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    {opt.value}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {/* Furnishing */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#202020]">
              Furnishing Preference
            </legend>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {FURNISHING_OPTIONS.map((opt) => {
                const selected = furnishing === opt.value;
                return (
                  <label
                    key={opt.value}
                    className={`p-3 rounded-xl border text-xs font-bold cursor-pointer transition-all flex items-center gap-2 ${
                      selected
                        ? 'bg-[#FFD166] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#202020] hover:border-[#242424]'
                    }`}
                  >
                    <input
                      type="radio"
                      name="profile-furnishing"
                      value={opt.value}
                      checked={selected}
                      onChange={() => setFurnishing(opt.value)}
                      className="accent-[#242424]"
                    />
                    <span>{opt.label}</span>
                  </label>
                );
              })}
            </div>
          </fieldset>

          {/* Required Facilities */}
          <fieldset className="space-y-2">
            <legend className="text-sm font-semibold text-[#202020]">
              Required Facilities
            </legend>
            <div className="flex flex-wrap gap-2">
              {FACILITY_OPTIONS.map((fac) => {
                const active = facilities.includes(fac.value);
                return (
                  <button
                    key={fac.value}
                    type="button"
                    aria-pressed={active}
                    onClick={() =>
                      toggleItem(facilities, fac.value, setFacilities)
                    }
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                      active
                        ? 'bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#E5E3DA] text-[#737373] hover:border-[#242424] hover:text-[#202020]'
                    }`}
                  >
                    {fac.label}
                  </button>
                );
              })}
            </div>
          </fieldset>

          {errorMsg && (
            <div
              role="alert"
              className="p-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-center gap-2"
            >
              <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{errorMsg}</span>
            </div>
          )}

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
              <span>Save Accommodation Preferences</span>
            </Button>
          </div>
        </form>
      )}
    </Card>
  );
}
