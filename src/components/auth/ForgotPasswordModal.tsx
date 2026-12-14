import { useEffect, useState, type FormEvent } from 'react';
import { AlertCircle, CheckCircle2, Eye, EyeOff, KeyRound } from 'lucide-react';
import { useAuth } from '../../hooks/useAuth';
import { Button, Input, ModalDialog } from '../ui';

interface ForgotPasswordModalProps {
  isOpen: boolean;
  initialEmail: string;
  onClose: () => void;
  onResetSuccess: (email: string) => void;
}

export function ForgotPasswordModal({
  isOpen,
  initialEmail,
  onClose,
  onResetSuccess,
}: ForgotPasswordModalProps) {
  const { resetPassword } = useAuth();
  const [email, setEmail] = useState(initialEmail);
  const [newPassword, setNewPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  useEffect(() => {
    if (isOpen) {
      setEmail(initialEmail);
      setNewPassword('');
      setFeedback(null);
      setShowPassword(false);
    }
  }, [isOpen, initialEmail]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleanEmail = email.trim();
    if (!cleanEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      setFeedback({
        type: 'error',
        message: 'Please enter a valid account email address.',
      });
      return;
    }
    if (newPassword.length < 6) {
      setFeedback({
        type: 'error',
        message: 'New password must be at least 6 characters long.',
      });
      return;
    }

    const result = resetPassword(cleanEmail, newPassword);
    setFeedback({
      type: result.ok ? 'success' : 'error',
      message: result.message,
    });
  };

  return (
    <ModalDialog
      isOpen={isOpen}
      onClose={onClose}
      title="Reset Demo Password"
      subtitle="Simulated LocalStorage password reset — updates your saved account locally without sending an email."
      maxWidthClass="max-w-md"
    >
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <Input
          id="reset-email"
          name="resetEmail"
          type="email"
          label="Account Email"
          autoComplete="username"
          spellCheck={false}
          required
          placeholder="e.g. sophea.chan@rupp.edu.kh"
          value={email}
          onChange={(e) => {
            setEmail(e.target.value);
            setFeedback(null);
          }}
        />

        <Input
          id="reset-new-password"
          name="newPassword"
          type={showPassword ? 'text' : 'password'}
          label="New Password"
          autoComplete="new-password"
          required
          minLength={6}
          helperText="Minimum 6 characters."
          placeholder="Enter a new password"
          value={newPassword}
          onChange={(e) => {
            setNewPassword(e.target.value);
            setFeedback(null);
          }}
          trailingElement={
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-pressed={showPassword}
              aria-label={showPassword ? 'Hide password' : 'Show password'}
              className="h-8 w-8 rounded-lg flex items-center justify-center text-[#737373] hover:text-[#202020] hover:bg-[#F8F7F2] cursor-pointer"
            >
              {showPassword ? (
                <EyeOff className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Eye className="h-4 w-4" aria-hidden="true" />
              )}
            </button>
          }
        />

        {feedback && (
          <div
            role={feedback.type === 'error' ? 'alert' : 'status'}
            className={`p-3 rounded-xl border-2 text-xs font-medium flex items-start gap-2 ${
              feedback.type === 'error'
                ? 'bg-red-50 border-red-700 text-red-900'
                : 'bg-[#B9E769]/35 border-[#242424] text-[#202020]'
            }`}
          >
            {feedback.type === 'error' ? (
              <AlertCircle className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            ) : (
              <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
            )}
            <span>{feedback.message}</span>
          </div>
        )}

        <div className="flex flex-wrap items-center justify-end gap-2.5 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          {feedback?.type === 'success' ? (
            <Button
              type="button"
              variant="primary"
              size="sm"
              onClick={() => {
                onResetSuccess(email.trim());
                onClose();
              }}
            >
              Use Updated Email
            </Button>
          ) : (
            <Button type="submit" variant="primary" size="sm">
              <KeyRound className="h-4 w-4" aria-hidden="true" />
              Update Password
            </Button>
          )}
        </div>
      </form>
    </ModalDialog>
  );
}
