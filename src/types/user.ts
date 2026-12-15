import type { BookingSummary } from './booking';
import type {
  LifestyleQuestionnaireAnswers,
  UserGenderOption,
} from './questionnaire';
import type { CambodianDistrict, SavedRoomSummary } from './room';

export type UserRoleType = 'University Student' | 'Young Professional';

export type AppLanguageOption = 'English' | 'Khmer';

export type ProfileVisibilityOption =
  | 'Roomly Members Only'
  | 'Public Preview'
  | 'Hidden / Private';

export type ContactVisibilityOption =
  | 'Mutual Matches Only'
  | 'Never Share Externally';

export interface NotificationPreferences {
  bookingUpdates: boolean;
  paymentReminders: boolean;
  newRoomRecommendations: boolean;
  roommateRecommendations: boolean;
}

export interface PrivacySecuritySettings {
  profileVisibility: ProfileVisibilityOption;
  contactVisibility: ContactVisibilityOption;
  showUniversityOrOccupation: boolean;
  allowCompatibilityIndexing: boolean;
}

export interface UserAccountSettings {
  language: AppLanguageOption;
  notifications: NotificationPreferences;
  privacy: PrivacySecuritySettings;
  updatedAt?: string;
}

export interface UpdatePersonalProfileInput {
  fullName: string;
  email: string;
  phone: string;
  gender?: UserGenderOption;
  dateOfBirth?: string;
  roleType: UserRoleType;
  roleTitle: string;
  organization: string;
  bio: string;
  avatarUrl: string;
}

export interface RoommatePreferences {
  budgetMinUsd: number;
  budgetMaxUsd: number;
  preferredDistricts: CambodianDistrict[];
  moveInDate: string;
  genderPreference: 'Female only' | 'Male only' | 'Any gender';
  sleepSchedule: string;
  cleanlinessLevel: 'Very Tidy' | 'Balanced' | 'Relaxed';
  studyWorkHabit: string;
  guestPolicy: string;
  smokingPolicy: 'Non-smoker only' | 'Outdoor only' | 'Flexible';
  petPolicy: 'No pets' | 'Cats okay' | 'Pet friendly';
  languages: string[];
}

export interface DemoUserAccount {
  id: string;
  email: string;
  demoPassword: string;
  fullName: string;
  age: number;
  gender?: UserGenderOption;
  dateOfBirth?: string;
  hometown?: string;
  roleTitle: string;
  organization: string;
  roleType: UserRoleType;
  phone: string;
  currentDistrict: CambodianDistrict;
  avatarUrl: string;
  verifiedId: boolean;
  bio: string;
  memberSince: string;
  questionnaireCompleted: boolean;
  questionnaireAnswers: LifestyleQuestionnaireAnswers;
  savedRooms: SavedRoomSummary[];
  roommatePreferences: RoommatePreferences;
  bookings: BookingSummary[];
  accountSettings?: UserAccountSettings;
}

export interface AuthSession {
  isAuthenticated: boolean;
  activeAccountId: string;
  lastLoginAt: string | null;
}

export interface RememberMeState {
  rememberMe: boolean;
  email: string;
}

export interface RegisterInput {
  fullName: string;
  email: string;
  password: string;
}
