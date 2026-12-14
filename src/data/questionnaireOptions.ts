import type {
  AccommodationStyle,
  CambodianDistrict,
  CleanlinessOption,
  DemoUserAccount,
  FacilityKey,
  FurnishingOption,
  GuestPolicyOption,
  HouseholdVibeOption,
  LifestyleQuestionnaireAnswers,
  OccupationStatus,
  PetPreferenceOption,
  PreferredRoomTypeOption,
  QuestionnaireDraft,
  RoommateGenderOption,
  RoommateTraitKey,
  SleepScheduleOption,
  SmokingOption,
  SocialHabitOption,
  StudyHabitOption,
  UserGenderOption,
} from '../types';

export type QuestionnaireIconKey =
  | 'GraduationCap'
  | 'Briefcase'
  | 'Laptop'
  | 'MapPin'
  | 'BedDouble'
  | 'Home'
  | 'Users'
  | 'LayoutGrid'
  | 'Building2'
  | 'Building'
  | 'Wifi'
  | 'Wind'
  | 'Bath'
  | 'Bike'
  | 'Shirt'
  | 'Utensils'
  | 'ShieldCheck'
  | 'Zap'
  | 'Sun'
  | 'BatteryCharging'
  | 'Sparkles'
  | 'CheckCircle2'
  | 'Coffee'
  | 'Sunrise'
  | 'Clock'
  | 'Moon'
  | 'RefreshCw'
  | 'Ban'
  | 'DoorOpen'
  | 'BookOpen'
  | 'HeartHandshake'
  | 'Cat'
  | 'PawPrint'
  | 'VolumeX'
  | 'Receipt'
  | 'MessageSquareHeart'
  | 'UserCheck'
  | 'DoorClosed';

export interface OptionItem<T extends string> {
  value: T;
  label: string;
  description?: string;
  icon: QuestionnaireIconKey;
}

export const USER_GENDER_OPTIONS: OptionItem<UserGenderOption>[] = [
  { value: 'Female', label: 'Female', icon: 'UserCheck' },
  { value: 'Male', label: 'Male', icon: 'UserCheck' },
  { value: 'Non-binary', label: 'Non-binary', icon: 'Users' },
  { value: 'Prefer not to say', label: 'Prefer not to say', icon: 'ShieldCheck' },
];

export const CAMBODIA_HOMETOWN_SUGGESTIONS: string[] = [
  'Phnom Penh',
  'Siem Reap',
  'Battambang',
  'Kampong Cham',
  'Kampot',
  'Kandal',
  'Preah Sihanouk',
  'Takeo',
  'International / Abroad',
];

export const OCCUPATION_STATUS_OPTIONS: OptionItem<OccupationStatus>[] = [
  {
    value: 'University Student',
    label: 'University Student',
    description: 'Studying full-time or part-time at a Cambodian university',
    icon: 'GraduationCap',
  },
  {
    value: 'Young Professional',
    label: 'Young Professional',
    description: 'Working in tech, finance, NGOs, design, or hospitality',
    icon: 'Briefcase',
  },
  {
    value: 'Intern / Recent Grad',
    label: 'Intern / Recent Grad',
    description: 'Transitioning between campus life and first full-time role',
    icon: 'Laptop',
  },
];

export const CAMBODIA_INSTITUTION_SUGGESTIONS: string[] = [
  'Royal University of Phnom Penh (RUPP)',
  'Institute of Foreign Languages (IFL)',
  'Institute of Technology of Cambodia (ITC)',
  'CamEd Business School',
  'American University of Phnom Penh (AUPP)',
  'Norton University',
  'BKK1 Tech & Design Studio',
  'Phnom Penh Finance & Banking',
];

