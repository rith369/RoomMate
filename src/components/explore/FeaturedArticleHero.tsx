import { ArrowRight, Bookmark, Clock, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';
import { formatArticleDate, getCategoryInfo } from '../../data/articles';
import type { ExploreArticle } from '../../types';
import { Avatar, Badge, Button, Card } from '../ui';

interface FeaturedArticleHeroProps {
  article: ExploreArticle;
  isBookmarked: boolean;
  onToggleBookmark: (articleId: string) => void;
}

export function FeaturedArticleHero({
  article,
  isBookmarked,
  onToggleBookmark,
}: FeaturedArticleHeroProps) {
  const categoryInfo = getCategoryInfo(article.category);
  const articleUrl = `/explore/${article.slug}`;

  return (
    <Card variant="featured" padding="none" className="overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[360px] bg-[#F8F7F2] border-b-2 lg:border-b-0 lg:border-r-2 border-[#242424] overflow-hidden">
          <Link to={articleUrl} className="block h-full w-full">
            <img
              src={article.coverImageUrl}
              alt={article.coverImageAlt}
              fetchPriority="high"
              className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
            />
          </Link>

          <div className="pointer-events-none absolute top-4 left-4 flex flex-wrap items-center gap-2">
            <Badge variant="lime" brutal>
              <Sparkles className="h-3 w-3" aria-hidden="true" />
              Featured Guide
            </Badge>
            <Badge variant={categoryInfo.badgeVariant} brutal>
              {article.category}
            </Badge>
          </div>
        </div>

        <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 bg-[#FFFFFF]">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-[#737373]">
              <span className="inline-flex items-center gap-1 font-semibold text-[#202020]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {article.readTimeMinutes} min read
              </span>
              <span aria-hidden="true">&middot;</span>
              <time dateTime={article.publishedAt}>
                {formatArticleDate(article.publishedAt)}
              </time>
            </div>

            <h2 className="font-display font-bold text-2xl sm:text-3xl text-[#202020] tracking-tight leading-tight">
              <Link
                to={articleUrl}
                className="hover:underline decoration-2 underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] rounded"
              >
                {article.title}
              </Link>
            </h2>

            <p className="text-sm sm:text-base text-[#737373] leading-relaxed">
              {article.shortDescription}
            </p>
          </div>

          <div className="space-y-5">
            <div className="flex items-center gap-3 pt-4 border-t border-[#E5E3DA]">
              <Avatar
                src={article.author.avatarUrl ?? ''}
                alt={article.author.name}
                fullName={article.author.name}
                size="md"
              />
              <div className="min-w-0">
                <p className="text-sm font-bold text-[#202020] truncate">
                  {article.author.name}
                </p>
                <p className="text-xs text-[#737373] truncate">
                  {article.author.role}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <Link
                to={articleUrl}
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#B9E769] text-[#202020] text-sm font-semibold border-2 border-[#242424] shadow-[3px_3px_0px_#242424] transition-all duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#242424] active:translate-x-[2px] active:translate-y-[2px] active:shadow-[1px_1px_0px_#242424] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
              >
                <span>Read Full Guide</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Button
                variant={isBookmarked ? 'highlight' : 'brutal-outline'}
                size="md"
                aria-pressed={isBookmarked}
                onClick={() => onToggleBookmark(article.id)}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={isBookmarked ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>{isBookmarked ? 'Bookmarked' : 'Bookmark'}</span>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
