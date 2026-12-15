import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import {
  LEGACY_STUB_BOOKING_IDS,
  SEEDED_BOOKINGS_BY_ACCOUNT_ID,
  canCancelBooking,
} from '../data/bookings';
import { DEFAULT_DEMO_ACCOUNT_ID, DEMO_ACCOUNTS } from '../data/demoAccounts';
import { deriveQuestionnaireAnswersFromAccount } from '../data/questionnaireOptions';
import { ROOMS_DATA, getRoomById } from '../data/rooms';
import type {
  AuthSession,
  BookingStatus,
  BookingSummary,
  DemoUserAccount,
  LifestyleQuestionnaireAnswers,
  PaymentRecord,
  PaymentStatus,
  PaymentType,
  RegisterInput,
  RememberMeState,
  RoomListing,
} from '../types';
import { useLocalStorage } from './useLocalStorage';
import { resetRoommateMatchesStorage } from './useRoommateMatches';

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

function normalizeBookingStatus(status: string | undefined): BookingStatus {
  if (status === 'Active Lease' || status === 'Confirmed') return 'Confirmed';
  if (status === 'Pending Approval' || status === 'Pending') return 'Pending';
  if (status === 'Rejected') return 'Rejected';
  if (status === 'Cancelled') return 'Cancelled';
  if (status === 'Completed') return 'Completed';
  return 'Pending';
}

function normalizePaymentStatus(status: string | undefined): PaymentStatus {
  if (status === 'Paid') return 'Paid';
  if (status === 'Upcoming' || status === 'Unpaid') return 'Unpaid';
  if (status === 'Overdue') return 'Overdue';
  return 'Pending';
}

function inferPaymentType(label: string, explicitType?: PaymentType): PaymentType {
  if (explicitType) return explicitType;
  const lower = label.toLowerCase();
  if (lower.includes('deposit')) return 'Security Deposit';
  if (lower.includes('first month') || lower.includes('move-in')) {
    return "First Month's Rent";
  }
  if (lower.includes('rent')) return 'Monthly Rent';
  return 'Other Charges';
}

function normalizeBooking(raw: BookingSummary): BookingSummary {
  const fallbackRoom =
    (raw.roomId ? getRoomById(raw.roomId) : undefined) ?? ROOMS_DATA[0];
  const bookingReference =
    raw.bookingReference || `RM-BKG-${raw.id.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-6)}`;

  const payments: PaymentRecord[] = (raw.payments ?? []).map((pay, idx) => ({
    ...pay,
    paymentReference:
      pay.paymentReference ||
      `PAY-${pay.id.replace(/[^a-zA-Z0-9]/g, '').toUpperCase().slice(-6) || idx + 1}`,
    bookingId: pay.bookingId || raw.id,
    bookingReference: pay.bookingReference || bookingReference,
    propertyTitle: pay.propertyTitle || raw.propertyTitle || fallbackRoom.title,
    paymentType: inferPaymentType(pay.label, pay.paymentType),
    status: normalizePaymentStatus(pay.status),
    notes:
      pay.notes ||
      'Simulated demo record saved locally in browser storage.',
  }));

  return {
    ...raw,
    bookingReference,
    roomId: raw.roomId || fallbackRoom.id,
    fullAddress:
      raw.fullAddress || `${raw.street}, ${raw.district}, Phnom Penh`,
    propertyImage: raw.propertyImage || fallbackRoom.imageUrl,
    galleryImages:
      raw.galleryImages && raw.galleryImages.length > 0
        ? raw.galleryImages
        : fallbackRoom.galleryImages,
    bookingDate:
      raw.bookingDate ||
      (raw.submittedAt ? raw.submittedAt.slice(0, 10) : raw.leaseStart),
    moveInDate: raw.moveInDate || raw.leaseStart,
    status: normalizeBookingStatus(raw.status),
    landlord: raw.landlord || fallbackRoom.owner,
    rentalTerms:
      raw.rentalTerms && raw.rentalTerms.length > 0
        ? raw.rentalTerms
        : fallbackRoom.rentalRules,
    payments,
  };
}

function reconcileDemoBookings(
  accountId: string,
  storedBookings: BookingSummary[] | undefined
): BookingSummary[] {
  const currentBookings = (storedBookings ?? []).map(normalizeBooking);
  const seeded = SEEDED_BOOKINGS_BY_ACCOUNT_ID[accountId];
  if (!seeded) {
    return currentBookings;
  }

  const hasLegacyStub = currentBookings.some((b) =>
    LEGACY_STUB_BOOKING_IDS.has(b.id)
  );
  const needsRichUpgrade =
    hasLegacyStub ||
    (currentBookings.length <= 2 &&
      currentBookings.every((b) => b.id === 'bkg-tk-101'));

  if (!needsRichUpgrade) {
    return currentBookings;
  }

  const seededIds = new Set(seeded.map((b) => b.id));
  const customUserBookings = currentBookings.filter(
    (b) => !LEGACY_STUB_BOOKING_IDS.has(b.id) && !seededIds.has(b.id)
  );

  return [...customUserBookings, ...seeded];
}

