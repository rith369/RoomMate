import type {
  CambodianDistrict,
  CleanlinessOption,
  CompatibilityDimensionScore,
  CompatibilityMatchLabel,
  LifestyleQuestionnaireAnswers,
  PetPreferenceOption,
  RoommateCompatibilityResult,
  RoommateProfile,
  SleepScheduleOption,
  SmokingOption,
  SocialHabitOption,
} from '../types';

const DISTRICT_CLUSTERS: CambodianDistrict[][] = [
  [
    'Boeung Keng Kang 1 (BKK1)',
    'Boeung Keng Kang 3 (BKK3)',
    'Tonle Bassac',
    'Chamkarmon',
    'Tuol Tom Poung (Russian Market)',
    'Daun Penh',
  ],
  ['Toul Kork', 'Sen Sok', 'Russey Keo', 'Chroy Changvar'],
];

function areDistrictsNearby(a: CambodianDistrict, b: CambodianDistrict): boolean {
  return DISTRICT_CLUSTERS.some(
    (cluster) => cluster.includes(a) && cluster.includes(b)
  );
}

const CLEANLINESS_SCALE: Record<CleanlinessOption, number> = {
  Relaxed: 0,
  Balanced: 1,
  'Very Tidy': 2,
};

const SOCIAL_SCALE: Record<SocialHabitOption, number> = {
  'Low-Key & Private': 0,
  'Friendly & Balanced': 1,
  'Social & Welcoming': 2,
};

function scoreSleepSchedule(
  userSleep: SleepScheduleOption,
  candidateSleep: SleepScheduleOption
): number {
  if (userSleep === candidateSleep) return 15;
  if (
    userSleep === 'Flexible / Shift-Based' ||
    candidateSleep === 'Flexible / Shift-Based'
  ) {
    return 10;
  }
  const isEarly = (s: SleepScheduleOption) =>
    s.startsWith('Early Bird') ? 0 : s.startsWith('Regular') ? 1 : 2;
  const diff = Math.abs(isEarly(userSleep) - isEarly(candidateSleep));
  if (diff === 1) return 10;
  return 2;
}

function scoreSmoking(
  userSmoking: SmokingOption,
  candidateSmoking: SmokingOption
): number {
  if (userSmoking === candidateSmoking) return 10;
  if (
    (userSmoking === 'Non-Smoker' && candidateSmoking === 'Outdoor Only') ||
    (userSmoking === 'Outdoor Only' && candidateSmoking === 'Non-Smoker')
  ) {
    return 4;
  }
  if (
    (userSmoking === 'Outdoor Only' && candidateSmoking === 'Smoker') ||
    (userSmoking === 'Smoker' && candidateSmoking === 'Outdoor Only')
  ) {
    return 7;
  }
  return 0;
}

function scorePets(
  userPet: PetPreferenceOption,
  candidatePet: PetPreferenceOption
): number {
  if (userPet === candidatePet) return 5;
  if (
    (userPet === 'No Pets' && candidatePet === 'Have a Pet') ||
    (userPet === 'Have a Pet' && candidatePet === 'No Pets')
  ) {
    return 0;
  }
  if (
    (userPet === 'Cats Okay' && candidatePet === 'Pet Friendly') ||
    (userPet === 'Pet Friendly' && candidatePet === 'Cats Okay') ||
    (userPet === 'Pet Friendly' && candidatePet === 'Have a Pet') ||
    (userPet === 'Have a Pet' && candidatePet === 'Pet Friendly')
  ) {
    return 5;
  }
  if (
    (userPet === 'No Pets' && candidatePet === 'Cats Okay') ||
    (userPet === 'Cats Okay' && candidatePet === 'No Pets')
  ) {
    return 3;
  }
  return 3;
}

export function getCompatibilityLabel(score: number): CompatibilityMatchLabel {
  if (score >= 90) return 'Excellent Match';
  if (score >= 75) return 'Great Match';
  if (score >= 60) return 'Good Match';
  return 'Low Compatibility';
}

