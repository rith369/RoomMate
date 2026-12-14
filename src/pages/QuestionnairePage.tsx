import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  LogOut,
  X,
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { RoomMateLogo } from '../assets/brand/RoomMateLogo';
import {
  QuestionnaireConfirmation,
} from '../components/questionnaire/QuestionnaireConfirmation';
import {
  QuestionnaireProgress,
  type QuestionnaireStepNumber,
} from '../components/questionnaire/QuestionnaireProgress';
import {
  StepAccommodationPrefs,
  type Step2Errors,
} from '../components/questionnaire/StepAccommodationPrefs';
import {
  StepLifestylePrefs,
  type Step3Errors,
} from '../components/questionnaire/StepLifestylePrefs';
import {
  StepPersonalInfo,
  type Step1Errors,
} from '../components/questionnaire/StepPersonalInfo';
import {
  StepRoommatePrefs,
  type Step4Errors,
} from '../components/questionnaire/StepRoommatePrefs';
import { Avatar, Badge, Button, Card } from '../components/ui';
import {
  answersToDraft,
  createBlankQuestionnaireDraft,
} from '../data/questionnaireOptions';
import { useAuth } from '../hooks/useAuth';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type {
  LifestyleQuestionnaireAnswers,
  QuestionnaireDraft,
} from '../types';

const DRAFTS_STORAGE_KEY = 'roommate_questionnaire_drafts_v1';

interface StoredDraftEntry {
  step: QuestionnaireStepNumber;
  highestUnlocked: QuestionnaireStepNumber;
  draft: QuestionnaireDraft;
}

const STEP_META: Record<
  QuestionnaireStepNumber,
  { title: string; subtitle: string }
> = {
  1: {
    title: 'Personal Information',
    subtitle:
      'Tell us where you study or work, which Phnom Penh districts you prefer, and when you plan to move in.',
  },
  2: {
    title: 'Accommodation Preferences',
    subtitle:
      'Set your monthly USD budget, preferred room style, and essential building facilities.',
  },
  3: {
    title: 'Lifestyle Preferences',
    subtitle:
      'Share your daily routine and household habits so we can match compatible living spaces.',
  },
  4: {
    title: 'Roommate Preferences',
    subtitle:
      'Describe the roommate traits, household vibe, and guest expectations that matter most to you.',
  },
};

