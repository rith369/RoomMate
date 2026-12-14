import type { CambodianDistrict } from './room';

export type UserGenderOption =
  | 'Female'
  | 'Male'
  | 'Non-binary'
  | 'Prefer not to say';

export type OccupationStatus =
  | 'University Student'
  | 'Young Professional'
  | 'Intern / Recent Grad';

export type PreferredRoomTypeOption =
  | 'Private Room'
  | 'Studio'
  | 'Shared Bedroom'
  | 'Flexible';

export type AccommodationStyle =
  | 'Shared Apartment'
  | 'Modern Condo'
  | 'Student Residence'
  | 'Khmer Shophouse / Villa';

export type FacilityKey =
  | 'wifi'
  | 'ac'
  | 'ensuite'
  | 'parking'
  | 'washer'
  | 'kitchen'
  | 'security'
  | 'edc_rate'
  | 'balcony'
  | 'generator';

export type FurnishingOption =
  | 'Fully Furnished'
  | 'Semi-Furnished'
  | 'Unfurnished';

export type CleanlinessOption = 'Very Tidy' | 'Balanced' | 'Relaxed';

export type SleepScheduleOption =
  | 'Early Bird (10:30 PM - 6:30 AM)'
  | 'Regular (11:30 PM - 7:30 AM)'
  | 'Night Owl (1:00 AM - 9:00 AM)'
  | 'Flexible / Shift-Based';

export type SmokingOption = 'Non-Smoker' | 'Outdoor Only' | 'Smoker';

export type StudyHabitOption =
  | 'Quiet Home Focus'
  | 'Campus / Café / Office Mostly'
  | 'Collaborative / Study Together';

export type SocialHabitOption =
  | 'Low-Key & Private'
  | 'Friendly & Balanced'
  | 'Social & Welcoming';

export type PetPreferenceOption =
  | 'No Pets'
  | 'Cats Okay'
  | 'Pet Friendly'
  | 'Have a Pet';

export type CookingHabitOption =
  | 'Cooks Daily (Khmer & Asian Meals)'
  | 'Occasional Home Cooking'
  | 'Meal-Prep & Shared Groceries'
  | 'Takeout & Campus Canteens';

export type RoommateGenderOption = 'Female only' | 'Male only' | 'Any gender';

export type RoommateTraitKey =
  | 'quiet_hours'
  | 'bills_on_time'
  | 'tidy_shared'
  | 'good_communicator'
  | 'student_focus'
  | 'working_pro'
  | 'non_smoker'
  | 'shared_meals';

export type HouseholdVibeOption =
  | 'Independent Roommates'
  | 'Occasional Hangouts'
  | 'Close Friends Household';

export type GuestPolicyOption =
  | 'Rare Guests Only'
  | 'Daytime Friends Welcome'
  | 'Open & Flexible';

export interface LifestyleQuestionnaireAnswers {
  // Step 1: Personal Information
  gender: UserGenderOption;
  age: number;
  hometown: string;
  occupationStatus: OccupationStatus;
  institutionOrEmployer: string;
  preferredDistricts: CambodianDistrict[];
  moveInDate: string;

  // Step 2: Accommodation Preferences
  budgetMinUsd: number;
  budgetMaxUsd: number;
  preferredRoomType: PreferredRoomTypeOption;
  accommodationTypes: AccommodationStyle[];
  requiredFacilities: FacilityKey[];
  furnishing: FurnishingOption;

  // Step 3: Lifestyle Preferences
  cleanliness: CleanlinessOption;
  sleepSchedule: SleepScheduleOption;
  smoking: SmokingOption;
  studyHabit: StudyHabitOption;
  socialHabit: SocialHabitOption;
  petPreference: PetPreferenceOption;
  cookingHabit?: CookingHabitOption;

  // Step 4: Roommate Preferences
  preferredRoommateGender: RoommateGenderOption;
  preferredRoommateTraits: RoommateTraitKey[];
  preferredHouseholdVibe: HouseholdVibeOption;
  preferredGuestPolicy: GuestPolicyOption;
  additionalExpectations: string;

  updatedAt: string;
}

export interface QuestionnaireDraft {
  gender: UserGenderOption | '';
  age: string;
  hometown: string;
  occupationStatus: OccupationStatus | '';
  institutionOrEmployer: string;
  preferredDistricts: CambodianDistrict[];
  moveInDate: string;

  budgetMinUsd: number;
  budgetMaxUsd: number;
  preferredRoomType: PreferredRoomTypeOption | '';
  accommodationTypes: AccommodationStyle[];
  requiredFacilities: FacilityKey[];
  furnishing: FurnishingOption | '';

  cleanliness: CleanlinessOption | '';
  sleepSchedule: SleepScheduleOption | '';
  smoking: SmokingOption | '';
  studyHabit: StudyHabitOption | '';
  socialHabit: SocialHabitOption | '';
  petPreference: PetPreferenceOption | '';

  preferredRoommateGender: RoommateGenderOption | '';
  preferredRoommateTraits: RoommateTraitKey[];
  preferredHouseholdVibe: HouseholdVibeOption | '';
  preferredGuestPolicy: GuestPolicyOption | '';
  additionalExpectations: string;
}
