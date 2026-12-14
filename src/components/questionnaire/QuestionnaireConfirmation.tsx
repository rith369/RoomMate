import {
  ArrowRight,
  CheckCircle2,
  Home,
  MapPin,
  Pencil,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  getFacilityLabel,
  getRoommateTraitLabel,
} from '../../data/questionnaireOptions';
import type { LifestyleQuestionnaireAnswers } from '../../types';
import { Badge, Button, Card } from '../ui';
import type { QuestionnaireStepNumber } from './QuestionnaireProgress';

interface QuestionnaireConfirmationProps {
  fullName: string;
  answers: LifestyleQuestionnaireAnswers;
  onEditStep: (step: QuestionnaireStepNumber) => void;
  onContinueToFindRoom: () => void;
}

export function QuestionnaireConfirmation({
  fullName,
  answers,
  onEditStep,
  onContinueToFindRoom,
}: QuestionnaireConfirmationProps) {
  return (
    <div className="space-y-6">
      {/* Confirmation Hero Banner */}
      <Card variant="tinted-lime" padding="lg">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="space-y-2.5 max-w-2xl">
            <Badge variant="highlight" brutal>
              <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
              Preferences Saved in LocalStorage
            </Badge>
            <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
              You&apos;re all set, {fullName}!
            </h1>
            <p className="text-sm sm:text-base text-[#202020]/80 leading-relaxed">
              Your personal profile, housing criteria, lifestyle habits, and roommate
              expectations are saved. RoomMate will use these answers to rank matching
              rooms and calculate roommate compatibility scores.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <Button
              variant="brutal-outline"
              size="md"
              onClick={() => onEditStep(1)}
            >
              <Pencil className="h-4 w-4" aria-hidden="true" />
              Edit Answers
            </Button>
            <Button
              variant="primary"
              size="lg"
              onClick={onContinueToFindRoom}
            >
              <span>Continue to Find a Room</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Card>

      {/* 4 Section Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Step 1 Summary */}
        <Card variant="clean" padding="md" className="space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E5E3DA]">
            <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <MapPin className="h-4 w-4" aria-hidden="true" />
              1. Personal Information
            </h2>
            <button
              type="button"
              onClick={() => onEditStep(1)}
              className="text-xs font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Gender &amp; Age</dt>
              <dd className="font-semibold text-[#202020] text-right">
                {answers.gender} &middot; {answers.age} yrs
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">From</dt>
              <dd className="font-semibold text-[#202020] text-right">
                {answers.hometown}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Role &amp; Organization</dt>
              <dd className="font-semibold text-[#202020] text-right">
                {answers.occupationStatus} &middot; {answers.institutionOrEmployer}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Target Move-In</dt>
              <dd className="font-semibold text-[#202020]">{answers.moveInDate}</dd>
            </div>
            <div>
              <dt className="text-[#737373] mb-1.5">Preferred Districts</dt>
              <dd className="flex flex-wrap gap-1.5">
                {answers.preferredDistricts.map((district) => (
                  <Badge key={district} variant="blue">
                    {district}
                  </Badge>
                ))}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Step 2 Summary */}
        <Card variant="clean" padding="md" className="space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E5E3DA]">
            <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <Home className="h-4 w-4" aria-hidden="true" />
              2. Accommodation Preferences
            </h2>
            <button
              type="button"
              onClick={() => onEditStep(2)}
              className="text-xs font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Monthly Budget</dt>
              <dd className="font-bold text-[#202020]">
                ${answers.budgetMinUsd} &ndash; ${answers.budgetMaxUsd} USD/mo
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Room &amp; Furnishing</dt>
              <dd className="font-semibold text-[#202020] text-right">
                {answers.preferredRoomType} &middot; {answers.furnishing}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Styles</dt>
              <dd className="font-semibold text-[#202020] text-right">
                {answers.accommodationTypes.join(', ')}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373] mb-1.5">Must-Have Facilities</dt>
              <dd className="flex flex-wrap gap-1.5">
                {answers.requiredFacilities.length > 0 ? (
                  answers.requiredFacilities.map((fac) => (
                    <Badge key={fac} variant="neutral">
                      {getFacilityLabel(fac)}
                    </Badge>
                  ))
                ) : (
                  <span className="text-[#737373]">None specified</span>
                )}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Step 3 Summary */}
        <Card variant="clean" padding="md" className="space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E5E3DA]">
            <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              3. Lifestyle Habits
            </h2>
            <button
              type="button"
              onClick={() => onEditStep(3)}
              className="text-xs font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="grid grid-cols-2 gap-2.5 text-xs">
            <div>
              <dt className="text-[#737373]">Cleanliness</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.cleanliness}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Sleep Schedule</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.sleepSchedule}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Smoking</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.smoking}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Study / Work</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.studyHabit}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Social Style</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.socialHabit}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373]">Pets</dt>
              <dd className="font-semibold text-[#202020] mt-0.5">
                {answers.petPreference}
              </dd>
            </div>
          </dl>
        </Card>

        {/* Step 4 Summary */}
        <Card variant="clean" padding="md" className="space-y-3">
          <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-[#E5E3DA]">
            <h2 className="text-base font-display font-bold text-[#202020] flex items-center gap-2">
              <Users className="h-4 w-4" aria-hidden="true" />
              4. Roommate Preferences
            </h2>
            <button
              type="button"
              onClick={() => onEditStep(4)}
              className="text-xs font-semibold text-[#202020] underline underline-offset-4 hover:text-[#737373] cursor-pointer"
            >
              Edit
            </button>
          </div>
          <dl className="space-y-2 text-xs">
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Match Preference</dt>
              <dd className="font-semibold text-[#202020]">
                {answers.preferredRoommateGender}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Household Vibe</dt>
              <dd className="font-semibold text-[#202020]">
                {answers.preferredHouseholdVibe}
              </dd>
            </div>
            <div className="flex justify-between gap-3">
              <dt className="text-[#737373]">Guest Policy</dt>
              <dd className="font-semibold text-[#202020]">
                {answers.preferredGuestPolicy}
              </dd>
            </div>
            <div>
              <dt className="text-[#737373] mb-1.5">Preferred Traits</dt>
              <dd className="flex flex-wrap gap-1.5">
                {answers.preferredRoommateTraits.map((trait) => (
                  <Badge key={trait} variant="lime">
                    {getRoommateTraitLabel(trait)}
                  </Badge>
                ))}
              </dd>
            </div>
            {answers.additionalExpectations && (
              <div className="pt-1 border-t border-[#E5E3DA]">
                <dt className="text-[#737373]">Notes</dt>
                <dd className="text-[#202020] mt-0.5 italic">
                  &ldquo;{answers.additionalExpectations}&rdquo;
                </dd>
              </div>
            )}
          </dl>
        </Card>
      </div>
    </div>
  );
}
