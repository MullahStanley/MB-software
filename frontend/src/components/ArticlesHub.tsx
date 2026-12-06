import React, { useEffect, useMemo, useState } from 'react';
import { BookOpen, Clock, Search, X } from 'lucide-react';
import { api, Article } from '../api';
import { MobileArticleReader, ReaderArticle } from './MobileArticleReader';

function toReaderArticle(art: Article): ReaderArticle {
  return {
    id: art.id,
    title: art.title,
    eyebrow: art.category,
    readTime: art.readTime,
    summary: art.summary,
    paragraphs: art.content
      .split(/\n\s*\n|\n/)
      .map((p) => p.trim())
      .filter(Boolean),
    takeaways: art.takeaways,
  };
}

export const ArticlesHub: React.FC = () => {
  const [articles, setArticles] = useState<Article[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadArticles = async () => {
      try {
        setLoading(true);
        const data = await api.getArticles();
        setArticles(data);
      } catch (e) {
        console.error(e);
      } finally {
        setLoading(false);
      }
    };
    loadArticles();
  }, []);

  const categories = useMemo(() => {
    const unique = Array.from(new Set(articles.map((a) => a.category)));
    return ['All', ...unique];
  }, [articles]);

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return articles.filter((a) => {
      const matchesCategory =
        selectedCategory === 'All' || a.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.category.toLowerCase().includes(q) ||
        a.summary.toLowerCase().includes(q) ||
        a.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [articles, searchQuery, selectedCategory]);

  const selectedIndex = useMemo(
    () => filteredArticles.findIndex((a) => a.id === selectedId),
    [filteredArticles, selectedId]
  );

  const activeReaderArticle =
    selectedIndex >= 0 ? toReaderArticle(filteredArticles[selectedIndex]) : null;

  return (
    <div className="space-y-5 sm:space-y-6">
      {/* Banner */}
      <div className="bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] rounded-2xl p-5 sm:p-8 border border-[var(--border-strong)] shadow-sm">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-card-sage)] text-[var(--text-primary)] text-xs font-bold mb-3">
            <BookOpen className="w-3.5 h-3.5 text-[var(--text-primary)]" aria-hidden="true" />
            <span>Youth Psychoeducation & Brain Architecture</span>
          </div>
          <h1 className="text-2xl sm:text-4xl font-serif font-normal tracking-tight leading-tight text-[var(--text-on-dark)]">
            Practical Developmental Guides for Human Wellbeing.
          </h1>
          <p className="mt-2.5 text-sm sm:text-base text-[var(--text-on-dark)]/85 leading-relaxed">
            Evidence-based perspectives on neurobiology, executive dysfunction, establishing boundaries with family, handling early career panic, and somatic recovery.
          </p>
        </div>
      </div>

      {/* Search & Category Filters */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 bg-[var(--bg-card-white)] px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] shadow-sm focus-within:border-[var(--accent-primary)] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]/20">
          <Search className="w-4 h-4 text-[var(--text-eyebrow)] shrink-0" aria-hidden="true" />
          <input
            type="search"
            aria-label="Search articles by topic or keyword"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search topic, e.g. burnout, vagus nerve, boundaries..."
            className="w-full min-h-[36px] bg-transparent text-base sm:text-sm text-[var(--text-body)] focus:outline-none placeholder-[var(--text-body)]/55"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="inline-flex items-center justify-center min-w-[36px] min-h-[36px] rounded-lg text-[var(--text-body)]/70 hover:text-[var(--text-primary)] hover:bg-[var(--bg-primary)] active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {!loading && categories.length > 1 && (
          <div
            role="tablist"
            aria-label="Filter articles by category"
            className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none"
          >
            {categories.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`shrink-0 min-h-[40px] px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-colors motion-reduce:transition-none active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2 ${
                    active
                      ? 'bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] border-[var(--bg-banner-dark)]'
                      : 'bg-[var(--bg-card-white)] text-[var(--text-primary)] border-[var(--border-subtle)] hover:border-[var(--accent-primary)]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Loading Skeleton */}
      {loading && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4" aria-busy="true" aria-label="Loading articles">
          {[0, 1, 2, 3].map((idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl bg-[var(--bg-card-white)] border border-[var(--border-subtle)] space-y-3 animate-pulse motion-reduce:animate-none"
            >
              <div className="flex justify-between">
                <div className="h-5 w-24 rounded-full bg-[var(--bg-card-sage)]/50" />
                <div className="h-4 w-16 rounded bg-[var(--border-subtle)]/60" />
              </div>
              <div className="h-6 w-3/4 rounded bg-[var(--border-subtle)]/70" />
              <div className="h-4 w-full rounded bg-[var(--border-subtle)]/50" />
              <div className="h-4 w-5/6 rounded bg-[var(--border-subtle)]/50" />
            </div>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!loading && filteredArticles.length === 0 && (
        <div className="p-8 rounded-2xl bg-[var(--bg-card-white)] border border-[var(--border-subtle)] text-center space-y-3">
          <p className="text-sm font-medium text-[var(--text-body)]">
            No guides match “{searchQuery || selectedCategory}”.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery('');
              setSelectedCategory('All');
            }}
            className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] text-xs font-semibold hover:bg-[var(--accent-primary)] active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
          >
            Reset filters
          </button>
        </div>
      )}

      {/* Articles Grid */}
      {!loading && filteredArticles.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredArticles.map((art) => (
            <button
              key={art.id}
              type="button"
              onClick={() => setSelectedId(art.id)}
              className="w-full text-left p-5 rounded-2xl bg-[var(--bg-card-white)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] active:scale-[0.99] transition-colors transition-transform duration-150 motion-reduce:transition-none flex flex-col justify-between gap-4 shadow-sm group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              <div className="space-y-2.5 w-full">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-[var(--bg-card-sage)] text-[var(--text-primary)] font-bold">
                    {art.category}
                  </span>
                  <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-body)]/70 font-medium">
                    <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                    {art.readTime}
                  </span>
                </div>
                <h2 className="text-lg font-serif font-semibold tracking-tight text-[var(--text-primary)] group-hover:text-[var(--accent-primary)] transition-colors motion-reduce:transition-none leading-snug">
                  {art.title}
                </h2>
                <p className="text-sm text-[var(--text-body)]/80 leading-relaxed line-clamp-3">
                  {art.summary}
                </p>
              </div>

              {art.takeaways.length > 0 && (
                <div className="w-full pt-3 border-t border-[var(--border-subtle)] flex items-baseline justify-between gap-3">
                  <div className="min-w-0">
                    <span className="text-xs font-bold text-[var(--text-eyebrow)] block mb-0.5">
                      Key Insight
                    </span>
                    <p className="text-xs text-[var(--text-primary)] line-clamp-1 font-medium">
                      • {art.takeaways[0]}
                    </p>
                  </div>
                  <span className="shrink-0 text-xs font-semibold text-[var(--text-eyebrow)]">
                    Read →
                  </span>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Mobile-first Reading Sheet */}
      <MobileArticleReader
        article={activeReaderArticle}
        onClose={() => setSelectedId(null)}
        currentIndex={selectedIndex >= 0 ? selectedIndex : undefined}
        totalCount={filteredArticles.length}
        hasPrev={selectedIndex > 0}
        hasNext={selectedIndex >= 0 && selectedIndex < filteredArticles.length - 1}
        onPrev={() => {
          if (selectedIndex > 0) setSelectedId(filteredArticles[selectedIndex - 1].id);
        }}
        onNext={() => {
          if (selectedIndex >= 0 && selectedIndex < filteredArticles.length - 1) {
            setSelectedId(filteredArticles[selectedIndex + 1].id);
          }
        }}
      />
    </div>
  );
};