export const PHNOM_PENH_DISTRICT_OPTIONS: OptionItem<CambodianDistrict>[] = [
  {
    value: 'Toul Kork',
    label: 'Toul Kork',
    description: 'Near RUPP, IFL & ITC campuses',
    icon: 'MapPin',
  },
  {
    value: 'Boeung Keng Kang 1 (BKK1)',
    label: 'BKK1',
    description: 'Cafés, co-working & modern condos',
    icon: 'MapPin',
  },
  {
    value: 'Boeung Keng Kang 3 (BKK3)',
    label: 'BKK3',
    description: 'Central value near Olympic Stadium',
    icon: 'MapPin',
  },
  {
    value: 'Tuol Tom Poung (Russian Market)',
    label: 'Tuol Tom Poung',
    description: 'Russian Market cafés & creative lofts',
    icon: 'MapPin',
  },
  {
    value: 'Chamkarmon',
    label: 'Chamkarmon',
    description: 'Near RULE, BBU & Monivong Blvd',
    icon: 'MapPin',
  },
  {
    value: 'Sen Sok',
    label: 'Sen Sok',
    description: 'Quiet modern streets near AEON 2 & AUPP',
    icon: 'MapPin',
  },
  {
    value: 'Russey Keo',
    label: 'Russey Keo',
    description: 'Value student residences & Camko City area',
    icon: 'MapPin',
  },
  {
    value: 'Tonle Bassac',
    label: 'Tonle Bassac',
    description: 'Near Koh Pich, AEON 1 & riverfront',
    icon: 'MapPin',
  },
  {
    value: 'Chroy Changvar',
    label: 'Chroy Changvar',
    description: 'Breezy peninsula & Norton University area',
    icon: 'MapPin',
  },
  {
    value: 'Daun Penh',
    label: 'Daun Penh',
    description: 'Historic center, UHS & riverside commute',
    icon: 'MapPin',
  },
];

export const BUDGET_PRESETS = [
  {
    id: 'budget',
    label: 'Under $150/mo',
    min: 90,
    max: 150,
    description: 'Shared rooms & student housing',
  },
  {
    id: 'standard',
    label: '$150 – $220/mo',
    min: 150,
    max: 220,
    description: 'Private rooms & twin studios',
  },
  {
    id: 'comfort',
    label: '$220 – $320/mo',
    min: 220,
    max: 320,
    description: 'Modern studios & 2BR condos',
  },
  {
    id: 'premium',
    label: '$320 – $500/mo',
    min: 320,
    max: 500,
    description: 'Serviced apartments & BKK lofts',
  },
] as const;

export const ROOM_TYPE_OPTIONS: OptionItem<PreferredRoomTypeOption>[] = [
  {
    value: 'Private Room',
    label: 'Private Room',
    description: 'Your own bedroom in a shared apartment or house',
    icon: 'DoorClosed',
  },
  {
    value: 'Studio',
    label: 'Studio Unit',
    description: 'Self-contained room with private kitchen & bath',
    icon: 'Home',
  },
  {
    value: 'Shared Bedroom',
    label: 'Shared Bedroom',
    description: 'Budget-friendly twin room with a matched roommate',
    icon: 'BedDouble',
  },
  {
    value: 'Flexible',
    label: 'Open to Either',
    description: 'Show both private studios and shared options',
    icon: 'LayoutGrid',
  },
];

export const ACCOMMODATION_STYLE_OPTIONS: OptionItem<AccommodationStyle>[] = [
  {
    value: 'Shared Apartment',
    label: 'Shared Apartment',
    description: 'Split rent & utilities in a 2BR–3BR flat',
    icon: 'Building2',
  },
  {
    value: 'Modern Condo',
    label: 'Modern Condo',
    description: 'Keycard lift, security & newer interiors',
    icon: 'Building',
  },
  {
    value: 'Student Residence',
    label: 'Student Residence',
    description: 'Campus-adjacent dorm or study-friendly building',
    icon: 'GraduationCap',
  },
  {
    value: 'Khmer Shophouse / Villa',
    label: 'Shophouse / Villa',
    description: 'Spacious local flat or gated courtyard room',
    icon: 'Home',
  },
];

export const FACILITY_OPTIONS: OptionItem<FacilityKey>[] = [
  { value: 'wifi', label: 'High-Speed Wi-Fi', icon: 'Wifi' },
  { value: 'ac', label: 'Air Conditioning', icon: 'Wind' },
  { value: 'ensuite', label: 'Private En-Suite Bath', icon: 'Bath' },
  { value: 'parking', label: 'Moto / Bike Parking', icon: 'Bike' },
  { value: 'washer', label: 'Washing Machine', icon: 'Shirt' },
  { value: 'kitchen', label: 'Kitchen / Cooking Area', icon: 'Utensils' },
  { value: 'security', label: '24/7 Security / Keycard', icon: 'ShieldCheck' },
  { value: 'edc_rate', label: 'State EDC Electricity Rate', icon: 'Zap' },
  { value: 'balcony', label: 'Balcony / Natural Light', icon: 'Sun' },
  { value: 'generator', label: 'Backup Generator', icon: 'BatteryCharging' },
];

