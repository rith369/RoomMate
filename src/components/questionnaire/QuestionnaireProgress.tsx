import { Check } from 'lucide-react';
import { Badge } from '../ui';

export type QuestionnaireStepNumber = 1 | 2 | 3 | 4;

interface StepMeta {
  step: QuestionnaireStepNumber;
  shortTitle: string;
}

const STEPS: StepMeta[] = [
  { step: 1, shortTitle: 'Personal Info' },
  { step: 2, shortTitle: 'Accommodation' },
  { step: 3, shortTitle: 'Lifestyle' },
  { step: 4, shortTitle: 'Roommate' },
];

interface QuestionnaireProgressProps {
  currentStep: QuestionnaireStepNumber;
  highestUnlockedStep: QuestionnaireStepNumber;
  onSelectStep: (step: QuestionnaireStepNumber) => void;
}

export function QuestionnaireProgress({
  currentStep,
  highestUnlockedStep,
  onSelectStep,
}: QuestionnaireProgressProps) {
  const percent = currentStep * 25;

  return (
    <nav aria-label="Questionnaire progress" className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Badge variant="lime" brutal>
            Step {currentStep} of 4
          </Badge>
          <span className="text-xs font-semibold text-[#737373]">
            {percent}% Complete
          </span>
        </div>
        <span className="text-xs text-[#737373]">
          Answers saved automatically in LocalStorage
        </span>
      </div>

      {/* Progress Bar */}
      <div
        className="h-3 w-full rounded-full bg-[#FFFFFF] border-2 border-[#242424] overflow-hidden"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`Step ${currentStep} of 4`}
      >
        <div
          className="h-full bg-[#B9E769] border-r-2 border-[#242424] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      {/* Step Pills */}
      <ol className="grid grid-cols-2 sm:grid-cols-4 gap-2">
        {STEPS.map((item) => {
          const isCurrent = item.step === currentStep;
          const isCompleted = item.step < currentStep;
          const isClickable = item.step <= highestUnlockedStep && !isCurrent;

          return (
            <li key={item.step}>
              <button
                type="button"
                disabled={!isClickable && !isCurrent}
                aria-current={isCurrent ? 'step' : undefined}
                onClick={() => {
                  if (isClickable) onSelectStep(item.step);
                }}
                className={`w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold transition-all text-left ${
                  isCurrent
                    ? 'bg-[#FFD166] text-[#202020] border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                    : isCompleted
                      ? 'bg-[#B9E769]/35 text-[#202020] border border-[#242424] hover:bg-[#B9E769]/60 cursor-pointer'
                      : isClickable
                        ? 'bg-[#FFFFFF] text-[#202020] border border-[#242424]/40 hover:border-[#242424] cursor-pointer'
                        : 'bg-[#FFFFFF]/70 text-[#737373] border border-[#E5E3DA] cursor-default'
                }`}
              >
                <span
                  className={`h-5 w-5 rounded-full flex items-center justify-center text-[11px] font-bold shrink-0 border ${
                    isCurrent
                      ? 'bg-[#FFFFFF] border-[#242424] text-[#202020]'
                      : isCompleted
                        ? 'bg-[#B9E769] border-[#242424] text-[#202020]'
                        : 'bg-[#F8F7F2] border-[#D6D3C9] text-[#737373]'
                  }`}
                >
                  {isCompleted ? (
                    <Check className="h-3 w-3" aria-hidden="true" />
                  ) : (
                    item.step
                  )}
                </span>
                <span className="truncate">{item.shortTitle}</span>
              </button>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
