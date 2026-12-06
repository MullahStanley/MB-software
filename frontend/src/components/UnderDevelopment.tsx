import React, { useMemo, useState } from 'react';
import { ArrowLeft, BookOpen, Clock, Download, ExternalLink, Search, X } from 'lucide-react';
import { COMMUNITY_ARTICLES, CommunityArticle } from '../data/communityArticles';
import { MobileArticleReader, ReaderArticle } from './MobileArticleReader';

function toReaderArticle(a: CommunityArticle): ReaderArticle {
  return {
    id: a.id,
    title: a.title,
    eyebrow: a.tag,
    readTime: a.readTime,
    author: a.author,
    img: a.img,
    summary: a.excerpt,
    paragraphs: a.content,
    accentBg: a.bg,
    accentColor: a.color,
  };
}

export const UnderDevelopment: React.FC<{ onGoHome: () => void; onGoArticles: () => void }> = ({
  onGoHome,
  onGoArticles,
}) => {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(COMMUNITY_ARTICLES.map((a) => a.category)))],
    []
  );

  const filteredArticles = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return COMMUNITY_ARTICLES.filter((a) => {
      if (selectedCategory !== 'All' && a.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        a.title.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.author.toLowerCase().includes(q) ||
        a.tag.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, selectedCategory]);

  const selectedIndex = useMemo(
    () => filteredArticles.findIndex((a) => a.id === selectedId),
    [filteredArticles, selectedId]
  );

  const activeArticle =
    selectedIndex >= 0 ? toReaderArticle(filteredArticles[selectedIndex]) : null;

  return (
    <main className="flex-1 w-full bg-[var(--bg-primary)] text-[var(--text-body)]">
      <section className="py-10 sm:py-16 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 sm:gap-6 mb-6 sm:mb-10">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[var(--text-eyebrow)] mb-2 block">
                Voices & Resources
              </span>
              <h1 className="text-3xl sm:text-4xl font-serif tracking-tight text-[var(--text-primary)]">
                Perspectives that move us forward.
              </h1>
            </div>
            <p className="text-sm sm:text-base text-[#3F5A47] max-w-md leading-relaxed">
              Real stories, honest reflections, and practical tools written by and for our community. Mental wellness is a conversation — and everyone has something to contribute.
            </p>
          </div>

          {/* Search & Topic Filters */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center gap-2 bg-[var(--bg-card-white)] px-3.5 py-2 rounded-xl border border-[var(--border-subtle)] shadow-sm focus-within:border-[var(--accent-primary)] focus-within:ring-2 focus-within:ring-[var(--accent-primary)]/20">
              <Search className="w-4 h-4 text-[var(--text-eyebrow)] shrink-0" aria-hidden="true" />
              <input
                type="search"
                aria-label="Search community articles"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search articles by title, author, or topic..."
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

            <div
              role="tablist"
              aria-label="Filter articles by topic"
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
          </div>

          {filteredArticles.length === 0 ? (
            <div className="p-8 rounded-2xl bg-[var(--bg-card-white)] border border-[var(--border-subtle)] text-center space-y-3 mb-12">
              <p className="text-sm font-medium text-[var(--text-body)]">
                No articles match “{searchQuery || selectedCategory}”.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('All');
                }}
                className="inline-flex items-center justify-center min-h-[44px] px-4 rounded-xl bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] text-xs font-semibold hover:bg-[var(--accent-primary)] active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                Show all articles
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 mb-10 sm:mb-14">
              {filteredArticles.map((b) => (
                <button
                  key={b.id}
                  type="button"
                  onClick={() => setSelectedId(b.id)}
                  className="text-left rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-sm transition-transform transition-shadow duration-200 hover:-translate-y-0.5 hover:shadow-md active:scale-[0.99] motion-reduce:transition-none motion-reduce:transform-none flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                  style={{ background: b.bg, color: b.color }}
                >
                  <div className="w-full h-44 sm:h-[180px] overflow-hidden">
                    <img
                      src={b.img}
                      alt={b.title}
                      loading="lazy"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-5 sm:p-6 flex-1 flex flex-col w-full">
                    <div className="flex items-center justify-between gap-2 mb-2 text-xs font-semibold opacity-85">
                      <span className="tracking-wider uppercase truncate">{b.tag}</span>
                      <span className="inline-flex items-center gap-1 shrink-0 tabular-nums">
                        <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                        {b.readTime}
                      </span>
                    </div>
                    <h2
                      className="text-xl font-serif tracking-tight mb-2 leading-snug"
                      style={{ color: b.color }}
                    >
                      {b.title}
                    </h2>
                    <p className="text-sm leading-relaxed flex-1 opacity-85 line-clamp-3">
                      {b.excerpt}
                    </p>
                    <div className="mt-5 pt-3 border-t border-current/15 flex items-center justify-between text-xs font-semibold">
                      <span>{b.author}</span>
                      <span>Read article →</span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}

          {/* Link to Psychoeducation Guides */}
          <div className="mb-10 sm:mb-14 p-5 sm:p-6 rounded-2xl bg-[var(--bg-card-white)] border border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-start gap-3.5">
              <div className="w-10 h-10 rounded-xl bg-[var(--bg-card-sage)]/60 flex items-center justify-center shrink-0 text-[var(--text-primary)]">
                <BookOpen className="w-5 h-5" aria-hidden="true" />
              </div>
              <div>
                <h2 className="text-lg font-serif tracking-tight text-[var(--text-primary)]">
                  Explore Psychoeducation & Nervous System Guides
                </h2>
                <p className="text-sm text-[var(--text-body)]/80 mt-0.5">
                  Deep-dive guides on burnout recovery, boundaries, vagal tone, and somatic grounding.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onGoArticles}
              className="shrink-0 inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] text-sm font-semibold hover:bg-[var(--accent-primary)] active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
            >
              Open Guides →
            </button>
          </div>

          {/* Free resources strip */}
          <div className="rounded-2xl p-6 sm:p-10 md:p-14 grid md:grid-cols-2 gap-6 sm:gap-10 items-center bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)]">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[var(--text-accent-gold)] mb-2 block">
                Free Resources
              </span>
              <h2 className="text-2xl sm:text-3xl font-serif tracking-tight text-[var(--text-on-dark)] mb-3">
                Tools to support your journey.
              </h2>
              <p className="text-sm leading-relaxed text-[var(--text-on-dark)]/80">
                Download our free workbooks — crafted with care to help you reflect, reset, and move forward with intention. No cost. No catch.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              {[
                {
                  title: '2025 Year-End Reflection Workbook',
                  href: 'https://drive.google.com/file/d/1xz9-Agta3vHqYyWFVK9OZO-HGOzCbnDH/view?usp=sharing',
                },
                {
                  title: 'Q1 2026 Reflection Workbook',
                  href: 'https://drive.google.com/file/d/1Dk-Yd7VEw7bQPejMmaZM-U4x8DYYZPE2/view?usp=sharing',
                },
              ].map((r) => (
                <a
                  key={r.title}
                  href={r.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 min-h-[56px] bg-white/10 border border-white/15 rounded-xl p-4 hover:bg-white/15 active:scale-[0.99] transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--text-accent-gold)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--bg-banner-dark)]"
                >
                  <div className="w-10 h-10 rounded-lg bg-[var(--text-accent-gold)] flex items-center justify-center shrink-0">
                    <Download className="w-5 h-5 text-[var(--bg-banner-dark)]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-semibold text-sm text-[var(--text-on-dark)]">
                      {r.title}
                    </div>
                    <div className="text-[var(--text-on-dark)]/70 text-xs">Free Download · PDF</div>
                  </div>
                  <ExternalLink className="w-4 h-4 shrink-0 opacity-75" aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>

      <MobileArticleReader
        article={activeArticle}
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

      <div className="text-center pb-12 px-4">
        <button
          type="button"
          onClick={onGoHome}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-6 py-3 rounded-xl bg-[var(--bg-banner-dark)] text-[var(--text-on-dark)] text-sm font-semibold hover:bg-[var(--accent-primary)] active:translate-y-px transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
        >
          <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          <span>Back to Home</span>
        </button>
      </div>
    </main>
  );
};