export const FURNISHING_OPTIONS: OptionItem<FurnishingOption>[] = [
  {
    value: 'Fully Furnished',
    label: 'Fully Furnished',
    description: 'Bed, desk, wardrobe, AC & fridge ready',
    icon: 'Sparkles',
  },
  {
    value: 'Semi-Furnished',
    label: 'Semi-Furnished',
    description: 'Basic bed & AC; bring your own study setup',
    icon: 'LayoutGrid',
  },
  {
    value: 'Unfurnished',
    label: 'Unfurnished',
    description: 'Empty space for your own furniture',
    icon: 'Home',
  },
];

export const CLEANLINESS_OPTIONS: OptionItem<CleanlinessOption>[] = [
  {
    value: 'Very Tidy',
    label: 'Very Tidy',
    description: 'Dishes washed daily, common areas always neat',
    icon: 'Sparkles',
  },
  {
    value: 'Balanced',
    label: 'Balanced',
    description: 'Clean weekly routine, relaxed day-to-day',
    icon: 'CheckCircle2',
  },
  {
    value: 'Relaxed',
    label: 'Relaxed',
    description: 'Comfortable & lived-in, no strict rules',
    icon: 'Coffee',
  },
];

export const SLEEP_SCHEDULE_OPTIONS: OptionItem<SleepScheduleOption>[] = [
  {
    value: 'Early Bird (10:30 PM - 6:30 AM)',
    label: 'Early Bird',
    description: 'Asleep around 10:30 PM, up for 7 AM classes/work',
    icon: 'Sunrise',
  },
  {
    value: 'Regular (11:30 PM - 7:30 AM)',
    label: 'Regular Rhythm',
    description: 'Quiet by 11:30 PM, morning routine around 7:30 AM',
    icon: 'Clock',
  },
  {
    value: 'Night Owl (1:00 AM - 9:00 AM)',
    label: 'Night Owl',
    description: 'Productive late evenings, quieter mornings',
    icon: 'Moon',
  },
  {
    value: 'Flexible / Shift-Based',
    label: 'Flexible Schedule',
    description: 'Varies by project sprints or shift hours',
    icon: 'RefreshCw',
  },
];

export const SMOKING_OPTIONS: OptionItem<SmokingOption>[] = [
  {
    value: 'Non-Smoker',
    label: 'Non-Smoker',
    description: 'Smoke-free lifestyle indoors & outdoors',
    icon: 'Ban',
  },
  {
    value: 'Outdoor Only',
    label: 'Outdoor Only',
    description: 'Occasional smoking strictly on balcony/outside',
    icon: 'Wind',
  },
  {
    value: 'Smoker',
    label: 'Smoker',
    description: 'Comfortable with smoking-friendly balconies',
    icon: 'Coffee',
  },
];

export const STUDY_HABIT_OPTIONS: OptionItem<StudyHabitOption>[] = [
  {
    value: 'Quiet Home Focus',
    label: 'Quiet Home Focus',
    description: 'Study or work remotely from my desk often',
    icon: 'BookOpen',
  },
  {
    value: 'Campus / Café / Office Mostly',
    label: 'Campus / Café / Office',
    description: 'Usually out during the day, home to recharge',
    icon: 'Coffee',
  },
  {
    value: 'Collaborative / Study Together',
    label: 'Collaborative Study',
    description: 'Happy to share desk chats or co-study sessions',
    icon: 'Users',
  },
];

export const SOCIAL_HABIT_OPTIONS: OptionItem<SocialHabitOption>[] = [
  {
    value: 'Low-Key & Private',
    label: 'Low-Key & Private',
    description: 'Friendly hellos, mostly keep to personal space',
    icon: 'DoorClosed',
  },
  {
    value: 'Friendly & Balanced',
    label: 'Friendly & Balanced',
    description: 'Occasional dinners or coffee chats at home',
    icon: 'HeartHandshake',
  },
  {
    value: 'Social & Welcoming',
    label: 'Social & Welcoming',
    description: 'Enjoy hosting friends and shared weekend meals',
    icon: 'Users',
  },
];

export const PET_PREFERENCE_OPTIONS: OptionItem<PetPreferenceOption>[] = [
  {
    value: 'No Pets',
    label: 'No Pets',
    description: 'Prefer an allergen-free / pet-free home',
    icon: 'Ban',
  },
  {
    value: 'Cats Okay',
    label: 'Cats Okay',
    description: 'Happy living with a quiet indoor cat',
    icon: 'Cat',
  },
  {
    value: 'Pet Friendly',
    label: 'Pet Friendly',
    description: 'Open to cats or small friendly pets',
    icon: 'PawPrint',
  },
  {
    value: 'Have a Pet',
    label: 'I Have a Pet',
    description: 'Looking for pet-welcoming housing & roommates',
    icon: 'PawPrint',
  },
];

