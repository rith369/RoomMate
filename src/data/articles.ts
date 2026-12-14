import type {
  ArticleCategory,
  ArticleCategoryInfo,
  ExploreArticle,
} from '../types';
import { LIVING_AND_FINANCE_ARTICLES } from './articlesLivingAndFinance';
import { SKILLS_SAFETY_ROOMMATES_DECOR_ARTICLES } from './articlesSkillsSafetyRoommatesDecor';

export const ARTICLE_CATEGORIES: ArticleCategoryInfo[] = [
  {
    id: 'cat-living-alone',
    name: 'Living Alone',
    shortDescription: 'Move-in prep, routines, and solo room essentials.',
    iconName: 'Home',
    badgeVariant: 'lime',
    accentClass: 'bg-[#B9E769]/35',
  },
  {
    id: 'cat-financial-management',
    name: 'Financial Management',
    shortDescription: 'Monthly budgets, deposits, and rental savings.',
    iconName: 'Wallet',
    badgeVariant: 'highlight',
    accentClass: 'bg-[#FFD166]/40',
  },
  {
    id: 'cat-daily-life-skills',
    name: 'Daily Life Skills',
    shortDescription: 'Budget cooking, tidying habits, and laundry care.',
    iconName: 'Utensils',
    badgeVariant: 'blue',
    accentClass: 'bg-[#A8C7FA]/35',
  },
  {
    id: 'cat-safety-tips',
    name: 'Safety Tips',
    shortDescription: 'Neighborhood checks, locks, and viewing audits.',
    iconName: 'ShieldCheck',
    badgeVariant: 'highlight',
    accentClass: 'bg-[#FFD166]/40',
  },
  {
    id: 'cat-living-with-roommates',
    name: 'Living with Roommates',
    shortDescription: 'House rules, communication, and fair bill splits.',
    iconName: 'Users',
    badgeVariant: 'lime',
    accentClass: 'bg-[#B9E769]/35',
  },
  {
    id: 'cat-home-decoration',
    name: 'Home Decoration',
    shortDescription: 'Cozy budget styling and deposit-safe upgrades.',
    iconName: 'Sparkles',
    badgeVariant: 'blue',
    accentClass: 'bg-[#A8C7FA]/35',
  },
];

export const ARTICLES: ExploreArticle[] = [
  ...LIVING_AND_FINANCE_ARTICLES,
  ...SKILLS_SAFETY_ROOMMATES_DECOR_ARTICLES,
];

export function getCategoryInfo(category: ArticleCategory): ArticleCategoryInfo {
  return (
    ARTICLE_CATEGORIES.find((item) => item.name === category) ??
    ARTICLE_CATEGORIES[0]
  );
}

export function getArticleBySlugOrId(
  slugOrId: string | undefined
): ExploreArticle | undefined {
  if (!slugOrId) return undefined;
  return ARTICLES.find(
    (article) => article.slug === slugOrId || article.id === slugOrId
  );
}

export function getRelatedArticles(
  currentArticle: ExploreArticle,
  limit = 3
): ExploreArticle[] {
  const sameCategory = ARTICLES.filter(
    (item) =>
      item.id !== currentArticle.id && item.category === currentArticle.category
  );

  const others = ARTICLES.filter(
    (item) =>
      item.id !== currentArticle.id && item.category !== currentArticle.category
  ).sort((a, b) => b.popularityScore - a.popularityScore);

  return [...sameCategory, ...others].slice(0, limit);
}

export function formatArticleDate(isoDate: string): string {
  const parsed = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(parsed.getTime())) return isoDate;
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(parsed);
}
