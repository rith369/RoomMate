import type { BadgeVariant } from '../components/ui';

export type ArticleCategory =
  | 'Living Alone'
  | 'Financial Management'
  | 'Daily Life Skills'
  | 'Safety Tips'
  | 'Living with Roommates'
  | 'Home Decoration';

export type ArticleSortOption = 'newest' | 'popular';

export type CategoryIconName =
  | 'Home'
  | 'Wallet'
  | 'Utensils'
  | 'ShieldCheck'
  | 'Users'
  | 'Sparkles';

export interface ArticleCategoryInfo {
  id: string;
  name: ArticleCategory;
  shortDescription: string;
  iconName: CategoryIconName;
  badgeVariant: BadgeVariant;
  accentClass: string;
}

export interface ArticleAuthor {
  name: string;
  role: string;
  avatarUrl?: string;
  bio: string;
}

export interface ArticleSectionCallout {
  title: string;
  text: string;
  tone: 'tip' | 'warning' | 'checklist';
}

export interface ArticleInlineImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  callout?: ArticleSectionCallout;
  image?: ArticleInlineImage;
}

export interface ExploreArticle {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  category: ArticleCategory;
  coverImageUrl: string;
  coverImageAlt: string;
  readTimeMinutes: number;
  publishedAt: string;
  author: ArticleAuthor;
  popularityScore: number;
  isFeatured?: boolean;
  isRecommended?: boolean;
  recommendedFor?: 'University Student' | 'Young Professional' | 'All';
  keyTakeaways: string[];
  sections: ArticleSection[];
}

export interface ExploreArticleSummary {
  id: string;
  title: string;
  category: string;
  readTimeMinutes: number;
  coverImageUrl: string;
}
