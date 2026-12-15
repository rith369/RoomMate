import type {
  CleanlinessOption,
  CookingHabitOption,
  GuestPolicyOption,
  HouseholdVibeOption,
  OccupationStatus,
  PetPreferenceOption,
  PreferredRoomTypeOption,
  RoommateGenderOption,
  RoommateTraitKey,
  SleepScheduleOption,
  SmokingOption,
  SocialHabitOption,
  StudyHabitOption,
} from './questionnaire';
import type { CambodianDistrict } from './room';

export interface RoommateProfileSummary {
  id: string;
  fullName: string;
  age: number;
  occupation: string;
  district: CambodianDistrict;
  budgetMaxUsd: number;
  compatibilityScore: number;
  avatarUrl: string;
}

export type RoommateUniversityGroup =
  | 'RUPP'
  | 'IFL'
  | 'ITC'
  | 'CamEd Business School'
  | 'AUPP'
  | 'Norton University'
  | 'RULE'
  | 'UHS'
  | 'Young Professional';

export interface VoluntaryContactLinks {
  shareTelegram: boolean;
  telegramUrl?: string;
  telegramHandle?: string;
  shareMessenger: boolean;
  messengerUrl?: string;
  messengerLabel?: string;
  contactNote?: string;
}

export type MutualMatchStatus =
  | 'unmatched'
  | 'incoming_request'
  | 'request_sent'
  | 'mutual_match';

export interface RoommateMatchRecord {
  roommateId: string;
  userAgreed: boolean;
  candidateAgreed: boolean;
  updatedAt: string;
}

export interface RoommateProfile {
  id: string;
  fullName: string;
  age: number;
  gender?: 'Female' | 'Male' | 'Non-binary';
  hometown: string;
  occupationStatus: OccupationStatus;
  universityOrOccupation: string;
  universityGroup: RoommateUniversityGroup;
  avatarUrl: string;
  verifiedProfile: boolean;
  joinedDate: string;
  shortBio: string;
  fullIntroduction: string;
  lifestyleTags: string[];

  // Accommodation preferences
  preferredLocations: CambodianDistrict[];
  budgetMinUsd: number;
  budgetMaxUsd: number;
  preferredRoomType: PreferredRoomTypeOption;
  moveInDate: string;

  // Lifestyle & roommate preferences
  cleanliness: CleanlinessOption;
  sleepSchedule: SleepScheduleOption;
  smoking: SmokingOption;
  studyHabit: StudyHabitOption;
  socialHabit: SocialHabitOption;
  petPreference: PetPreferenceOption;
  cookingHabit: CookingHabitOption;
  preferredRoommateGender: RoommateGenderOption;
  preferredRoommateTraits: RoommateTraitKey[];
  preferredHouseholdVibe: HouseholdVibeOption;
  preferredGuestPolicy: GuestPolicyOption;

  // Voluntarily shared external links
  contact: VoluntaryContactLinks;
}

export type CompatibilityMatchLabel =
  | 'Excellent Match'
  | 'Great Match'
  | 'Good Match'
  | 'Low Compatibility';

export type CompatibilityDimensionKey =
  | 'budget'
  | 'location'
  | 'cleanliness'
  | 'sleep'
  | 'smoking'
  | 'social'
  | 'pets';

export interface CompatibilityDimensionScore {
  key: CompatibilityDimensionKey;
  label: string;
  weightPercent: number;
  earnedPoints: number;
  scorePercent: number;
  userSummary: string;
  candidateSummary: string;
  isStrongMatch: boolean;
}

export interface RoommateCompatibilityResult {
  score: number;
  label: CompatibilityMatchLabel;
  dimensions: CompatibilityDimensionScore[];
  matchReasons: string[];
  considerations: string[];
}
