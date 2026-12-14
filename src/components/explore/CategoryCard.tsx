import {
  Home,
  ShieldCheck,
  Sparkles,
  Users,
  Utensils,
  Wallet,
} from 'lucide-react';
import type {
  ArticleCategory,
  ArticleCategoryInfo,
  CategoryIconName,
} from '../../types';

const CATEGORY_ICONS: Record<CategoryIconName, typeof Home> = {
  Home,
  Wallet,
  Utensils,
  ShieldCheck,
  Users,
  Sparkles,
};

interface CategoryCardProps {
  category: ArticleCategoryInfo;
  articleCount: number;
  isActive: boolean;
  onSelect: (categoryName: ArticleCategory) => void;
}

export function CategoryCard({
  category,
  articleCount,
  isActive,
  onSelect,
}: CategoryCardProps) {
  const Icon = CATEGORY_ICONS[category.iconName];

  return (
    <button
      type="button"
      aria-pressed={isActive}
      onClick={() => onSelect(category.name)}
      className={`group w-full text-left rounded-2xl p-4 transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] flex flex-col justify-between gap-3 ${
        isActive
          ? 'bg-[#B9E769] text-[#202020] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] -translate-y-0.5'
          : 'bg-[#FFFFFF] text-[#202020] border border-[#E5E3DA] shadow-[0_2px_10px_rgba(32,32,32,0.03)] hover:border-[#242424] hover:shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5'
      }`}
    >
      <div className="flex items-start justify-between gap-2">
        <span
          className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 border-[1.5px] border-[#242424] ${
            isActive ? 'bg-[#FFFFFF]' : category.accentClass
          }`}
        >
          <Icon className="h-5 w-5 text-[#202020]" aria-hidden="true" />
        </span>
        <span
          className={`inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold leading-none border ${
            isActive
              ? 'bg-[#202020] text-[#FFFFFF] border-[#202020]'
              : 'bg-[#F8F7F2] text-[#202020] border-[#E5E3DA]'
          }`}
        >
          {articleCount} {articleCount === 1 ? 'guide' : 'guides'}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="font-display font-bold text-sm sm:text-base text-[#202020] leading-snug">
          {category.name}
        </h3>
        <p
          className={`text-xs leading-relaxed ${
            isActive ? 'text-[#202020]/85 font-medium' : 'text-[#737373]'
          }`}
        >
          {category.shortDescription}
        </p>
      </div>
    </button>
  );
}