export const ROOMMATE_GENDER_OPTIONS: OptionItem<RoommateGenderOption>[] = [
  {
    value: 'Female only',
    label: 'Female Roommates',
    description: 'Match with female students or professionals',
    icon: 'UserCheck',
  },
  {
    value: 'Male only',
    label: 'Male Roommates',
    description: 'Match with male students or professionals',
    icon: 'UserCheck',
  },
  {
    value: 'Any gender',
    label: 'Any Gender',
    description: 'Focus on lifestyle & budget compatibility',
    icon: 'Users',
  },
];

export const ROOMMATE_TRAIT_OPTIONS: OptionItem<RoommateTraitKey>[] = [
  { value: 'quiet_hours', label: 'Respects Quiet Hours', icon: 'VolumeX' },
  { value: 'bills_on_time', label: 'Splits Bills On Time', icon: 'Receipt' },
  { value: 'tidy_shared', label: 'Keeps Shared Spaces Clean', icon: 'Sparkles' },
  {
    value: 'good_communicator',
    label: 'Clear Communicator',
    icon: 'MessageSquareHeart',
  },
  { value: 'student_focus', label: 'University Student', icon: 'GraduationCap' },
  { value: 'working_pro', label: 'Young Professional', icon: 'Briefcase' },
  { value: 'non_smoker', label: 'Non-Smoker', icon: 'Ban' },
  { value: 'shared_meals', label: 'Open to Sharing Meals', icon: 'Utensils' },
];

export const HOUSEHOLD_VIBE_OPTIONS: OptionItem<HouseholdVibeOption>[] = [
  {
    value: 'Independent Roommates',
    label: 'Independent',
    description: 'Polite, respectful coexistence with separate routines',
    icon: 'DoorClosed',
  },
  {
    value: 'Occasional Hangouts',
    label: 'Occasional Hangouts',
    description: 'Friendly chats, coffee, or weekend cooking together',
    icon: 'Coffee',
  },
  {
    value: 'Close Friends Household',
    label: 'Close Household',
    description: 'Community vibe with shared meals & activities',
    icon: 'HeartHandshake',
  },
];

export const GUEST_POLICY_OPTIONS: OptionItem<GuestPolicyOption>[] = [
  {
    value: 'Rare Guests Only',
    label: 'Rare Guests Only',
    description: 'Keep home peaceful and mostly private',
    icon: 'ShieldCheck',
  },
  {
    value: 'Daytime Friends Welcome',
    label: 'Daytime Guests OK',
    description: 'Study/day visits fine; ask ahead for overnight',
    icon: 'Sun',
  },
  {
    value: 'Open & Flexible',
    label: 'Open & Flexible',
    description: 'Friends & family welcome with basic courtesy',
    icon: 'DoorOpen',
  },
];

export const EXPECTATION_QUICK_CHIPS: string[] = [
  'Split EDC electricity & water evenly each month',
  'Quiet hours after 10:30 PM on weekdays',
  'Weekly shared cleaning schedule for kitchen & living room',
  'Give a quick Telegram message before inviting guests over',
];

export function getFacilityLabel(key: FacilityKey): string {
  return FACILITY_OPTIONS.find((item) => item.value === key)?.label ?? key;
}

export function getRoommateTraitLabel(key: RoommateTraitKey): string {
  return ROOMMATE_TRAIT_OPTIONS.find((item) => item.value === key)?.label ?? key;
}

export function createBlankQuestionnaireDraft(
  defaultInstitution = ''
): QuestionnaireDraft {
  return {
    gender: '',
    age: '',
    hometown: '',
    occupationStatus: '',
    institutionOrEmployer: defaultInstitution,
    preferredDistricts: [],
    moveInDate: '',

    budgetMinUsd: 130,
    budgetMaxUsd: 220,
    preferredRoomType: '',
    accommodationTypes: [],
    requiredFacilities: ['wifi', 'ac'],
    furnishing: '',

    cleanliness: '',
    sleepSchedule: '',
    smoking: '',
    studyHabit: '',
    socialHabit: '',
    petPreference: '',

    preferredRoommateGender: '',
    preferredRoommateTraits: [],
    preferredHouseholdVibe: '',
    preferredGuestPolicy: '',
    additionalExpectations: '',
  };
}

