import { useId, type InputHTMLAttributes, type ReactNode, type Ref } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  ref?: Ref<HTMLInputElement>;
  label: string;
  helperText?: string;
  errorText?: string;
  trailingElement?: ReactNode;
}

export function Input({
  ref,
  label,
  helperText,
  errorText,
  trailingElement,
  id,
  className = '',
  required,
  ...rest
}: InputProps) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const descriptionId = `${inputId}-desc`;
  const hasDescription = Boolean(helperText || errorText);

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        className="block text-sm font-semibold text-[#202020]"
      >
        {label}
        {required && (
          <span className="text-red-700 ml-0.5" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          required={required}
          aria-describedby={hasDescription ? descriptionId : undefined}
          aria-invalid={errorText ? 'true' : undefined}
          className={`w-full h-11 rounded-xl bg-[#FFFFFF] border-[1.5px] px-3.5 text-sm text-[#202020] placeholder:text-[#737373]/75 transition-all duration-150 focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424] ${
            errorText ? 'border-red-600' : 'border-[#D6D3C9]'
          } ${trailingElement ? 'pr-11' : ''} ${className}`}
          {...rest}
        />
        {trailingElement && (
          <div className="absolute inset-y-0 right-1.5 flex items-center">
            {trailingElement}
          </div>
        )}
      </div>
      {errorText ? (
        <p id={descriptionId} className="text-xs font-medium text-red-700">
          {errorText}
        </p>
      ) : helperText ? (
        <p id={descriptionId} className="text-xs text-[#737373]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}
