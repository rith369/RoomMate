import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { DEFAULT_DEMO_ACCOUNT_ID, DEMO_ACCOUNTS } from '../data/demoAccounts';
import { deriveQuestionnaireAnswersFromAccount } from '../data/questionnaireOptions';
import type {
  AuthSession,
  BookingSummary,
  DemoUserAccount,
  LifestyleQuestionnaireAnswers,
  RegisterInput,
  RememberMeState,
  RoomListing,
} from '../types';
import { useLocalStorage } from './useLocalStorage';

const ACCOUNTS_STORAGE_KEY = 'roommate_accounts_v1';
const SESSION_STORAGE_KEY = 'roommate_session_v1';
const REMEMBER_STORAGE_KEY = 'roommate_remember_v1';

const INITIAL_SESSION: AuthSession = {
  isAuthenticated: false,
  activeAccountId: DEFAULT_DEMO_ACCOUNT_ID,
  lastLoginAt: null,
};

const INITIAL_REMEMBER: RememberMeState = {
  rememberMe: false,
  email: '',
};

function normalizeAccount(account: DemoUserAccount): DemoUserAccount {
  return {
    ...account,
    questionnaireCompleted: account.questionnaireCompleted ?? true,
    questionnaireAnswers: {
      ...deriveQuestionnaireAnswersFromAccount(account),
      ...(account.questionnaireAnswers ?? {}),
    },
  };
}

export function getPostAuthDestination(
  user: DemoUserAccount,
  requestedPath?: string
): string {
  if (!user.questionnaireCompleted) {
    return '/questionnaire';
  }
  if (
    requestedPath &&
    requestedPath !== '/login' &&
    requestedPath !== '/register' &&
    requestedPath !== '/questionnaire'
  ) {
    return requestedPath;
  }
  return '/find-room';
}

export interface LoginResult {
  ok: boolean;
  field?: 'email' | 'password';
  message?: string;
  redirectTo?: string;
}

export interface RegisterResult {
  ok: boolean;
  field?: 'fullName' | 'email' | 'password';
  message?: string;
  redirectTo?: string;
}