export function calculateRoommateCompatibility(
  rawPreferences: Partial<LifestyleQuestionnaireAnswers> | null | undefined,
  candidate: RoommateProfile
): RoommateCompatibilityResult {
  const userMin =
    typeof rawPreferences?.budgetMinUsd === 'number' &&
    rawPreferences.budgetMinUsd > 0
      ? rawPreferences.budgetMinUsd
      : 130;
  const userMax =
    typeof rawPreferences?.budgetMaxUsd === 'number' &&
    rawPreferences.budgetMaxUsd >= userMin
      ? rawPreferences.budgetMaxUsd
      : Math.max(userMin + 80, 220);

  const userDistricts: CambodianDistrict[] =
    rawPreferences?.preferredDistricts &&
    rawPreferences.preferredDistricts.length > 0
      ? rawPreferences.preferredDistricts
      : ['Toul Kork'];

  const userCleanliness: CleanlinessOption =
    rawPreferences?.cleanliness ?? 'Balanced';
  const userSleep: SleepScheduleOption =
    rawPreferences?.sleepSchedule ?? 'Regular (11:30 PM - 7:30 AM)';
  const userSmoking: SmokingOption = rawPreferences?.smoking ?? 'Non-Smoker';
  const userSocial: SocialHabitOption =
    rawPreferences?.socialHabit ?? 'Friendly & Balanced';
  const userPet: PetPreferenceOption =
    rawPreferences?.petPreference ?? 'No Pets';

  // 1. Budget compatibility (25%)
  const overlapLow = Math.max(userMin, candidate.budgetMinUsd);
  const overlapHigh = Math.min(userMax, candidate.budgetMaxUsd);
  let budgetPoints = 0;
  if (overlapHigh >= overlapLow) {
    const overlapSpan = Math.max(1, overlapHigh - overlapLow);
    const smallerRange = Math.max(
      1,
      Math.min(
        userMax - userMin || 1,
        candidate.budgetMaxUsd - candidate.budgetMinUsd || 1
      )
    );
    const coverage = Math.min(1, overlapSpan / smallerRange);
    budgetPoints = Math.round(18 + coverage * 7);
  } else {
    const gap = overlapLow - overlapHigh;
    if (gap <= 30) budgetPoints = 13;
    else if (gap <= 60) budgetPoints = 7;
    else budgetPoints = 2;
  }

  // 2. Location compatibility (20%)
  const exactDistrictMatches = userDistricts.filter((d) =>
    candidate.preferredLocations.includes(d)
  );
  let locationPoints = 4;
  if (exactDistrictMatches.length > 0) {
    locationPoints = exactDistrictMatches.length > 1 ? 20 : 19;
  } else if (
    userDistricts.some((ud) =>
      candidate.preferredLocations.some((cd) => areDistrictsNearby(ud, cd))
    )
  ) {
    locationPoints = 11;
  }

  // 3. Cleanliness compatibility (15%)
  const cleanDiff = Math.abs(
    CLEANLINESS_SCALE[userCleanliness] -
      CLEANLINESS_SCALE[candidate.cleanliness]
  );
  const cleanlinessPoints = cleanDiff === 0 ? 15 : cleanDiff === 1 ? 9 : 2;

  // 4. Sleeping schedule (15%)
  const sleepPoints = scoreSleepSchedule(userSleep, candidate.sleepSchedule);

  // 5. Smoking preference (10%)
  const smokingPoints = scoreSmoking(userSmoking, candidate.smoking);

  // 6. Social habits (10%)
  const socialDiff = Math.abs(
    SOCIAL_SCALE[userSocial] - SOCIAL_SCALE[candidate.socialHabit]
  );
  const socialPoints = socialDiff === 0 ? 10 : socialDiff === 1 ? 7 : 2;

  // 7. Pet preference (5%)
  const petPoints = scorePets(userPet, candidate.petPreference);

  const dimensions: CompatibilityDimensionScore[] = [
    {
      key: 'budget',
      label: 'Budget Compatibility',
      weightPercent: 25,
      earnedPoints: budgetPoints,
      scorePercent: Math.round((budgetPoints / 25) * 100),
      userSummary: `$${userMin}–$${userMax}/mo`,
      candidateSummary: `$${candidate.budgetMinUsd}–$${candidate.budgetMaxUsd}/mo`,
      isStrongMatch: budgetPoints >= 18,
    },
    {
      key: 'location',
      label: 'Location Compatibility',
      weightPercent: 20,
      earnedPoints: locationPoints,
      scorePercent: Math.round((locationPoints / 20) * 100),
      userSummary: userDistricts.slice(0, 2).join(', '),
      candidateSummary: candidate.preferredLocations.slice(0, 2).join(', '),
      isStrongMatch: locationPoints >= 18,
    },
    {
      key: 'cleanliness',
      label: 'Cleanliness Habits',
      weightPercent: 15,
      earnedPoints: cleanlinessPoints,
      scorePercent: Math.round((cleanlinessPoints / 15) * 100),
      userSummary: userCleanliness,
      candidateSummary: candidate.cleanliness,
      isStrongMatch: cleanlinessPoints >= 15,
    },
    {
      key: 'sleep',
      label: 'Sleeping Schedule',
      weightPercent: 15,
      earnedPoints: sleepPoints,
      scorePercent: Math.round((sleepPoints / 15) * 100),
      userSummary: userSleep.split(' (')[0],
      candidateSummary: candidate.sleepSchedule.split(' (')[0],
      isStrongMatch: sleepPoints >= 15,
    },
    {
      key: 'smoking',
      label: 'Smoking Preference',
      weightPercent: 10,
      earnedPoints: smokingPoints,
      scorePercent: Math.round((smokingPoints / 10) * 100),
      userSummary: userSmoking,
      candidateSummary: candidate.smoking,
      isStrongMatch: smokingPoints >= 10,
    },
    {
      key: 'social',
      label: 'Social Habits',
      weightPercent: 10,
      earnedPoints: socialPoints,
      scorePercent: Math.round((socialPoints / 10) * 100),
      userSummary: userSocial,
      candidateSummary: candidate.socialHabit,
      isStrongMatch: socialPoints >= 10,
    },
    {
      key: 'pets',
      label: 'Pet Preference',
      weightPercent: 5,
      earnedPoints: petPoints,
      scorePercent: Math.round((petPoints / 5) * 100),
      userSummary: userPet,
      candidateSummary: candidate.petPreference,
      isStrongMatch: petPoints >= 5,
    },
  ];

  const totalScore = Math.max(
    0,
    Math.min(
      100,
      Math.round(
        dimensions.reduce((sum, item) => sum + item.earnedPoints, 0)
      )
    )
  );

  const matchReasons: string[] = [];
  const considerations: string[] = [];

  if (budgetPoints >= 18) {
    matchReasons.push(
      `Your monthly budgets overlap comfortably ($${userMin}–$${userMax} vs $${candidate.budgetMinUsd}–$${candidate.budgetMaxUsd}/mo).`
    );
  } else if (budgetPoints < 12) {
    considerations.push(
      `Budget expectations differ ($${userMin}–$${userMax}/mo vs $${candidate.budgetMinUsd}–$${candidate.budgetMaxUsd}/mo).`
    );
  }

  if (exactDistrictMatches.length > 0) {
    matchReasons.push(
      `Both want to live in ${exactDistrictMatches.join(' & ')}.`
    );
  } else if (locationPoints >= 11) {
    matchReasons.push(
      `Preferred Phnom Penh neighborhoods are closely connected (${candidate.preferredLocations[0]}).`
    );
  } else {
    considerations.push(
      `Different target districts (${userDistricts[0]} vs ${candidate.preferredLocations[0]}).`
    );
  }

  if (cleanlinessPoints === 15) {
    matchReasons.push(
      `Shared "${candidate.cleanliness}" cleanliness standard for common spaces.`
    );
  } else if (cleanlinessPoints <= 2) {
    considerations.push(
      `Cleanliness styles differ (${userCleanliness} vs ${candidate.cleanliness}).`
    );
  }

  if (sleepPoints === 15) {
    matchReasons.push(
      `Aligned ${candidate.sleepSchedule.split(' (')[0]} sleeping schedule.`
    );
  } else if (sleepPoints <= 2) {
    considerations.push(
      `Opposite sleeping hours (${userSleep.split(' (')[0]} vs ${candidate.sleepSchedule.split(' (')[0]}).`
    );
  }

  if (smokingPoints === 10) {
    matchReasons.push(`Both prefer a ${candidate.smoking.toLowerCase()} home.`);
  } else if (smokingPoints === 0) {
    considerations.push(
      `Smoking preference mismatch (${userSmoking} vs ${candidate.smoking}).`
    );
  }

  if (socialPoints === 10) {
    matchReasons.push(
      `Same "${candidate.socialHabit}" home social rhythm.`
    );
  }

  if (petPoints === 0) {
    considerations.push(
      `Pet compatibility conflict (${userPet} vs ${candidate.petPreference}).`
    );
  }

  if (matchReasons.length === 0) {
    matchReasons.push(
      `Flexible roommate looking in ${candidate.preferredLocations[0]} around $${candidate.budgetMinUsd}–$${candidate.budgetMaxUsd}/mo.`
    );
  }

  return {
    score: totalScore,
    label: getCompatibilityLabel(totalScore),
    dimensions,
    matchReasons,
    considerations,
  };
}
