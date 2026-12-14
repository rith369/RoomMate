import { useId } from 'react';
import { Check } from 'lucide-react';
import type { OptionItem } from '../../data/questionnaireOptions';
import { QuestionnaireIcon } from './QuestionnaireIcons';

interface SingleChoiceCardsProps<T extends string> {
  legend: string;
  name: string;
  options: OptionItem<T>[];
  value: T | '';
  onChange: (value: T) => void;
  required?: boolean;
  columnsClass?: string;
  errorText?: string;
}

export function SingleChoiceCards<T extends string>({
  legend,
  name,
  options,
  value,
  onChange,
  required = true,
  columnsClass = 'grid-cols-1 sm:grid-cols-3',
  errorText,
}: SingleChoiceCardsProps<T>) {
  const errorId = useId();

  return (
    <fieldset
      aria-invalid={errorText ? 'true' : undefined}
      aria-describedby={errorText ? errorId : undefined}
      className="space-y-2.5"
    >
      <legend className="text-sm font-semibold text-[#202020]">
        {legend}
        {required && (
          <span className="text-red-700 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </legend>

      <div className={`grid ${columnsClass} gap-2.5`}>
        {options.map((opt) => {
          const isSelected = value === opt.value;
          return (
            <label
              key={opt.value}
              className={`relative flex items-start gap-3 p-3.5 rounded-2xl cursor-pointer transition-all duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#242424] ${
                isSelected
                  ? 'bg-[#B9E769]/30 border-2 border-[#242424] shadow-[3px_3px_0px_#242424]'
                  : 'bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] hover:bg-[#F8F7F2]'
              }`}
            >
              <input
                type="radio"
                name={name}
                value={opt.value}
                checked={isSelected}
                onChange={() => onChange(opt.value)}
                className="sr-only"
              />
              <span
                className={`h-9 w-9 rounded-xl flex items-center justify-center shrink-0 border ${
                  isSelected
                    ? 'bg-[#B9E769] border-[#242424]'
                    : 'bg-[#F8F7F2] border-[#E5E3DA]'
                }`}
              >
                <QuestionnaireIcon
                  name={opt.icon}
                  className="h-4 w-4 text-[#202020]"
                />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-bold text-[#202020] leading-snug">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="block text-xs text-[#737373] mt-0.5 leading-snug">
                    {opt.description}
                  </span>
                )}
              </span>
              {isSelected && (
                <span className="h-5 w-5 rounded-full bg-[#B9E769] border border-[#242424] flex items-center justify-center shrink-0">
                  <Check className="h-3 w-3 text-[#202020]" aria-hidden="true" />
                </span>
              )}
            </label>
          );
        })}
      </div>

      {errorText && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-700">
          {errorText}
        </p>
      )}
    </fieldset>
  );
}

interface MultiChoiceCardsProps<T extends string> {
  legend: string;
  helperText?: string;
  options: OptionItem<T>[];
  values: T[];
  onChange: (nextValues: T[]) => void;
  required?: boolean;
  columnsClass?: string;
  errorText?: string;
}

export function MultiChoiceCards<T extends string>({
  legend,
  helperText = 'Select all that apply',
  options,
  values,
  onChange,
  required = false,
  columnsClass = 'grid-cols-1 sm:grid-cols-2',
  errorText,
}: MultiChoiceCardsProps<T>) {
  const errorId = useId();

  const toggleValue = (val: T) => {
    if (values.includes(val)) {
      onChange(values.filter((item) => item !== val));
    } else {
      onChange([...values, val]);
    }
  };

  return (
    <fieldset
      aria-invalid={errorText ? 'true' : undefined}
      aria-describedby={errorText ? errorId : undefined}
      className="space-y-2.5"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <legend className="text-sm font-semibold text-[#202020]">
          {legend}
          {required && (
            <span className="text-red-700 ml-0.5" aria-hidden="true">
              *
            </span>
          )}
        </legend>
        <span className="text-xs font-medium text-[#737373]">{helperText}</span>
      </div>

      <div className={`grid ${columnsClass} gap-2.5`}>
        {options.map((opt) => {
          const isSelected = values.includes(opt.value);
          return (
            <label
              key={opt.value}
              className={`relative flex items-start gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-150 has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-[#242424] ${
                isSelected
                  ? 'bg-[#A8C7FA]/30 border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                  : 'bg-[#FFFFFF] border border-[#E5E3DA] hover:border-[#242424] hover:bg-[#F8F7F2]'
              }`}
            >
              <input
                type="checkbox"
                value={opt.value}
                checked={isSelected}
                onChange={() => toggleValue(opt.value)}
                className="sr-only"
              />
              <span
                className={`h-8 w-8 rounded-xl flex items-center justify-center shrink-0 border ${
                  isSelected
                    ? 'bg-[#A8C7FA] border-[#242424]'
                    : 'bg-[#F8F7F2] border-[#E5E3DA]'
                }`}
              >
                <QuestionnaireIcon
                  name={opt.icon}
                  className="h-4 w-4 text-[#202020]"
                />
              </span>
              <span className="flex-1 min-w-0">
                <span className="block text-sm font-semibold text-[#202020] leading-snug">
                  {opt.label}
                </span>
                {opt.description && (
                  <span className="block text-xs text-[#737373] mt-0.5 leading-snug">
                    {opt.description}
                  </span>
                )}
              </span>
              <span
                aria-hidden="true"
                className={`h-5 w-5 rounded-md border flex items-center justify-center shrink-0 mt-0.5 ${
                  isSelected
                    ? 'bg-[#202020] border-[#202020] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] border-[#D6D3C9]'
                }`}
              >
                {isSelected && <Check className="h-3.5 w-3.5" />}
              </span>
            </label>
          );
        })}
      </div>

      {errorText && (
        <p id={errorId} role="alert" className="text-xs font-medium text-red-700">
          {errorText}
        </p>
      )}
    </fieldset>
  );
}