interface AuthContextValue {
  accounts: DemoUserAccount[];
  currentUser: DemoUserAccount;
  isAuthenticated: boolean;
  lastLoginAt: string | null;
  rememberState: RememberMeState;
  statusBanner: string | null;
  clearStatusBanner: () => void;
  loginWithDemoAccount: (accountId?: string) => { redirectTo: string };
  loginWithCredentials: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => LoginResult;
  registerAccount: (input: RegisterInput) => RegisterResult;
  resetPassword: (
    email: string,
    newPassword: string
  ) => { ok: boolean; message: string };
  setQuestionnaireCompleted: (completed: boolean, accountId?: string) => void;
  saveQuestionnaireAnswers: (answers: LifestyleQuestionnaireAnswers) => void;
  isRoomSaved: (roomId: string) => boolean;
  toggleSavedRoom: (room: RoomListing) => boolean;
  submitBookingRequest: (params: {
    room: RoomListing;
    moveInDate: string;
    leaseMonths: number;
    message: string;
  }) => BookingSummary;
  switchAccount: (accountId: string) => void;
  logout: () => void;
  resetDemoData: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function createNewRegisteredAccount(input: RegisterInput): DemoUserAccount {
  const cleanEmail = input.email.trim().toLowerCase();
  const cleanName = input.fullName.trim();

  return {
    id: `user-${Date.now()}`,
    email: cleanEmail,
    demoPassword: input.password,
    fullName: cleanName,
    age: 21,
    roleTitle: 'New RoomMate Member',
    organization: 'Phnom Penh, Cambodia',
    roleType: 'University Student',
    phone: '+855 12 000 000',
    currentDistrict: 'Toul Kork',
    avatarUrl: '',
    verifiedId: false,
    bio: 'New RoomMate member setting up lifestyle preferences and exploring accommodation across Cambodia.',
    memberSince: new Date().toISOString().slice(0, 10),
    questionnaireCompleted: false,
    questionnaireAnswers: deriveQuestionnaireAnswersFromAccount({
      roleType: 'University Student',
      organization: 'Phnom Penh, Cambodia',
      currentDistrict: 'Toul Kork',
    }),
    savedRooms: [],
    roommatePreferences: {
      budgetMinUsd: 120,
      budgetMaxUsd: 250,
      preferredDistricts: ['Toul Kork'],
      moveInDate: '2027-02-01',
      genderPreference: 'Any gender',
      sleepSchedule: 'Flexible',
      cleanlinessLevel: 'Balanced',
      studyWorkHabit: 'Not set yet',
      guestPolicy: 'Not set yet',
      smokingPolicy: 'Non-smoker only',
      petPolicy: 'No pets',
      languages: ['Khmer', 'English'],
    },
    bookings: [],
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [rawAccounts, setAccounts] = useLocalStorage<DemoUserAccount[]>(
    ACCOUNTS_STORAGE_KEY,
    DEMO_ACCOUNTS
  );
  const [session, setSession] = useLocalStorage<AuthSession>(
    SESSION_STORAGE_KEY,
    INITIAL_SESSION
  );
  const [rememberState, setRememberState] = useLocalStorage<RememberMeState>(
    REMEMBER_STORAGE_KEY,
    INITIAL_REMEMBER
  );
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const accounts = useMemo(
    () => rawAccounts.map(normalizeAccount),
    [rawAccounts]
  );

  const currentUser = useMemo(() => {
    return (
      accounts.find((acc) => acc.id === session.activeAccountId) ??
      accounts[0] ??
      DEMO_ACCOUNTS[0]
    );
  }, [accounts, session.activeAccountId]);

  const clearStatusBanner = useCallback(() => {
    setStatusBanner(null);
  }, []);

  const loginWithDemoAccount = useCallback(
    (accountId?: string) => {
      const targetId = accountId ?? DEFAULT_DEMO_ACCOUNT_ID;
      const target =
        accounts.find((acc) => acc.id === targetId) ?? accounts[0];
      setSession({
        isAuthenticated: true,
        activeAccountId: target.id,
        lastLoginAt: new Date().toISOString(),
      });
      setStatusBanner(`Signed in as Demo User (${target.fullName}).`);
      return { redirectTo: getPostAuthDestination(target) };
    },
    [accounts, setSession]
  );

  const loginWithCredentials = useCallback(
    (email: string, password: string, rememberMe: boolean): LoginResult => {
      const cleanEmail = email.trim().toLowerCase();
      if (!cleanEmail) {
        return {
          ok: false,
          field: 'email',
          message: 'Please enter your email address.',
        };
      }
      if (!password) {
        return {
          ok: false,
          field: 'password',
          message: 'Please enter your password.',
        };
      }

      const existing = accounts.find(
        (acc) => acc.email.toLowerCase() === cleanEmail
      );

      if (!existing) {
        return {
          ok: false,
          field: 'email',
          message:
            'No account found with that email address. Create an account or continue as Demo User.',
        };
      }

      if (existing.demoPassword !== password) {
        return {
          ok: false,
          field: 'password',
          message:
            'Incorrect password. Please try again or use Forgot password.',
        };
      }

      setRememberState(
        rememberMe
          ? { rememberMe: true, email: existing.email }
          : { rememberMe: false, email: '' }
      );

      setSession({
        isAuthenticated: true,
        activeAccountId: existing.id,
        lastLoginAt: new Date().toISOString(),
      });
      setStatusBanner(`Welcome back, ${existing.fullName}!`);
      return { ok: true, redirectTo: getPostAuthDestination(existing) };
    },
    [accounts, setRememberState, setSession]
  );

  const registerAccount = useCallback(
    (input: RegisterInput): RegisterResult => {
      const cleanEmail = input.email.trim().toLowerCase();
      const duplicate = accounts.find(
        (acc) => acc.email.toLowerCase() === cleanEmail
      );

      if (duplicate) {
        return {
          ok: false,
          field: 'email',
          message:
            'An account with this email already exists. Please log in instead.',
        };
      }

      const newAccount = createNewRegisteredAccount(input);
      setAccounts((prev) => [...prev, newAccount]);
      setSession({
        isAuthenticated: true,
        activeAccountId: newAccount.id,
        lastLoginAt: new Date().toISOString(),
      });
      setStatusBanner(
        `Account created for ${newAccount.fullName}! Complete your Lifestyle & Preference Questionnaire next.`
      );
      return { ok: true, redirectTo: '/questionnaire' };
    },
    [accounts, setAccounts, setSession]
  );

  const resetPassword = useCallback(
    (email: string, newPassword: string): { ok: boolean; message: string } => {
      const cleanEmail = email.trim().toLowerCase();
      const target = accounts.find(
        (acc) => acc.email.toLowerCase() === cleanEmail
      );

      if (!target) {
        return {
          ok: false,
          message:
            'No account found for that email. Check the address or create a new account.',
        };
      }

      setAccounts((prev) =>
        prev.map((acc) =>
          acc.id === target.id
            ? { ...normalizeAccount(acc), demoPassword: newPassword }
            : normalizeAccount(acc)
        )
      );

      return {
        ok: true,
        message: `Password updated for ${target.email}. You can now log in with your new password.`,
      };
    },
    [accounts, setAccounts]
  );

  const setQuestionnaireCompleted = useCallback(
    (completed: boolean, accountId?: string) => {
      const targetId = accountId ?? currentUser.id;
      setAccounts((prev) =>
        prev.map((acc) =>
          acc.id === targetId
            ? { ...normalizeAccount(acc), questionnaireCompleted: completed }
            : normalizeAccount(acc)
        )
      );
      setStatusBanner(
        completed
          ? 'Lifestyle & Preference Questionnaire marked complete.'
          : 'Questionnaire marked incomplete — next login or protected visit redirects to setup.'
      );
    },
    [currentUser.id, setAccounts]
  );

  const saveQuestionnaireAnswers = useCallback(
    (answers: LifestyleQuestionnaireAnswers) => {
      const savedAt = new Date().toISOString();
      const finalized: LifestyleQuestionnaireAnswers = {
        ...answers,
        updatedAt: savedAt,
      };

      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== currentUser.id) return normalizeAccount(acc);

          const normalized = normalizeAccount(acc);
          return {
            ...normalized,
            questionnaireCompleted: true,
            questionnaireAnswers: finalized,
            age: finalized.age,
            gender: finalized.gender,
            hometown: finalized.hometown,
            roleType:
              finalized.occupationStatus === 'Young Professional'
                ? 'Young Professional'
                : 'University Student',
            organization: finalized.institutionOrEmployer.trim(),
            currentDistrict:
              finalized.preferredDistricts[0] ?? normalized.currentDistrict,
            roommatePreferences: {
              ...normalized.roommatePreferences,
              budgetMinUsd: finalized.budgetMinUsd,
              budgetMaxUsd: finalized.budgetMaxUsd,
              preferredDistricts: finalized.preferredDistricts,
              moveInDate: finalized.moveInDate,
              genderPreference: finalized.preferredRoommateGender,
              sleepSchedule: finalized.sleepSchedule,
              cleanlinessLevel: finalized.cleanliness,
              studyWorkHabit: finalized.studyHabit,
              guestPolicy: finalized.preferredGuestPolicy,
              smokingPolicy:
                finalized.smoking === 'Non-Smoker'
                  ? 'Non-smoker only'
                  : finalized.smoking === 'Outdoor Only'
                    ? 'Outdoor only'
                    : 'Flexible',
              petPolicy:
                finalized.petPreference === 'No Pets'
                  ? 'No pets'
                  : finalized.petPreference === 'Cats Okay'
                    ? 'Cats okay'
                    : 'Pet friendly',
            },
          };
        })
      );

