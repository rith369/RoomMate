import { useEffect, useId, useMemo, useState } from 'react';
import {
  ArrowUpDown,
  Bookmark,
  BookOpen,
  Compass,
  Flame,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
  X,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import {
  ArticleCard,
  CategoryCard,
  FeaturedArticleHero,
} from '../components/explore';
import { Badge, Button, Card } from '../components/ui';
import { ARTICLE_CATEGORIES, ARTICLES } from '../data/articles';
import { useAuth } from '../hooks/useAuth';
import { useExploreBookmarks } from '../hooks/useExploreBookmarks';
import type { ArticleCategory, ArticleSortOption } from '../types';

function isValidCategory(value: string | null): value is ArticleCategory {
  return ARTICLE_CATEGORIES.some((cat) => cat.name === value);
}

export function Explore() {
  const { currentUser } = useAuth();
  const { bookmarkedIds, bookmarkCount, isBookmarked, toggleBookmark } =
    useExploreBookmarks();
  const [searchParams, setSearchParams] = useSearchParams();

  const initialCategoryParam = searchParams.get('category');
  const [selectedCategory, setSelectedCategory] = useState<
    ArticleCategory | 'All'
  >(isValidCategory(initialCategoryParam) ? initialCategoryParam : 'All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<ArticleSortOption>('newest');
  const [isSortedBrowseActive, setIsSortedBrowseActive] =
    useState<boolean>(false);
  const [savedOnly, setSavedOnly] = useState<boolean>(false);

  const searchInputId = useId();

  useEffect(() => {
    document.title = 'Explore Guides & Tips — RoomMate';
  }, []);

  useEffect(() => {
    const param = searchParams.get('category');
    if (isValidCategory(param)) {
      setSelectedCategory(param);
    }
  }, [searchParams]);

  const categoryCounts = useMemo(() => {
    const counts = new Map<ArticleCategory, number>();
    for (const cat of ARTICLE_CATEGORIES) {
      counts.set(cat.name, 0);
    }
    for (const article of ARTICLES) {
      counts.set(article.category, (counts.get(article.category) ?? 0) + 1);
    }
    return counts;
  }, []);

  const featuredArticle = useMemo(
    () => ARTICLES.find((item) => item.isFeatured) ?? ARTICLES[0],
    []
  );

  const latestArticles = useMemo(
    () =>
      ARTICLES.filter((item) => item.id !== featuredArticle.id)
        .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt))
        .slice(0, 6),
    [featuredArticle.id]
  );

  const popularArticles = useMemo(
    () =>
      [...ARTICLES]
        .sort((a, b) => b.popularityScore - a.popularityScore)
        .slice(0, 3),
    []
  );

  const recommendedArticles = useMemo(() => {
    const role = currentUser.roleType;
    const prioritized = ARTICLES.filter(
      (item) =>
        item.id !== featuredArticle.id &&
        (item.recommendedFor === role ||
          item.recommendedFor === 'All' ||
          item.isRecommended)
    );
    return prioritized.slice(0, 3);
  }, [currentUser.roleType, featuredArticle.id]);

  const bookmarkedArticles = useMemo(
    () => ARTICLES.filter((item) => bookmarkedIds.includes(item.id)),
    [bookmarkedIds]
  );

  const hasActiveFilters =
    selectedCategory !== 'All' ||
    searchQuery.trim().length > 0 ||
    savedOnly ||
    isSortedBrowseActive;

  const filteredAndSortedArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const filtered = ARTICLES.filter((article) => {
      if (selectedCategory !== 'All' && article.category !== selectedCategory) {
        return false;
      }
      if (savedOnly && !bookmarkedIds.includes(article.id)) {
        return false;
      }
      if (query) {
        const matchesTitle = article.title.toLowerCase().includes(query);
        const matchesDesc = article.shortDescription
          .toLowerCase()
          .includes(query);
        if (!matchesTitle && !matchesDesc) {
          return false;
        }
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      if (sortBy === 'popular') {
        return b.popularityScore - a.popularityScore;
      }
      return b.publishedAt.localeCompare(a.publishedAt);
    });
  }, [bookmarkedIds, savedOnly, searchQuery, selectedCategory, sortBy]);

  const handleSelectCategory = (category: ArticleCategory) => {
    const next = selectedCategory === category ? 'All' : category;
    setSelectedCategory(next);
    if (next === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };

  const handleResetAllCategories = () => {
    setSelectedCategory('All');
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  };

  const handleSortChange = (nextSort: ArticleSortOption) => {
    setSortBy(nextSort);
    setIsSortedBrowseActive(true);
  };

  const handleClearFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('newest');
    setIsSortedBrowseActive(false);
    setSavedOnly(false);
    searchParams.delete('category');
    setSearchParams(searchParams, { replace: true });
  };

  return (
    <div className="space-y-10">
      {/* Explore Hero & Search/Filter Toolbar */}
      <section aria-labelledby="explore-page-heading" className="space-y-6">
        <Card variant="clean" padding="lg">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="lime" brutal>
                  <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                  Independent Living Guides
                </Badge>
                <Badge variant="blue">{ARTICLES.length} Practical Articles</Badge>
              </div>

              <h1
                id="explore-page-heading"
                className="text-3xl sm:text-4xl font-display font-bold text-[#202020] tracking-tight"
              >
                Explore
              </h1>

              <p className="text-base sm:text-lg text-[#737373] leading-relaxed">
                Everything you need to feel at home, wherever life takes you.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <Button
                variant={savedOnly ? 'highlight' : 'brutal-outline'}
                size="md"
                aria-pressed={savedOnly}
                onClick={() => setSavedOnly((prev) => !prev)}
              >
                <Bookmark
                  className="h-4 w-4"
                  fill={savedOnly ? 'currentColor' : 'none'}
                  aria-hidden="true"
                />
                <span>Saved Articles ({bookmarkCount})</span>
              </Button>
            </div>
          </div>

          {/* Search, Sort & Clear Filters Bar */}
          <div className="mt-6 pt-6 border-t border-[#E5E3DA] flex flex-col lg:flex-row items-stretch lg:items-center gap-3">
            <div className="relative flex-1">
              <label htmlFor={searchInputId} className="sr-only">
                Search articles by title or description
              </label>
              <Search
                className="h-4 w-4 text-[#737373] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id={searchInputId}
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title or description (e.g., budget, laundry, roommate)..."
                className="w-full h-11 rounded-xl bg-[#F8F7F2] border-[1.5px] border-[#D6D3C9] pl-10 pr-10 text-sm text-[#202020] placeholder:text-[#737373]/80 transition-all duration-150 focus:bg-[#FFFFFF] focus:outline-none focus:border-[#242424] focus:shadow-[2px_2px_0px_#242424]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search text"
                  className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 rounded-lg flex items-center justify-center text-[#737373] hover:text-[#202020] hover:bg-[#E5E3DA]/60 cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#737373] px-1">
                <ArrowUpDown className="h-3.5 w-3.5" aria-hidden="true" />
                Sort:
              </span>

              <Button
                variant={sortBy === 'newest' ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={sortBy === 'newest'}
                onClick={() => handleSortChange('newest')}
              >
                Newest
              </Button>

              <Button
                variant={sortBy === 'popular' ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={sortBy === 'popular'}
                onClick={() => handleSortChange('popular')}
              >
                Most Popular
              </Button>

              <Button
                variant="brutal-outline"
                size="sm"
                disabled={!hasActiveFilters}
                onClick={handleClearFilters}
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear filters</span>
              </Button>
            </div>
          </div>
        </Card>
      </section>

      {/* Category Navigation */}
      <section aria-labelledby="categories-heading" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2
              id="categories-heading"
              className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
            >
              Browse by Category
            </h2>
            <p className="text-sm text-[#737373]">
              Pick a topic to focus on the practical guides you need right now.
            </p>
          </div>

          <button
            type="button"
            onClick={handleResetAllCategories}
            aria-pressed={selectedCategory === 'All'}
            className={`inline-flex items-center gap-1.5 h-9 px-3.5 rounded-full text-xs font-bold transition-all cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#242424] ${
              selectedCategory === 'All'
                ? 'bg-[#202020] text-[#FFFFFF] border-2 border-[#242424] shadow-[2px_2px_0px_#B9E769]'
                : 'bg-[#FFFFFF] text-[#202020] border border-[#E5E3DA] hover:border-[#242424]'
            }`}
          >
            All Categories ({ARTICLES.length})
          </button>
        </div>

        <nav aria-label="Article categories">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3.5">
            {ARTICLE_CATEGORIES.map((category) => (
              <CategoryCard
                key={category.id}
                category={category}
                articleCount={categoryCounts.get(category.name) ?? 0}
                isActive={selectedCategory === category.name}
                onSelect={handleSelectCategory}
              />
            ))}
          </div>
        </nav>
      </section>

      {/* Filtered / Sorted Catalog View vs. Full Explore Homepage */}
      {hasActiveFilters ? (
        <section aria-labelledby="filtered-results-heading" className="space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pb-3 border-b border-[#E5E3DA]">
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <h2
                  id="filtered-results-heading"
                  className="text-xl sm:text-2xl font-display font-bold text-[#202020]"
                >
                  {savedOnly
                    ? 'Bookmarked Articles'
                    : selectedCategory !== 'All'
                      ? selectedCategory
                      : 'All Explore Guides'}
                </h2>
                <Badge variant="lime" brutal>
                  {filteredAndSortedArticles.length}{' '}
                  {filteredAndSortedArticles.length === 1
                    ? 'article'
                    : 'articles'}
                </Badge>
                {sortBy === 'popular' && (
                  <Badge variant="highlight">Sorted: Most Popular</Badge>
                )}
                {sortBy === 'newest' && isSortedBrowseActive && (
                  <Badge variant="blue">Sorted: Newest</Badge>
                )}
              </div>
              {searchQuery.trim() && (
                <p className="text-sm text-[#737373]">
                  Matching &ldquo;{searchQuery.trim()}&rdquo;
                  {selectedCategory !== 'All'
                    ? ` in ${selectedCategory}`
                    : ''}
                </p>
              )}
            </div>

            <Button variant="brutal-outline" size="sm" onClick={handleClearFilters}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear filters</span>
            </Button>
          </div>

          {filteredAndSortedArticles.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredAndSortedArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isBookmarked={isBookmarked(article.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          ) : (
            <Card variant="featured" padding="lg" className="text-center">
              <div className="max-w-md mx-auto space-y-4">
                <div className="mx-auto h-12 w-12 rounded-2xl bg-[#FFD166] border-2 border-[#242424] shadow-[3px_3px_0px_#242424] flex items-center justify-center">
                  {savedOnly ? (
                    <Bookmark className="h-6 w-6 text-[#202020]" aria-hidden="true" />
                  ) : (
                    <Search className="h-6 w-6 text-[#202020]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="text-xl font-display font-bold text-[#202020]">
                  {savedOnly && bookmarkCount === 0
                    ? 'No bookmarked articles yet'
                    : 'No matching articles found'}
                </h3>
                <p className="text-sm text-[#737373] leading-relaxed">
                  {savedOnly && bookmarkCount === 0
                    ? 'Click the bookmark icon on any guide to save it here for quick reading later—even after you refresh.'
                    : 'Try adjusting your search keywords, switching categories, or clearing active filters to browse all 16 guides.'}
                </p>
                <div className="pt-1">
                  <Button variant="primary" size="md" onClick={handleClearFilters}>
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    <span>Clear filters</span>
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </section>
      ) : (
        <div className="space-y-12">
          {/* Featured Article */}
          <section aria-labelledby="featured-heading" className="space-y-4">
            <div className="flex items-center justify-between gap-3">
              <h2
                id="featured-heading"
                className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
              >
                Featured Article
              </h2>
            </div>
            <FeaturedArticleHero
              article={featuredArticle}
              isBookmarked={isBookmarked(featuredArticle.id)}
              onToggleBookmark={toggleBookmark}
            />
          </section>

          {/* Bookmarked Articles Strip (visible whenever user has saved items) */}
          {bookmarkedArticles.length > 0 && (
            <section aria-labelledby="saved-reading-heading" className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-[#FFD166] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center">
                    <Bookmark
                      className="h-4 w-4 text-[#202020]"
                      fill="currentColor"
                      aria-hidden="true"
                    />
                  </span>
                  <div>
                    <h2
                      id="saved-reading-heading"
                      className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
                    >
                      Your Bookmarked Articles
                    </h2>
                    <p className="text-xs sm:text-sm text-[#737373]">
                      Saved locally on this device ({bookmarkedArticles.length}{' '}
                      {bookmarkedArticles.length === 1 ? 'guide' : 'guides'}).
                    </p>
                  </div>
                </div>
                <Button
                  variant="brutal-outline"
                  size="sm"
                  onClick={() => setSavedOnly(true)}
                >
                  View Saved Only
                </Button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {bookmarkedArticles.slice(0, 3).map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    isBookmarked={isBookmarked(article.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </section>
          )}

          {/* Latest Articles */}
          <section aria-labelledby="latest-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-[#A8C7FA] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center">
                  <BookOpen className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="latest-heading"
                    className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
                  >
                    Latest Articles
                  </h2>
                  <p className="text-xs sm:text-sm text-[#737373]">
                    Fresh practical guides added for this semester and moving season.
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSortChange('newest')}
              >
                View All ({ARTICLES.length})
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestArticles.map((article) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  isBookmarked={isBookmarked(article.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>

          {/* Popular Articles */}
          <section aria-labelledby="popular-heading" className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="h-9 w-9 rounded-xl bg-[#FFD166] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center">
                  <Flame className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                </span>
                <div>
                  <h2
                    id="popular-heading"
                    className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
                  >
                    Popular Articles
                  </h2>
                  <p className="text-xs sm:text-sm text-[#737373]">
                    Most-read guides among students and young professionals on RoomMate.
                  </p>
                </div>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => handleSortChange('popular')}
              >
                <TrendingUp className="h-4 w-4" aria-hidden="true" />
                <span>See Top Ranked</span>
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {popularArticles.map((article, idx) => (
                <ArticleCard
                  key={article.id}
                  article={article}
                  highlightRank={idx + 1}
                  isBookmarked={isBookmarked(article.id)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>

          {/* Recommended Reading */}
          <section aria-labelledby="recommended-heading" className="space-y-4">
            <Card variant="tinted-blue" padding="lg" className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <span className="h-9 w-9 rounded-xl bg-[#B9E769] border-2 border-[#242424] shadow-[2px_2px_0px_#242424] flex items-center justify-center">
                    <Sparkles className="h-4 w-4 text-[#202020]" aria-hidden="true" />
                  </span>
                  <div>
                    <h2
                      id="recommended-heading"
                      className="text-xl sm:text-2xl font-display font-bold text-[#202020] tracking-tight"
                    >
                      Recommended Reading
                    </h2>
                    <p className="text-xs sm:text-sm text-[#202020]/75">
                      Handpicked independent-living essentials for{' '}
                      {currentUser.roleType}s in {currentUser.currentDistrict}.
                    </p>
                  </div>
                </div>
                <Badge variant="neutral" brutal>
                  Curated for {currentUser.fullName.split(' ')[0]}
                </Badge>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {recommendedArticles.map((article) => (
                  <ArticleCard
                    key={article.id}
                    article={article}
                    isBookmarked={isBookmarked(article.id)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            </Card>
          </section>
        </div>
      )}
    </div>
  );
}
