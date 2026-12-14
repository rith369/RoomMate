import { useEffect } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  Lightbulb,
  ListChecks,
  ListOrdered,
} from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { ArticleCard } from '../components/explore';
import { Avatar, Badge, Button, Card } from '../components/ui';
import {
  formatArticleDate,
  getArticleBySlugOrId,
  getCategoryInfo,
  getRelatedArticles,
} from '../data/articles';
import { useExploreBookmarks } from '../hooks/useExploreBookmarks';
import type { ArticleSectionCallout } from '../types';

const CALLOUT_STYLES: Record<
  ArticleSectionCallout['tone'],
  { variant: 'tinted-lime' | 'tinted-highlight' | 'tinted-blue'; Icon: typeof Lightbulb }
> = {
  tip: { variant: 'tinted-lime', Icon: Lightbulb },
  warning: { variant: 'tinted-highlight', Icon: AlertTriangle },
  checklist: { variant: 'tinted-blue', Icon: ListChecks },
};

export function ArticleDetails() {
  const { articleSlug } = useParams<{ articleSlug: string }>();
  const article = getArticleBySlugOrId(articleSlug);
  const { isBookmarked, toggleBookmark } = useExploreBookmarks();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [articleSlug]);

  useEffect(() => {
    document.title = article
      ? `${article.title} — Explore | RoomMate`
      : 'Article Not Found — Explore | RoomMate';
  }, [article]);

  if (!article) {
    return (
      <div className="max-w-2xl mx-auto py-8">
        <Card variant="featured" padding="lg" className="text-center space-y-4">
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#202020]">
            Article Not Found
          </h1>
          <p className="text-sm sm:text-base text-[#737373]">
            The guide you are looking for may have moved or the link is incomplete.
          </p>
          <div className="pt-2">
            <Link
              to="/explore"
              className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#B9E769] text-[#202020] text-sm font-semibold border-2 border-[#242424] shadow-[3px_3px_0px_#242424] hover:-translate-y-0.5 transition-all"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to Explore</span>
            </Link>
          </div>
        </Card>
      </div>
    );
  }

  const categoryInfo = getCategoryInfo(article.category);
  const bookmarked = isBookmarked(article.id);
  const relatedArticles = getRelatedArticles(article, 3);
  const showTableOfContents = article.sections.length >= 2;

  return (
    <div className="space-y-10">
      {/* Top Navigation & Breadcrumb */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/explore"
          className="inline-flex items-center justify-center gap-2 h-10 px-4 rounded-xl bg-[#FFFFFF] text-[#202020] text-sm font-semibold border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Explore</span>
        </Link>

        <Link
          to={`/explore?category=${encodeURIComponent(article.category)}`}
          className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] rounded-full"
        >
          <Badge variant={categoryInfo.badgeVariant} brutal>
            {article.category}
          </Badge>
        </Link>
      </div>

      {/* Article Header */}
      <header className="space-y-5 max-w-4xl">
        <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm font-medium text-[#737373]">
          <Badge variant={categoryInfo.badgeVariant} brutal>
            {article.category}
          </Badge>
          <span className="inline-flex items-center gap-1.5 font-semibold text-[#202020]">
            <Clock className="h-4 w-4" aria-hidden="true" />
            {article.readTimeMinutes} min read
          </span>
          <span aria-hidden="true">&middot;</span>
          <time dateTime={article.publishedAt}>
            Published {formatArticleDate(article.publishedAt)}
          </time>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-[2.6rem] font-display font-bold text-[#202020] tracking-tight leading-tight">
          {article.title}
        </h1>

        <p className="text-base sm:text-lg text-[#737373] leading-relaxed">
          {article.shortDescription}
        </p>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <Avatar
              src={article.author.avatarUrl ?? ''}
              alt={article.author.name}
              fullName={article.author.name}
              size="md"
              verified
            />
            <div>
              <p className="text-sm font-bold text-[#202020]">
                {article.author.name}
              </p>
              <p className="text-xs text-[#737373]">{article.author.role}</p>
            </div>
          </div>

          <Button
            variant={bookmarked ? 'highlight' : 'brutal-outline'}
            size="md"
            aria-pressed={bookmarked}
            onClick={() => toggleBookmark(article.id)}
          >
            <Bookmark
              className="h-4 w-4"
              fill={bookmarked ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
            <span>{bookmarked ? 'Bookmarked' : 'Bookmark Article'}</span>
          </Button>
        </div>
      </header>

      {/* Large Cover Image */}
      <figure className="space-y-2">
        <Card variant="featured" padding="none" className="overflow-hidden">
          <img
            src={article.coverImageUrl}
            alt={article.coverImageAlt}
            fetchPriority="high"
            className="w-full aspect-[16/9] max-h-[480px] object-cover bg-[#F8F7F2]"
          />
        </Card>
      </figure>

      {/* Article Body + Sticky Table of Contents */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Mobile / Tablet Table of Contents */}
        {showTableOfContents && (
          <div className="lg:hidden">
            <Card variant="clean" padding="md" className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-display font-bold text-[#202020]">
                <ListOrdered className="h-4 w-4" aria-hidden="true" />
                <span>Table of Contents</span>
              </div>
              <nav aria-label="Table of contents mobile">
                <ol className="space-y-2 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="inline-flex items-baseline gap-2 text-[#202020] hover:underline underline-offset-4"
                      >
                        <span className="font-bold text-xs text-[#737373]">
                          0{idx + 1}.
                        </span>
                        <span>{section.heading}</span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Card>
          </div>
        )}

        {/* Main Reading Column */}
        <article className="lg:col-span-8 space-y-8">
          {/* Key Takeaways */}
          <Card variant="tinted-lime" padding="md" className="space-y-3">
            <h2 className="text-lg font-display font-bold text-[#202020]">
              Key Takeaways
            </h2>
            <ul className="space-y-2">
              {article.keyTakeaways.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-[#202020] leading-relaxed"
                >
                  <CheckCircle2
                    className="h-4 w-4 shrink-0 mt-1 text-[#202020]"
                    aria-hidden="true"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </Card>

          {/* Sections */}
          <Card variant="clean" padding="lg" className="space-y-10">
            {article.sections.map((section) => {
              const calloutStyle = section.callout
                ? CALLOUT_STYLES[section.callout.tone]
                : null;
              const CalloutIcon = calloutStyle?.Icon;

              return (
                <section
                  key={section.id}
                  aria-labelledby={section.id}
                  className="space-y-4"
                >
                  <h2
                    id={section.id}
                    className="scroll-mt-24 text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
                  >
                    {section.heading}
                  </h2>

                  <div className="space-y-4 text-base text-[#202020]/90 leading-relaxed">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="space-y-2.5 pl-1 pt-1">
                      {section.bullets.map((bullet) => (
                        <li
                          key={bullet}
                          className="flex items-start gap-3 text-sm sm:text-base text-[#202020] leading-relaxed"
                        >
                          <span
                            className="mt-2 h-2 w-2 rounded-full bg-[#B9E769] border border-[#242424] shrink-0"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {section.image && (
                    <figure className="pt-2 space-y-2">
                      <div className="rounded-2xl overflow-hidden border border-[#E5E3DA] bg-[#F8F7F2]">
                        <img
                          src={section.image.src}
                          alt={section.image.alt}
                          loading="lazy"
                          className="w-full aspect-[16/10] object-cover"
                        />
                      </div>
                      <figcaption className="text-xs text-[#737373] italic">
                        {section.image.caption}
                      </figcaption>
                    </figure>
                  )}

                  {section.callout && calloutStyle && CalloutIcon && (
                    <Card
                      variant={calloutStyle.variant}
                      padding="md"
                      className="mt-2"
                    >
                      <div className="flex items-start gap-3">
                        <CalloutIcon
                          className="h-5 w-5 text-[#202020] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <div className="space-y-1">
                          <h3 className="text-sm font-display font-bold text-[#202020]">
                            {section.callout.title}
                          </h3>
                          <p className="text-sm text-[#202020]/85 leading-relaxed">
                            {section.callout.text}
                          </p>
                        </div>
                      </div>
                    </Card>
                  )}
                </section>
              );
            })}

            {/* Author Bio & Bottom Actions */}
            <div className="pt-6 border-t border-[#E5E3DA] space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 p-4 rounded-2xl bg-[#F8F7F2] border border-[#E5E3DA]">
                <Avatar
                  src={article.author.avatarUrl ?? ''}
                  alt={article.author.name}
                  fullName={article.author.name}
                  size="lg"
                  verified
                />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#737373]">
                    Written by
                  </p>
                  <p className="text-base font-display font-bold text-[#202020]">
                    {article.author.name} &middot;{' '}
                    <span className="font-sans text-sm font-medium text-[#737373]">
                      {article.author.role}
                    </span>
                  </p>
                  <p className="text-sm text-[#737373] leading-relaxed">
                    {article.author.bio}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Link
                  to="/explore"
                  className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl bg-[#FFFFFF] text-[#202020] text-sm font-semibold border-2 border-[#242424] shadow-[2px_2px_0px_#242424] hover:-translate-y-0.5 hover:shadow-[3px_3px_0px_#242424] transition-all"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to Explore</span>
                </Link>

                <Button
                  variant={bookmarked ? 'highlight' : 'primary'}
                  size="md"
                  aria-pressed={bookmarked}
                  onClick={() => toggleBookmark(article.id)}
                >
                  <Bookmark
                    className="h-4 w-4"
                    fill={bookmarked ? 'currentColor' : 'none'}
                    aria-hidden="true"
                  />
                  <span>
                    {bookmarked ? 'Saved in Bookmarks' : 'Bookmark This Guide'}
                  </span>
                </Button>
              </div>
            </div>
          </Card>
        </article>

        {/* Desktop Sticky Sidebar */}
        <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-5">
          {showTableOfContents && (
            <Card variant="featured" padding="md" className="space-y-3">
              <div className="flex items-center gap-2 pb-2 border-b border-[#E5E3DA]">
                <ListOrdered className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                <h2 className="text-base font-display font-bold text-[#202020]">
                  Table of Contents
                </h2>
              </div>

              <nav aria-label="Table of contents">
                <ol className="space-y-2.5 text-sm">
                  {article.sections.map((section, idx) => (
                    <li key={section.id}>
                      <a
                        href={`#${section.id}`}
                        className="group flex items-start gap-2.5 text-[#737373] hover:text-[#202020] transition-colors"
                      >
                        <span className="mt-0.5 px-1.5 py-0.5 rounded bg-[#F8F7F2] border border-[#E5E3DA] text-[11px] font-bold text-[#202020] group-hover:bg-[#B9E769] group-hover:border-[#242424] transition-colors">
                          0{idx + 1}
                        </span>
                        <span className="leading-snug group-hover:underline underline-offset-4">
                          {section.heading}
                        </span>
                      </a>
                    </li>
                  ))}
                </ol>
              </nav>
            </Card>
          )}

          <Card variant="clean" padding="md" className="space-y-3">
            <h2 className="text-sm font-display font-bold text-[#202020]">
              Save for Move-In Day
            </h2>
            <p className="text-xs text-[#737373] leading-relaxed">
              Bookmark this guide to keep it in your Explore reading list across page refreshes.
            </p>
            <Button
              variant={bookmarked ? 'highlight' : 'brutal-outline'}
              size="sm"
              fullWidth
              aria-pressed={bookmarked}
              onClick={() => toggleBookmark(article.id)}
            >
              <Bookmark
                className="h-4 w-4"
                fill={bookmarked ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
              <span>{bookmarked ? 'Bookmarked' : 'Bookmark Guide'}</span>
            </Button>
          </Card>
        </aside>
      </div>

      {/* Related Articles */}
      <section aria-labelledby="related-articles-heading" className="space-y-5 pt-4 border-t border-[#E5E3DA]">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="related-articles-heading"
              className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
            >
              Related Articles
            </h2>
            <p className="text-sm text-[#737373]">
              Keep reading helpful guides for independent living.
            </p>
          </div>
          <Link
            to="/explore"
            className="text-sm font-bold text-[#202020] hover:underline underline-offset-4"
          >
            Browse all guides &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {relatedArticles.map((related) => (
            <ArticleCard
              key={related.id}
              article={related}
              isBookmarked={isBookmarked(related.id)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>
    </div>
  );
}