export function QuestionnairePage() {
  const {
    currentUser,
    statusBanner,
    clearStatusBanner,
    saveQuestionnaireAnswers,
    logout,
  } = useAuth();
  const navigate = useNavigate();

  const [storedDrafts, setStoredDrafts] = useLocalStorage<
    Record<string, StoredDraftEntry>
  >(DRAFTS_STORAGE_KEY, {});

  const existingEntry = storedDrafts[currentUser.id];
  const hasSavedAnswers =
    currentUser.questionnaireCompleted ||
    Boolean(currentUser.questionnaireAnswers.updatedAt);

  const initialDraft: QuestionnaireDraft = existingEntry
    ? { ...createBlankQuestionnaireDraft(), ...existingEntry.draft }
    : hasSavedAnswers
      ? answersToDraft(currentUser.questionnaireAnswers)
      : createBlankQuestionnaireDraft();

  const initialStep: QuestionnaireStepNumber = existingEntry?.step ?? 1;
  const initialUnlocked: QuestionnaireStepNumber = hasSavedAnswers
    ? 4
    : (existingEntry?.highestUnlocked ?? 1);

  const [draft, setDraft] = useState<QuestionnaireDraft>(initialDraft);
  const [currentStep, setCurrentStep] =
    useState<QuestionnaireStepNumber>(initialStep);
  const [highestUnlocked, setHighestUnlocked] =
    useState<QuestionnaireStepNumber>(initialUnlocked);
  const [isConfirmed, setIsConfirmed] = useState<boolean>(false);
  const [savedSnapshot, setSavedSnapshot] =
    useState<LifestyleQuestionnaireAnswers | null>(null);

  const [step1Errors, setStep1Errors] = useState<Step1Errors>({});
  const [step2Errors, setStep2Errors] = useState<Step2Errors>({});
  const [step3Errors, setStep3Errors] = useState<Step3Errors>({});
  const [step4Errors, setStep4Errors] = useState<Step4Errors>({});
  const [validationBanner, setValidationBanner] = useState<string | null>(null);

  const stepHeadingRef = useRef<HTMLHeadingElement>(null);

  // Sync draft state if user switches accounts while on questionnaire
  useEffect(() => {
    const entry = storedDrafts[currentUser.id];
    const userHasSaved =
      currentUser.questionnaireCompleted ||
      Boolean(currentUser.questionnaireAnswers.updatedAt);

    if (entry) {
      setDraft({ ...createBlankQuestionnaireDraft(), ...entry.draft });
      setCurrentStep(entry.step);
      setHighestUnlocked(userHasSaved ? 4 : entry.highestUnlocked);
    } else if (userHasSaved) {
      setDraft(answersToDraft(currentUser.questionnaireAnswers));
      setCurrentStep(1);
      setHighestUnlocked(4);
    } else {
      setDraft(createBlankQuestionnaireDraft());
      setCurrentStep(1);
      setHighestUnlocked(1);
    }
    setIsConfirmed(false);
    setValidationBanner(null);
  }, [currentUser.id]);

  // Auto-persist in-progress wizard state to LocalStorage
  useEffect(() => {
    if (isConfirmed) return;
    setStoredDrafts((prev) => ({
      ...prev,
      [currentUser.id]: {
        step: currentStep,
        highestUnlocked,
        draft,
      },
    }));
  }, [currentUser.id, currentStep, highestUnlocked, draft, isConfirmed, setStoredDrafts]);

  const focusStepTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    requestAnimationFrame(() => {
      stepHeadingRef.current?.focus();
    });
  };

  const updateDraft = <K extends keyof QuestionnaireDraft>(
    key: K,
    value: QuestionnaireDraft[K]
  ) => {
    setDraft((prev) => ({ ...prev, [key]: value }));
    if (validationBanner) setValidationBanner(null);
  };

  const validateStep1 = (): boolean => {
    const errs: Step1Errors = {};
    if (!draft.gender) {
      errs.gender = 'Please select your gender.';
    }
    const parsedAge = Number(draft.age);
    if (
      !draft.age.trim() ||
      !Number.isInteger(parsedAge) ||
      parsedAge < 16 ||
      parsedAge > 99
    ) {
      errs.age = 'Please enter a valid age between 16 and 99.';
    }
    if (draft.hometown.trim().length < 2) {
      errs.hometown =
        'Please enter where you are from (province, city, or country).';
    }
    if (!draft.occupationStatus) {
      errs.occupationStatus = 'Please select your current student or work status.';
    }
    if (!draft.institutionOrEmployer.trim()) {
      errs.institutionOrEmployer =
        'Please enter your university or current occupation.';
    }
    if (draft.preferredDistricts.length === 0) {
      errs.preferredDistricts =
        'Please select at least 1 preferred Phnom Penh location.';
    }
    if (!draft.moveInDate) {
      errs.moveInDate = 'Please choose your target move-in date.';
    }
    setStep1Errors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep2 = (): boolean => {
    const errs: Step2Errors = {};
    if (
      !draft.budgetMinUsd ||
      !draft.budgetMaxUsd ||
      draft.budgetMinUsd < 50 ||
      draft.budgetMaxUsd < draft.budgetMinUsd
    ) {
      errs.budget =
        'Please enter a valid USD monthly budget range (minimum $50, max >= min).';
    }
    if (!draft.preferredRoomType) {
      errs.preferredRoomType = 'Please choose your preferred room type.';
    }
    if (draft.accommodationTypes.length === 0) {
      errs.accommodationTypes =
        'Please select at least 1 preferred accommodation style.';
    }
    if (!draft.furnishing) {
      errs.furnishing = 'Please choose your furnishing preference.';
    }
    setStep2Errors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep3 = (): boolean => {
    const errs: Step3Errors = {};
    if (!draft.cleanliness) {
      errs.cleanliness = 'Please select your cleanliness habit.';
    }
    if (!draft.sleepSchedule) {
      errs.sleepSchedule = 'Please select your usual sleeping schedule.';
    }
    if (!draft.smoking) {
      errs.smoking = 'Please select your smoking preference.';
    }
    if (!draft.studyHabit) {
      errs.studyHabit = 'Please select your study or work habit.';
    }
    if (!draft.socialHabit) {
      errs.socialHabit = 'Please select your home social style.';
    }
    if (!draft.petPreference) {
      errs.petPreference = 'Please select your pet preference.';
    }
    setStep3Errors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateStep4 = (): boolean => {
    const errs: Step4Errors = {};
    if (!draft.preferredRoommateGender) {
      errs.preferredRoommateGender =
        'Please select who you prefer to match with.';
    }
    if (draft.preferredRoommateTraits.length === 0) {
      errs.preferredRoommateTraits =
        'Please select at least 1 roommate characteristic.';
    }
    if (!draft.preferredHouseholdVibe) {
      errs.preferredHouseholdVibe =
        'Please select your preferred household lifestyle.';
    }
    if (!draft.preferredGuestPolicy) {
      errs.preferredGuestPolicy = 'Please select a guest & visitor policy.';
    }
    setStep4Errors(errs);
    return Object.keys(errs).length === 0;
  };

  const validateCurrentStep = (step: QuestionnaireStepNumber): boolean => {
    switch (step) {
      case 1:
        return validateStep1();
      case 2:
        return validateStep2();
      case 3:
        return validateStep3();
      case 4:
        return validateStep4();
    }
  };

  const handleNext = () => {
    const valid = validateCurrentStep(currentStep);
    if (!valid) {
      setValidationBanner(
        'Please complete the highlighted required questions before continuing.'
      );
      return;
    }

    setValidationBanner(null);

    if (currentStep < 4) {
      const nextStep = (currentStep + 1) as QuestionnaireStepNumber;
      setCurrentStep(nextStep);
      setHighestUnlocked((prev) => (nextStep > prev ? nextStep : prev));
      focusStepTop();
      return;
    }

    // Finalize & persist answers in LocalStorage
    const finalized: LifestyleQuestionnaireAnswers = {
      gender: draft.gender || 'Prefer not to say',
      age: Number(draft.age) || 21,
      hometown: draft.hometown.trim(),
      occupationStatus: draft.occupationStatus || 'University Student',
      institutionOrEmployer: draft.institutionOrEmployer.trim(),
      preferredDistricts: draft.preferredDistricts,
      moveInDate: draft.moveInDate,
      budgetMinUsd: draft.budgetMinUsd,
      budgetMaxUsd: draft.budgetMaxUsd,
      preferredRoomType: draft.preferredRoomType || 'Private Room',
      accommodationTypes: draft.accommodationTypes,
      requiredFacilities: draft.requiredFacilities,
      furnishing: draft.furnishing || 'Fully Furnished',
      cleanliness: draft.cleanliness || 'Balanced',
      sleepSchedule: draft.sleepSchedule || 'Regular (11:30 PM - 7:30 AM)',
      smoking: draft.smoking || 'Non-Smoker',
      studyHabit: draft.studyHabit || 'Quiet Home Focus',
      socialHabit: draft.socialHabit || 'Friendly & Balanced',
      petPreference: draft.petPreference || 'No Pets',
      preferredRoommateGender: draft.preferredRoommateGender || 'Any gender',
      preferredRoommateTraits: draft.preferredRoommateTraits,
      preferredHouseholdVibe:
        draft.preferredHouseholdVibe || 'Occasional Hangouts',
      preferredGuestPolicy:
        draft.preferredGuestPolicy || 'Daytime Friends Welcome',
      additionalExpectations: draft.additionalExpectations.trim(),
      updatedAt: new Date().toISOString(),
    };

    saveQuestionnaireAnswers(finalized);
    setSavedSnapshot(finalized);
    setStoredDrafts((prev) => {
      const next = { ...prev };
      delete next[currentUser.id];
      return next;
    });
    setIsConfirmed(true);
    focusStepTop();
  };

  const handleBack = () => {
    setValidationBanner(null);
    if (currentStep > 1) {
      setCurrentStep((prev) => (prev - 1) as QuestionnaireStepNumber);
      focusStepTop();
    }
  };

  const handleSelectStepFromBar = (step: QuestionnaireStepNumber) => {
    if (step > currentStep && !validateCurrentStep(currentStep)) {
      setValidationBanner(
        'Please complete the current step before jumping forward.'
      );
      return;
    }
    setValidationBanner(null);
    setCurrentStep(step);
    focusStepTop();
  };

  const handleEditFromConfirmation = (step: QuestionnaireStepNumber) => {
    setIsConfirmed(false);
    setCurrentStep(step);
    setHighestUnlocked(4);
    focusStepTop();
  };

  const handleLogout = () => {
    logout();
    navigate('/login', {
      replace: true,
      state: { notice: 'You have been logged out safely.' },
    });
  };

  return (
    <div className="min-h-dvh bg-[#F8F7F2] text-[#202020] flex flex-col">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-[#E5E3DA] bg-[#FFFFFF]/90 backdrop-blur-md">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <RoomMateLogo
            to={currentUser.questionnaireCompleted ? '/find-room' : undefined}
            size="sm"
          />

          <div className="flex items-center gap-2.5">
            {currentUser.questionnaireCompleted && !isConfirmed && (
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate('/find-room')}
              >
                Back to App
              </Button>
            )}

            <div className="hidden sm:flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#F8F7F2] border border-[#E5E3DA] text-xs font-semibold text-[#202020]">
              <Avatar
                src={currentUser.avatarUrl}
                alt={currentUser.fullName}
                fullName={currentUser.fullName}
                size="sm"
                verified={currentUser.verifiedId}
                brutal={false}
              />
              <span>{currentUser.fullName}</span>
            </div>

            <Button variant="ghost" size="sm" onClick={handleLogout}>
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Log Out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-6 sm:py-10 space-y-6">
        {statusBanner && (
          <div
            role="status"
            className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#B9E769]/35 border-2 border-[#242424] shadow-[2px_2px_0px_#242424] text-sm font-medium text-[#202020]"
          >
            <span className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{statusBanner}</span>
            </span>
            <button
              type="button"
              onClick={clearStatusBanner}
              aria-label="Dismiss notification"
              className="p-1 rounded-lg hover:bg-[#202020]/10 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {isConfirmed && savedSnapshot ? (
          <div ref={stepHeadingRef} tabIndex={-1} className="outline-none">
            <QuestionnaireConfirmation
              fullName={currentUser.fullName}
              answers={savedSnapshot}
              onEditStep={handleEditFromConfirmation}
              onContinueToFindRoom={() =>
                navigate('/find-room', { replace: true })
              }
            />
          </div>
        ) : (
          <>
            {/* Intro + Progress */}
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
                    Lifestyle &amp; Preference Questionnaire
                  </p>
                  <h1
                    ref={stepHeadingRef}
                    tabIndex={-1}
                    className="text-2xl sm:text-3xl font-display font-bold text-[#202020] mt-0.5 outline-none"
                  >
                    {STEP_META[currentStep].title}
                  </h1>
                </div>
                {currentUser.questionnaireCompleted && (
                  <Badge variant="blue">Editing Saved Preferences</Badge>
                )}
              </div>

              <p className="text-sm text-[#737373]">
                {STEP_META[currentStep].subtitle}
              </p>

              <QuestionnaireProgress
                currentStep={currentStep}
                highestUnlockedStep={highestUnlocked}
                onSelectStep={handleSelectStepFromBar}
              />
            </div>

            {validationBanner && (
              <div
                role="alert"
                className="p-3.5 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-sm font-medium flex items-start gap-2.5"
              >
                <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{validationBanner}</span>
              </div>
            )}

            {/* Active Step Card */}
            <Card variant="featured" padding="lg">
              {currentStep === 1 && (
                <StepPersonalInfo
                  draft={draft}
                  errors={step1Errors}
                  onUpdate={updateDraft}
                  onClearError={(field) =>
                    setStep1Errors((prev) => ({ ...prev, [field]: undefined }))
                  }
                />
              )}

              {currentStep === 2 && (
                <StepAccommodationPrefs
                  draft={draft}
                  errors={step2Errors}
                  onUpdate={updateDraft}
                  onClearError={(field) =>
                    setStep2Errors((prev) => ({ ...prev, [field]: undefined }))
                  }
                />
              )}

              {currentStep === 3 && (
                <StepLifestylePrefs
                  draft={draft}
                  errors={step3Errors}
                  onUpdate={updateDraft}
                  onClearError={(field) =>
                    setStep3Errors((prev) => ({ ...prev, [field]: undefined }))
                  }
                />
              )}

              {currentStep === 4 && (
                <StepRoommatePrefs
                  draft={draft}
                  errors={step4Errors}
                  onUpdate={updateDraft}
                  onClearError={(field) =>
                    setStep4Errors((prev) => ({ ...prev, [field]: undefined }))
                  }
                />
              )}

              {/* Step Footer Navigation (Back / Next) */}
              <div className="mt-8 pt-5 border-t border-[#E5E3DA] flex flex-wrap items-center justify-between gap-3">
                {currentStep > 1 ? (
                  <Button variant="outline" size="md" onClick={handleBack}>
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Back</span>
                  </Button>
                ) : currentUser.questionnaireCompleted ? (
                  <Button
                    variant="outline"
                    size="md"
                    onClick={() => navigate('/find-room')}
                  >
                    <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                    <span>Cancel &amp; Return</span>
                  </Button>
                ) : (
                  <span className="text-xs text-[#737373]">
                    Required questions are marked with *
                  </span>
                )}

                <Button variant="primary" size="lg" onClick={handleNext}>
                  <span>
                    {currentStep === 4 ? 'Complete Questionnaire' : 'Next'}
                  </span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </div>
            </Card>
          </>
        )}
      </main>
    </div>
  );
}
