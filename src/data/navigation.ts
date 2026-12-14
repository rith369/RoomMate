export type NavIconName =
  | 'Building2'
  | 'Compass'
  | 'Users'
  | 'CalendarCheck2'
  | 'UserCircle2';

export interface NavSectionItem {
  id: 'find-room' | 'explore' | 'find-roommates' | 'my-bookings' | 'profile';
  label: string;
  path: string;
  iconName: NavIconName;
  stepNumber: number;
  summary: string;
}

export const MAIN_NAV_ITEMS: NavSectionItem[] = [
  {
    id: 'find-room',
    label: 'Find a Room',
    path: '/find-room',
    iconName: 'Building2',
    stepNumber: 1,
    summary:
      'Browse verified rooms, studios, and shared apartments across Cambodia with interactive OpenStreetMap discovery and side-by-side comparison.',
  },
  {
    id: 'explore',
    label: 'Explore',
    path: '/explore',
    iconName: 'Compass',
    stepNumber: 2,
    summary:
      'Independent-living guides, Cambodian rental contract checklists, EDC & water budgeting tips, and Phnom Penh neighborhood spotlights.',
  },
  {
    id: 'find-roommates',
    label: 'Find Roommates',
    path: '/find-roommates',
    iconName: 'Users',
    stepNumber: 3,
    summary:
      'Discover compatible roommates matched by university or work district, monthly USD budget, sleep schedule, and daily habits.',
  },
  {
    id: 'my-bookings',
    label: 'My Bookings',
    path: '/my-bookings',
    iconName: 'CalendarCheck2',
    stepNumber: 4,
    summary:
      'Track active leases, room viewing requests, refundable security deposits, and monthly USD rental payment schedules.',
  },
  {
    id: 'profile',
    label: 'Profile',
    path: '/profile',
    iconName: 'UserCircle2',
    stepNumber: 5,
    summary:
      'Manage your verified identity, saved accommodations, roommate compatibility preferences, and account settings.',
  },
];
