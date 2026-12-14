import type { AccommodationStyle, FacilityKey, FurnishingOption } from './questionnaire';

export type CambodianDistrict =
  | 'Toul Kork'
  | 'Boeung Keng Kang 1 (BKK1)'
  | 'Boeung Keng Kang 3 (BKK3)'
  | 'Tuol Tom Poung (Russian Market)'
  | 'Chamkarmon'
  | 'Sen Sok'
  | 'Russey Keo'
  | 'Chroy Changvar'
  | 'Tonle Bassac'
  | 'Daun Penh';

export type PhnomPenhAreaGroup =
  | 'Toul Kork'
  | 'Boeung Keng Kang'
  | 'Chamkarmon'
  | 'Sen Sok'
  | 'Russey Keo'
  | 'Daun Penh'
  | 'Tonle Bassac';

export type RoomCategory =
  | 'Studio'
  | 'Private Room'
  | 'Shared Room'
  | 'Shared Apartment'
  | 'Student Residence';

export type AvailabilityStatus =
  | 'Available Now'
  | 'Available Soon'
  | 'Last Spot Left';

export interface SavedRoomSummary {
  id: string;
  title: string;
  district: CambodianDistrict;
  street: string;
  monthlyRentUsd: number;
  roomType: RoomCategory;
  highlights: string[];
  savedAt: string;
}

export interface RoomRatingBreakdown {
  cleanliness: number;
  location: number;
  facilities: number;
  communication: number;
  valueForMoney: number;
}

export interface RoomDemoReview {
  id: string;
  reviewerName: string;
  reviewerRole: string;
  reviewerAvatar: string;
  rating: number;
  date: string;
  comment: string;
}

export interface PropertyOwnerInfo {
  name: string;
  role: string;
  avatarUrl: string;
  responseRate: string;
  responseTime: string;
  phone: string;
  languages: string[];
  verifiedHost: boolean;
}

export interface RoomListing {
  id: string;
  title: string;
  district: CambodianDistrict;
  areaGroup: PhnomPenhAreaGroup;
  street: string;
  fullAddress: string;
  campusProximity: string;
  monthlyRentUsd: number;
  depositUsd: number;
  depositTerms: string;
  electricityRate: string;
  waterWifiTerms: string;
  roomType: RoomCategory;
  accommodationStyle: AccommodationStyle;
  furnishing: FurnishingOption;
  sizeSqm: number;
  floorLabel: string;
  bedSetup: string;
  bathroomType: string;
  minLeaseMonths: number;
  availabilityStatus: AvailabilityStatus;
  availableFrom: string;
  isFeatured: boolean;
  listedDate: string;
  coordinates: [number, number];
  imageUrl: string;
  galleryImages: string[];
  facilities: FacilityKey[];
  highlights: string[];
  shortDescription: string;
  fullDescription: string;
  rentalRules: string[];
  averageRating: number;
  reviewCount: number;
  ratingBreakdown: RoomRatingBreakdown;
  reviews: RoomDemoReview[];
  owner: PropertyOwnerInfo;
}
