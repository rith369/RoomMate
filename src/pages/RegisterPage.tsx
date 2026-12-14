import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Eye,
  EyeOff,
  UserPlus,
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { RoomMateLogo } from '../assets/brand/RoomMateLogo';
import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { TermsModal } from '../components/auth/TermsModal';
import { Button, Card, Input } from '../components/ui';
import { useAuth } from '../hooks/useAuth';

interface RegisterErrors {
  fullName?: string;
  email?: string;
  password?: string;
  confirmPassword?: string;
  terms?: string;
}

export function RegisterPage() {
  const { registerAccount } = useAuth();
  const navigate = useNavigate();

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [agreeTerms, setAgreeTerms] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [termsOpen, setTermsOpen] = useState(false);

  const [errors, setErrors] = useState<RegisterErrors>({});
  const [formError, setFormError] = useState<string | null>(null);

  const fullNameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);
  const confirmPasswordRef = useRef<HTMLInputElement>(null);
  const termsRef = useRef<HTMLInputElement>(null);

  const validateFullName = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Full name is required.';
    if (trimmed.length < 2) return 'Please enter at least 2 characters.';
    return undefined;
  };

  const validateEmail = (value: string) => {
    const trimmed = value.trim();
    if (!trimmed) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email address.';
    }
    return undefined;
  };

  const validatePassword = (value: string) => {
    if (!value) return 'Password is required.';
    if (value.length < 6) return 'Password must be at least 6 characters.';
    return undefined;
  };

  const validateConfirmPassword = (value: string, basePassword: string) => {
    if (!value) return 'Please confirm your password.';
    if (value !== basePassword) return 'Passwords do not match.';
    return undefined;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    const nextErrors: RegisterErrors = {
      fullName: validateFullName(fullName),
      email: validateEmail(email),
      password: validatePassword(password),
      confirmPassword: validateConfirmPassword(confirmPassword, password),
      terms: agreeTerms
        ? undefined
        : 'You must agree to the Terms and Conditions to create an account.',
    };

    setErrors(nextErrors);

    if (nextErrors.fullName) {
      fullNameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.password) {
      passwordRef.current?.focus();
      return;
    }
    if (nextErrors.confirmPassword) {
      confirmPasswordRef.current?.focus();
      return;
    }
    if (nextErrors.terms) {
      termsRef.current?.focus();
      return;
    }

    const result = registerAccount({ fullName, email, password });
    if (!result.ok) {
      if (result.field === 'email') {
        setErrors((prev) => ({ ...prev, email: result.message }));
        emailRef.current?.focus();
      }
      setFormError(result.message ?? 'Could not create account.');
      return;
    }

    navigate(result.redirectTo ?? '/questionnaire', { replace: true });
  };

  return (
    <AuthSplitLayout>
      <Card variant="featured" padding="lg" className="max-w-lg mx-auto lg:ml-auto">
        {/* Header */}
        <div className="space-y-3 mb-5">
          <RoomMateLogo size="sm" />
          <div>
            <h2 className="text-2xl font-display font-bold text-[#202020]">
              Create your RoomMate account
            </h2>
            <p className="text-sm text-[#737373] mt-1">
              Register with your details to personalize your Lifestyle &amp; Preference Questionnaire.
            </p>
          </div>
        </div>

        {formError && (
          <div
            role="alert"
            className="mb-5 p-3 rounded-xl border-2 border-red-700 bg-red-50 text-red-900 text-xs font-medium flex items-start gap-2"
          >
            <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            <span>{formError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            ref={fullNameRef}
            id="register-fullname"
            name="fullName"
            type="text"
            label="Full Name"
            autoComplete="name"
            enterKeyHint="next"
            required
            placeholder="e.g. Vanna Meas"
            value={fullName}
            onChange={(e) => {
              setFullName(e.target.value);
              if (errors.fullName) {
                setErrors((prev) => ({ ...prev, fullName: undefined }));
              }
            }}
            onBlur={() => {
              if (fullName) {
                setErrors((prev) => ({
                  ...prev,
                  fullName: validateFullName(fullName),
                }));
              }
            }}
            errorText={errors.fullName}
          />

          <Input
            ref={emailRef}
            id="register-email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder="vanna.meas@rupp.edu.kh"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) {
                setErrors((prev) => ({ ...prev, email: undefined }));
              }
              if (formError) setFormError(null);
            }}
            onBlur={() => {
              if (email) {
                setErrors((prev) => ({
                  ...prev,
                  email: validateEmail(email),
                }));
              }
            }}
            errorText={errors.email}
          />

          <Input
            ref={passwordRef}
            id="register-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            autoComplete="new-password"
            enterKeyHint="next"
            minLength={6}
            required
            helperText="Minimum 6 characters."
            placeholder="Create a password"
            value={password}
            onChange={(e) => {
              const nextPwd = e.target.value;
              setPassword(nextPwd);
              if (errors.password) {
                setErrors((prev) => ({ ...prev, password: undefined }));
              }
              if (errors.confirmPassword && confirmPassword === nextPwd) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            onBlur={() => {
              if (password) {
                setErrors((prev) => ({
                  ...prev,
                  password: validatePassword(password),
                }));
              }
            }}
            errorText={errors.password}
            trailingElement={
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-pressed={showPassword}
                aria-label={showPassword ? 'Hide password' : 'Show password'}
                className="h-8 w-8 rounded-lg flex items-center justify-center text-[#737373] hover:text-[#202020] hover:bg-[#F8F7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#242424]"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            }
          />

          <Input
            ref={confirmPasswordRef}
            id="register-confirm-password"
            name="confirmPassword"
            type={showConfirmPassword ? 'text' : 'password'}
            label="Confirm Password"
            autoComplete="new-password"
            enterKeyHint="done"
            required
            placeholder="Re-enter your password"
            value={confirmPassword}
            onChange={(e) => {
              setConfirmPassword(e.target.value);
              if (errors.confirmPassword) {
                setErrors((prev) => ({ ...prev, confirmPassword: undefined }));
              }
            }}
            onBlur={() => {
              if (confirmPassword) {
                setErrors((prev) => ({
                  ...prev,
                  confirmPassword: validateConfirmPassword(
                    confirmPassword,
                    password
                  ),
                }));
              }
            }}
            errorText={errors.confirmPassword}
            trailingElement={
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                aria-pressed={showConfirmPassword}
                aria-label={
                  showConfirmPassword
                    ? 'Hide confirm password'
                    : 'Show confirm password'
                }
                className="h-8 w-8 rounded-lg flex items-center justify-center text-[#737373] hover:text-[#202020] hover:bg-[#F8F7F2] cursor-pointer focus-visible:outline-2 focus-visible:outline-[#242424]"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <Eye className="h-4 w-4" aria-hidden="true" />
                )}
              </button>
            }
          />

          {/* Terms and Conditions Checkbox */}
          <div className="space-y-1.5 pt-1">
            <div className="flex items-start gap-2.5">
              <input
                ref={termsRef}
                id="register-terms"
                name="agreeTerms"
                type="checkbox"
                checked={agreeTerms}
                aria-invalid={errors.terms ? 'true' : undefined}
                aria-describedby={errors.terms ? 'register-terms-error' : undefined}
                onChange={(e) => {
                  setAgreeTerms(e.target.checked);
                  if (errors.terms && e.target.checked) {
                    setErrors((prev) => ({ ...prev, terms: undefined }));
                  }
                }}
                className="mt-0.5 h-4 w-4 rounded border-[1.5px] border-[#242424] accent-[#B9E769] cursor-pointer shrink-0"
              />
              <label
                htmlFor="register-terms"
                className="text-xs sm:text-sm text-[#202020] leading-snug cursor-pointer"
              >
                I agree to the{' '}
                <button
                  type="button"
                  onClick={() => setTermsOpen(true)}
                  className="font-bold underline decoration-[#242424]/50 underline-offset-4 hover:decoration-[#242424] cursor-pointer"
                >
                  Terms and Conditions
                </button>{' '}
                of the RoomMate prototype.
              </label>
            </div>
            {errors.terms && (
              <p
                id="register-terms-error"
                className="text-xs font-medium text-red-700"
              >
                {errors.terms}
              </p>
            )}
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            <UserPlus className="h-4 w-4" aria-hidden="true" />
            <span>Create Account</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        {/* Link to Login */}
        <p className="mt-6 pt-4 border-t border-[#E5E3DA] text-sm text-center text-[#737373]">
          Already have an account?{' '}
          <Link
            to="/login"
            className="font-bold text-[#202020] underline decoration-2 decoration-[#A8C7FA] underline-offset-4 hover:bg-[#A8C7FA]/35 px-1 py-0.5 rounded transition-colors"
          >
            Log in
          </Link>
        </p>
      </Card>

      <TermsModal
        isOpen={termsOpen}
        onClose={() => setTermsOpen(false)}
        onAccept={() => {
          setAgreeTerms(true);
          setErrors((prev) => ({ ...prev, terms: undefined }));
        }}
      />
    </AuthSplitLayout>
  );
}
