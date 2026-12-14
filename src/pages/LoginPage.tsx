import { useRef, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  ArrowRight,
  Check,
  CheckCircle2,
  Eye,
  EyeOff,
  LogOut,
  Sparkles,
} from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { RoomMateLogo } from '../assets/brand/RoomMateLogo';
import { AuthSplitLayout } from '../components/auth/AuthSplitLayout';
import { ForgotPasswordModal } from '../components/auth/ForgotPasswordModal';
import { Avatar, Button, Card, Input } from '../components/ui';
import { DEFAULT_DEMO_ACCOUNT_ID } from '../data/demoAccounts';
import { getPostAuthDestination, useAuth } from '../hooks/useAuth';

export function LoginPage() {
  const {
    accounts,
    currentUser,
    isAuthenticated,
    rememberState,
    loginWithDemoAccount,
    loginWithCredentials,
    setQuestionnaireCompleted,
    logout,
  } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const locationState = location.state as
    | { from?: string; notice?: string }
    | null;

  const defaultDemo =
    accounts.find((acc) => acc.id === DEFAULT_DEMO_ACCOUNT_ID) ?? accounts[0];

  const [selectedDemoId, setSelectedDemoId] = useState<string>(defaultDemo.id);
  const [email, setEmail] = useState<string>(
    rememberState.rememberMe ? rememberState.email : ''
  );
  const [password, setPassword] = useState<string>('');
  const [rememberMe, setRememberMe] = useState<boolean>(
    rememberState.rememberMe
  );
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [emailError, setEmailError] = useState<string | null>(null);
  const [passwordError, setPasswordError] = useState<string | null>(null);
  const [formBanner, setFormBanner] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(
    locationState?.notice
      ? { type: 'success', message: locationState.notice }
      : null
  );
  const [forgotOpen, setForgotOpen] = useState<boolean>(false);

  const emailRef = useRef<HTMLInputElement>(null);
  const passwordRef = useRef<HTMLInputElement>(null);

  const selectedDemo =
    accounts.find((acc) => acc.id === selectedDemoId) ?? defaultDemo;

  const validateEmail = (value: string): string | null => {
    const trimmed = value.trim();
    if (!trimmed) return 'Email address is required.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      return 'Enter a valid email address (for example, name@rupp.edu.kh).';
    }
    return null;
  };

  const handleSelectDemoPersona = (accountId: string) => {
    const chosen = accounts.find((acc) => acc.id === accountId);
    if (!chosen) return;
    setSelectedDemoId(chosen.id);
    setEmail(chosen.email);
    setPassword(chosen.demoPassword);
    setEmailError(null);
    setPasswordError(null);
    setFormBanner({
      type: 'success',
      message: `Loaded ${chosen.fullName}'s demo credentials. Click Log In or Continue as Demo User.`,
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormBanner(null);

    const nextEmailError = validateEmail(email);
    const nextPasswordError = !password ? 'Password is required.' : null;

    setEmailError(nextEmailError);
    setPasswordError(nextPasswordError);

    if (nextEmailError) {
      emailRef.current?.focus();
      return;
    }
    if (nextPasswordError) {
      passwordRef.current?.focus();
      return;
    }

    const result = loginWithCredentials(email, password, rememberMe);
    if (!result.ok) {
      if (result.field === 'email') {
        setEmailError(result.message ?? 'Invalid email.');
        emailRef.current?.focus();
      } else if (result.field === 'password') {
        setPasswordError(result.message ?? 'Invalid password.');
        passwordRef.current?.focus();
      }
      setFormBanner({
        type: 'error',
        message: result.message ?? 'Unable to log in with those credentials.',
      });
      return;
    }

    const target =
      result.redirectTo === '/questionnaire'
        ? '/questionnaire'
        : getPostAuthDestination(
            accounts.find(
              (acc) => acc.email.toLowerCase() === email.trim().toLowerCase()
            ) ?? currentUser,
            locationState?.from
          );
    navigate(target, { replace: true });
  };

  const handleContinueAsDemo = () => {
    const { redirectTo } = loginWithDemoAccount(selectedDemo.id);
    navigate(redirectTo, { replace: true });
  };

  return (
    <AuthSplitLayout>
      <Card variant="featured" padding="lg" className="max-w-lg mx-auto lg:ml-auto">
        {isAuthenticated && (
          <div className="mb-5 p-3.5 rounded-xl bg-[#B9E769]/30 border-2 border-[#242424] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="text-xs">
              <p className="font-bold text-[#202020]">
                Active Session: {currentUser.fullName}
              </p>
              <p className="text-[#737373]">
                Signed in &middot; Questionnaire{' '}
                {currentUser.questionnaireCompleted ? 'completed' : 'pending'}.
              </p>
            </div>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => {
                  logout();
                  setFormBanner({
                    type: 'success',
                    message: 'You have been logged out safely.',
                  });
                }}
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                Log Out
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={() =>
                  navigate(getPostAuthDestination(currentUser), {
                    replace: true,
                  })
                }
              >
                Continue
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Button>
            </div>
          </div>
        )}

        {/* Header: RoomMate Logo + Welcome Heading */}
        <div className="space-y-3 mb-5">
          <RoomMateLogo size="sm" />
          <div>
            <h2 className="text-2xl font-display font-bold text-[#202020]">
              Welcome back to RoomMate
            </h2>
            <p className="text-sm text-[#737373] mt-1">
              Log in to access your saved rooms, roommate matches, and rental bookings.
            </p>
          </div>
        </div>

        {/* Status / Error Banner */}
        {formBanner && (
          <div
            role={formBanner.type === 'error' ? 'alert' : 'status'}
            className={`mb-5 p-3 rounded-xl border-2 text-xs font-medium flex items-start gap-2 ${
              formBanner.type === 'error'
                ? 'bg-red-50 border-red-700 text-red-900'
                : 'bg-[#B9E769]/35 border-[#242424] text-[#202020]'
            }`}
          >
            {formBanner.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{formBanner.message}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          <Input
            ref={emailRef}
            id="login-email"
            name="email"
            type="email"
            label="Email Address"
            autoComplete="username"
            spellCheck={false}
            enterKeyHint="next"
            required
            placeholder="you@university.edu.kh"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (emailError) setEmailError(null);
              if (formBanner?.type === 'error') setFormBanner(null);
            }}
            onBlur={() => {
              if (email.trim()) setEmailError(validateEmail(email));
            }}
            errorText={emailError ?? undefined}
          />

          <Input
            ref={passwordRef}
            id="login-password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            label="Password"
            autoComplete="current-password"
            enterKeyHint="done"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (passwordError) setPasswordError(null);
              if (formBanner?.type === 'error') setFormBanner(null);
            }}
            errorText={passwordError ?? undefined}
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

          {/* Remember me & Forgot password */}
          <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
            <label
              htmlFor="login-remember"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#202020] cursor-pointer select-none"
            >
              <input
                id="login-remember"
                name="rememberMe"
                type="checkbox"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-[1.5px] border-[#242424] accent-[#B9E769] cursor-pointer"
              />
              <span>Remember me</span>
            </label>

            <button
              type="button"
              onClick={() => setForgotOpen(true)}
              className="text-xs sm:text-sm font-semibold text-[#202020] underline decoration-[#242424]/40 underline-offset-4 hover:decoration-[#242424] cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] rounded"
            >
              Forgot password?
            </button>
          </div>

          <Button type="submit" variant="primary" size="lg" fullWidth>
            <span>Log In</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Button>
        </form>

        {/* Divider */}
        <div className="relative my-5">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-[#E5E3DA]" />
          </div>
          <div className="relative flex justify-center text-xs">
            <span className="bg-[#FFFFFF] px-3 font-medium text-[#737373]">
              or try immediately with demo data
            </span>
          </div>
        </div>

        {/* Demo Persona Quick-Select & Continue as Demo User */}
        <div className="space-y-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {accounts.slice(0, 2).map((account) => {
              const isSelected = account.id === selectedDemo.id;
              return (
                <button
                  key={account.id}
                  type="button"
                  onClick={() => handleSelectDemoPersona(account.id)}
                  className={`text-left p-2.5 rounded-xl transition-all cursor-pointer flex items-center gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
                    isSelected
                      ? 'bg-[#A8C7FA]/25 border-2 border-[#242424] shadow-[2px_2px_0px_#242424]'
                      : 'bg-[#F8F7F2] border border-[#E5E3DA] hover:border-[#242424]'
                  }`}
                >
                  <Avatar
                    src={account.avatarUrl}
                    alt={account.fullName}
                    fullName={account.fullName}
                    size="sm"
                    verified={account.verifiedId}
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-bold text-[#202020] truncate flex items-center gap-1">
                      <span>{account.fullName}</span>
                      {isSelected && (
                        <Check className="h-3 w-3 shrink-0" aria-hidden="true" />
                      )}
                    </p>
                    <p className="text-[11px] text-[#737373] truncate">
                      {account.currentDistrict}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <Button
            type="button"
            variant="secondary"
            size="md"
            fullWidth
            onClick={handleContinueAsDemo}
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            <span>Continue as Demo User ({selectedDemo.fullName})</span>
          </Button>

          <div className="px-3 py-2 rounded-xl bg-[#F8F7F2] border border-[#E5E3DA] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#737373]">
            <span>
              Pre-populated: {selectedDemo.savedRooms.length} saved rooms &middot;{' '}
              {selectedDemo.bookings.length} bookings
            </span>
            <button
              type="button"
              onClick={() =>
                setQuestionnaireCompleted(
                  !selectedDemo.questionnaireCompleted,
                  selectedDemo.id
                )
              }
              className="font-semibold text-[#202020] underline decoration-[#242424]/40 underline-offset-2 hover:decoration-[#242424] cursor-pointer"
            >
              Demo questionnaire:{' '}
              {selectedDemo.questionnaireCompleted ? 'Complete' : 'Incomplete'}
            </button>
          </div>
        </div>

        {/* Link to Create Account */}
        <p className="mt-6 pt-4 border-t border-[#E5E3DA] text-sm text-center text-[#737373]">
          Don&apos;t have an account?{' '}
          <Link
            to="/register"
            className="font-bold text-[#202020] underline decoration-2 decoration-[#B9E769] underline-offset-4 hover:bg-[#B9E769]/35 px-1 py-0.5 rounded transition-colors"
          >
            Create Account
          </Link>
        </p>
      </Card>

      <ForgotPasswordModal
        isOpen={forgotOpen}
        initialEmail={email}
        onClose={() => setForgotOpen(false)}
        onResetSuccess={(updatedEmail) => {
          setEmail(updatedEmail);
          setPassword('');
          setEmailError(null);
          setPasswordError(null);
          setFormBanner({
            type: 'success',
            message: `Password updated for ${updatedEmail}. Enter your new password to log in.`,
          });
        }}
      />
    </AuthSplitLayout>
  );
}
