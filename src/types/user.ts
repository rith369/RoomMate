import type { BookingSummary } from './booking';
import type {
  LifestyleQuestionnaireAnswers,
  UserGenderOption,
} from './questionnaire';
import type { CambodianDistrict, SavedRoomSummary } from './room';

export type UserRoleType = 'University Student' | 'Young Professional';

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