export function answersToDraft(
  answers: LifestyleQuestionnaireAnswers
): QuestionnaireDraft {
  return {
    gender: answers.gender ?? '',
    age: answers.age ? String(answers.age) : '',
    hometown: answers.hometown ?? '',
    occupationStatus: answers.occupationStatus,
    institutionOrEmployer: answers.institutionOrEmployer,
    preferredDistricts: [...answers.preferredDistricts],
    moveInDate: answers.moveInDate,

    budgetMinUsd: answers.budgetMinUsd,
    budgetMaxUsd: answers.budgetMaxUsd,
    preferredRoomType: answers.preferredRoomType,
    accommodationTypes: [...answers.accommodationTypes],
    requiredFacilities: [...answers.requiredFacilities],
    furnishing: answers.furnishing,

    cleanliness: answers.cleanliness,
    sleepSchedule: answers.sleepSchedule,
    smoking: answers.smoking,
    studyHabit: answers.studyHabit,
    socialHabit: answers.socialHabit,
    petPreference: answers.petPreference,

    preferredRoommateGender: answers.preferredRoommateGender,
    preferredRoommateTraits: [...answers.preferredRoommateTraits],
    preferredHouseholdVibe: answers.preferredHouseholdVibe,
    preferredGuestPolicy: answers.preferredGuestPolicy,
    additionalExpectations: answers.additionalExpectations,
  };
}

export function deriveQuestionnaireAnswersFromAccount(
  acc: Partial<DemoUserAccount>
): LifestyleQuestionnaireAnswers {
  const prefs = acc.roommatePreferences;
  const smoking: SmokingOption =
    prefs?.smokingPolicy === 'Outdoor only'
      ? 'Outdoor Only'
      : prefs?.smokingPolicy === 'Flexible'
        ? 'Smoker'
        : 'Non-Smoker';

  const petPreference: PetPreferenceOption =
    prefs?.petPolicy === 'Cats okay'
      ? 'Cats Okay'
      : prefs?.petPolicy === 'Pet friendly'
        ? 'Pet Friendly'
        : 'No Pets';

  const sleepSchedule: SleepScheduleOption =
    prefs?.sleepSchedule?.includes('Night Owl')
      ? 'Night Owl (1:00 AM - 9:00 AM)'
      : prefs?.sleepSchedule?.includes('Early Bird')
        ? 'Early Bird (10:30 PM - 6:30 AM)'
        : 'Regular (11:30 PM - 7:30 AM)';

  return {
    gender: acc.gender ?? (acc.id === 'demo-dara' ? 'Male' : 'Female'),
    age: acc.age ?? 21,
    hometown: acc.hometown ?? 'Siem Reap',
    occupationStatus:
      acc.roleType === 'Young Professional'
        ? 'Young Professional'
        : 'University Student',
    institutionOrEmployer:
      acc.organization || 'Royal University of Phnom Penh (RUPP)',
    preferredDistricts: prefs?.preferredDistricts?.length
      ? prefs.preferredDistricts
      : [acc.currentDistrict || 'Toul Kork'],
    moveInDate: prefs?.moveInDate || '2027-01-15',

    budgetMinUsd: prefs?.budgetMinUsd ?? 130,
    budgetMaxUsd: prefs?.budgetMaxUsd ?? 220,
    preferredRoomType:
      acc.roleType === 'Young Professional' ? 'Studio' : 'Private Room',
    accommodationTypes: ['Shared Apartment', 'Modern Condo'],
    requiredFacilities: ['wifi', 'ac', 'parking', 'washer'],
    furnishing: 'Fully Furnished',

    cleanliness: prefs?.cleanlinessLevel ?? 'Balanced',
    sleepSchedule,
    smoking,
    studyHabit:
      acc.roleType === 'Young Professional'
        ? 'Campus / Café / Office Mostly'
        : 'Quiet Home Focus',
    socialHabit: 'Friendly & Balanced',
    petPreference,

    preferredRoommateGender: prefs?.genderPreference ?? 'Any gender',
    preferredRoommateTraits: [
      'quiet_hours',
      'bills_on_time',
      'tidy_shared',
      'good_communicator',
    ],
    preferredHouseholdVibe: 'Occasional Hangouts',
    preferredGuestPolicy: 'Daytime Friends Welcome',
    additionalExpectations: '',
    updatedAt: '',
  };
}