      setStatusBanner(
        'Preferences saved! Room recommendations and roommate compatibility are now tailored to you.'
      );
    },
    [currentUser.id, setAccounts]
  );

  const isRoomSaved = useCallback(
    (roomId: string): boolean => {
      return currentUser.savedRooms.some((saved) => saved.id === roomId);
    },
    [currentUser.savedRooms]
  );

  const toggleSavedRoom = useCallback(
    (room: RoomListing): boolean => {
      const currentlySaved = currentUser.savedRooms.some(
        (saved) => saved.id === room.id
      );

      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== currentUser.id) return normalizeAccount(acc);
          const normalized = normalizeAccount(acc);
          const nextSavedRooms = currentlySaved
            ? normalized.savedRooms.filter((r) => r.id !== room.id)
            : [
                {
                  id: room.id,
                  title: room.title,
                  district: room.district,
                  street: room.street,
                  monthlyRentUsd: room.monthlyRentUsd,
                  roomType: room.roomType,
                  highlights: room.highlights.slice(0, 3),
                  savedAt: new Date().toISOString().slice(0, 10),
                },
                ...normalized.savedRooms,
              ];
          return {
            ...normalized,
            savedRooms: nextSavedRooms,
          };
        })
      );

      return !currentlySaved;
    },
    [currentUser.id, currentUser.savedRooms, setAccounts]
  );

  const submitBookingRequest = useCallback(
    (params: {
      room: RoomListing;
      moveInDate: string;
      leaseMonths: number;
      message: string;
    }): BookingSummary => {
      const startDate = new Date(params.moveInDate);
      const endDate = new Date(startDate);
      endDate.setMonth(endDate.getMonth() + params.leaseMonths);

      const newBooking: BookingSummary = {
        id: `bkg-${Date.now().toString().slice(-6)}`,
        roomId: params.room.id,
        propertyTitle: params.room.title,
        roomLabel: `${params.room.roomType} (${params.room.floorLabel})`,
        district: params.room.district,
        street: params.room.street,
        monthlyRentUsd: params.room.monthlyRentUsd,
        depositUsd: params.room.depositUsd,
        leaseStart: params.moveInDate,
        leaseEnd: Number.isNaN(endDate.getTime())
          ? params.moveInDate
          : endDate.toISOString().slice(0, 10),
        status: 'Pending Approval',
        nextPaymentDue: params.moveInDate,
        requestMessage: params.message.trim(),
        submittedAt: new Date().toISOString(),
        payments: [
          {
            id: `pay-${Date.now().toString().slice(-6)}`,
            label: 'Refundable Holding Deposit (Demo)',
            amountUsd: Math.min(50, params.room.depositUsd),
            dueDate: params.moveInDate,
            status: 'Pending',
          },
        ],
      };

      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== currentUser.id) return normalizeAccount(acc);
          const normalized = normalizeAccount(acc);
          return {
            ...normalized,
            bookings: [newBooking, ...normalized.bookings],
          };
        })
      );

      setStatusBanner(
        `Booking request submitted for ${params.room.title} (saved to My Bookings).`
      );

      return newBooking;
    },
    [currentUser.id, setAccounts]
  );

  const switchAccount = useCallback(
    (accountId: string) => {
      const target = accounts.find((acc) => acc.id === accountId);
      if (!target) return;
      setSession({
        isAuthenticated: true,
        activeAccountId: target.id,
        lastLoginAt: new Date().toISOString(),
      });
      setStatusBanner(`Switched active demo profile to ${target.fullName}`);
    },
    [accounts, setSession]
  );

  const logout = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      isAuthenticated: false,
    }));
    setStatusBanner(null);
  }, [setSession]);

  const resetDemoData = useCallback(() => {
    setAccounts(DEMO_ACCOUNTS);
    setSession((prev) => ({
      isAuthenticated: prev.isAuthenticated,
      activeAccountId: DEFAULT_DEMO_ACCOUNT_ID,
      lastLoginAt: new Date().toISOString(),
    }));
    setStatusBanner('LocalStorage demo data restored to factory defaults.');
  }, [setAccounts, setSession]);

  const value = useMemo<AuthContextValue>(
    () => ({
      accounts,
      currentUser,
      isAuthenticated: session.isAuthenticated,
      lastLoginAt: session.lastLoginAt,
      rememberState,
      statusBanner,
      clearStatusBanner,
      loginWithDemoAccount,
      loginWithCredentials,
      registerAccount,
      resetPassword,
      setQuestionnaireCompleted,
      saveQuestionnaireAnswers,
      isRoomSaved,
      toggleSavedRoom,
      submitBookingRequest,
      switchAccount,
      logout,
      resetDemoData,
    }),
    [
      accounts,
      currentUser,
      session.isAuthenticated,
      session.lastLoginAt,
      rememberState,
      statusBanner,
      clearStatusBanner,
      loginWithDemoAccount,
      loginWithCredentials,
      registerAccount,
      resetPassword,
      setQuestionnaireCompleted,
      saveQuestionnaireAnswers,
      isRoomSaved,
      toggleSavedRoom,
      submitBookingRequest,
      switchAccount,
      logout,
      resetDemoData,
    ]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
