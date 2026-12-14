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