function normalizeAccount(account: DemoUserAccount): DemoUserAccount {
  return {
    ...account,
    questionnaireCompleted: account.questionnaireCompleted ?? true,
    questionnaireAnswers: {
      ...deriveQuestionnaireAnswersFromAccount(account),
      ...(account.questionnaireAnswers ?? {}),
    },
    bookings: reconcileDemoBookings(account.id, account.bookings),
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
  cancelBooking: (bookingId: string, reason?: string) => boolean;
  markPaymentAsPaid: (bookingId: string, paymentId: string) => boolean;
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
    roleTitle: 'New Roomly Member',
    organization: 'Phnom Penh, Cambodia',
    roleType: 'University Student',
    phone: '+855 12 000 000',
    currentDistrict: 'Toul Kork',
    avatarUrl: '',
    verifiedId: false,
    bio: 'New Roomly member setting up lifestyle preferences and exploring accommodation across Cambodia.',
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

      const now = new Date();
      const todayIso = now.toISOString().slice(0, 10);
      const shortSuffix = now.getTime().toString().slice(-6);
      const bookingId = `bkg-${shortSuffix}`;
      const bookingReference = `RM-BKG-${now.getFullYear()}-${shortSuffix.slice(-3)}`;

      const newBooking: BookingSummary = {
        id: bookingId,
        bookingReference,
        roomId: params.room.id,
        propertyTitle: params.room.title,
        roomLabel: `${params.room.roomType} (${params.room.floorLabel})`,
        district: params.room.district,
        street: params.room.street,
        fullAddress: params.room.fullAddress,
        propertyImage: params.room.imageUrl,
        galleryImages: params.room.galleryImages,
        monthlyRentUsd: params.room.monthlyRentUsd,
        depositUsd: params.room.depositUsd,
        bookingDate: todayIso,
        moveInDate: params.moveInDate,
        leaseStart: params.moveInDate,
        leaseEnd: Number.isNaN(endDate.getTime())
          ? params.moveInDate
          : endDate.toISOString().slice(0, 10),
        durationMonths: params.leaseMonths,
        status: 'Pending',
        nextPaymentDue: params.moveInDate,
        requestMessage: params.message.trim(),
        submittedAt: now.toISOString(),
        landlord: params.room.owner,
        rentalTerms: params.room.rentalRules,
        payments: [
          {
            id: `pay-dep-${shortSuffix}`,
            paymentReference: `PAY-${now.getFullYear()}-${shortSuffix.slice(-3)}A`,
            bookingId,
            bookingReference,
            propertyTitle: params.room.title,
            paymentType: 'Security Deposit',
            label: 'Refundable Holding & Security Deposit (Demo)',
            amountUsd: params.room.depositUsd,
            dueDate: params.moveInDate,
            status: 'Pending',
            notes:
              'Simulated demo record: Refundable security deposit pending host confirmation.',
          },
          {
            id: `pay-rent-${shortSuffix}`,
            paymentReference: `PAY-${now.getFullYear()}-${shortSuffix.slice(-3)}B`,
            bookingId,
            bookingReference,
            propertyTitle: params.room.title,
            paymentType: "First Month's Rent",
            label: "First Month's Rent upon Move-In (Demo)",
            amountUsd: params.room.monthlyRentUsd,
            dueDate: params.moveInDate,
            status: 'Unpaid',
            notes:
              'Simulated demo record: Due at key handover if booking request is approved.',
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

  const cancelBooking = useCallback(
    (bookingId: string, reason?: string): boolean => {
      const targetBooking = currentUser.bookings.find(
        (b) => b.id === bookingId
      );
      if (!targetBooking || !canCancelBooking(targetBooking)) {
        return false;
      }

      const todayIso = new Date().toISOString().slice(0, 10);
      const cleanReason =
        reason?.trim() || 'Cancelled by tenant from My Bookings dashboard.';

      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== currentUser.id) return normalizeAccount(acc);
          const normalized = normalizeAccount(acc);
          return {
            ...normalized,
            bookings: normalized.bookings.map((booking) => {
              if (booking.id !== bookingId) return booking;
              return {
                ...booking,
                status: 'Cancelled',
                cancelledAt: todayIso,
                cancellationReason: cleanReason,
                payments: booking.payments.filter(
                  (pay) => pay.status === 'Paid'
                ),
              };
            }),
          };
        })
      );

      setStatusBanner(
        `Booking ${targetBooking.bookingReference} (${targetBooking.propertyTitle}) cancelled and moved to Booking History.`
      );
      return true;
    },
    [currentUser.bookings, currentUser.id, setAccounts]
  );

  const markPaymentAsPaid = useCallback(
    (bookingId: string, paymentId: string): boolean => {
      const targetBooking = currentUser.bookings.find(
        (b) => b.id === bookingId
      );
      const targetPayment = targetBooking?.payments.find(
        (p) => p.id === paymentId
      );
      if (!targetBooking || !targetPayment || targetPayment.status === 'Paid') {
        return false;
      }

      const todayIso = new Date().toISOString().slice(0, 10);

      setAccounts((prev) =>
        prev.map((acc) => {
          if (acc.id !== currentUser.id) return normalizeAccount(acc);
          const normalized = normalizeAccount(acc);
          return {
            ...normalized,
            bookings: normalized.bookings.map((booking) => {
              if (booking.id !== bookingId) return booking;
              return {
                ...booking,
                payments: booking.payments.map((payment) =>
                  payment.id === paymentId
                    ? {
                        ...payment,
                        status: 'Paid',
                        paidDate: todayIso,
                        notes: `${payment.notes} Marked as Paid in demo mode on ${todayIso}.`,
                      }
                    : payment
                ),
              };
            }),
          };
        })
      );

      setStatusBanner(
        `Demo payment ${targetPayment.paymentReference} ($${targetPayment.amountUsd} USD) marked as Paid.`
      );
      return true;
    },
    [currentUser.bookings, currentUser.id, setAccounts]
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
    resetRoommateMatchesStorage();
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
      cancelBooking,
      markPaymentAsPaid,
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
      cancelBooking,
      markPaymentAsPaid,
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
