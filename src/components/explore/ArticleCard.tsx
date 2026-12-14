import { Bookmark, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatArticleDate, getCategoryInfo } from '../../data/articles';
import type { ExploreArticle } from '../../types';
import { Avatar, Badge } from '../ui';

interface ArticleCardProps {
  article: ExploreArticle;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
  highlightRank?: number;
}

export function ArticleCard({
  article,
  isBookmarked,
  onToggleBookmark,
  highlightRank,
}: ArticleCardProps) {
  const categoryInfo = getCategoryInfo(article.category);
  const articleUrl = `/explore/${article.slug}`;

  return (
    <article className="group flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#E5E3DA] shadow-[0_2px_12px_rgba(32,32,32,0.04)] overflow-hidden transition-all duration-150 hover:border-[#242424] hover:shadow-[4px_4px_0px_#242424] hover:-translate-y-0.5">
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F8F7F2] border-b border-[#E5E3DA]">
        <Link
          to={articleUrl}
          className="block h-full w-full focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#242424]"
        >
          <img
            src={article.coverImageUrl}
            alt={article.coverImageAlt}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        </Link>

        <div className="pointer-events-none absolute top-3 left-3 flex flex-wrap items-center gap-1.5">
          {highlightRank !== undefined && (
            <span className="inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold leading-none bg-[#202020] text-[#FFFFFF] border-[1.5px] border-[#242424]">
              #{highlightRank} Popular
            </span>
          )}
          <Badge variant={categoryInfo.badgeVariant} brutal>
            {article.category}
          </Badge>
        </div>

        <button
          type="button"
          onClick={() => onToggleBookmark(article.id)}
          aria-pressed={isBookmarked}
          aria-label={
            isBookmarked
              ? `Remove "${article.title}" from bookmarks`
              : `Bookmark "${article.title}"`
          }
          className={`absolute top-3 right-3 h-9 w-9 rounded-xl border-[1.5px] border-[#242424] flex items-center justify-center cursor-pointer transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
            isBookmarked
              ? 'bg-[#FFD166] text-[#202020] shadow-[2px_2px_0px_#242424]'
              : 'bg-[#FFFFFF]/95 text-[#202020] shadow-[2px_2px_0px_#242424] hover:bg-[#FFD166]'
          }`}
        >
          <Bookmark
            className="h-4 w-4"
            fill={isBookmarked ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>
      </div>

      <div className="flex-1 p-5 flex flex-col justify-between gap-4">
        <div className="space-y-2.5">
          <div className="flex items-center gap-2 text-xs text-[#737373] font-medium">
            <span className="inline-flex items-center gap-1 text-[#202020] font-semibold">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {article.readTimeMinutes} min read
            </span>
            <span aria-hidden="true">&middot;</span>
            <time dateTime={article.publishedAt}>
              {formatArticleDate(article.publishedAt)}
            </time>
          </div>

          <h3 className="font-display font-bold text-lg text-[#202020] leading-snug">
            <Link
              to={articleUrl}
              className="hover:underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] rounded"
            >
              {article.title}
            </Link>
          </h3>

          <p className="text-sm text-[#737373] leading-relaxed line-clamp-3">
            {article.shortDescription}
          </p>
        </div>

        <div className="pt-3 border-t border-[#E5E3DA] flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <Avatar
              src={article.author.avatarUrl ?? ''}
              alt={article.author.name}
              fullName={article.author.name}
              size="sm"
              brutal={false}
            />
            <span className="text-xs font-semibold text-[#202020] truncate">
              {article.author.name}
            </span>
          </div>

          <Link
            to={articleUrl}
            className="text-xs font-bold text-[#202020] hover:underline underline-offset-4 shrink-0"
          >
            Read &rarr;
          </Link>
        </div>
      </div>
    </article>
  );
}
