import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Check,
  Clock,
  Share2,
  Type,
  X,
} from 'lucide-react';
import { ReadingProgress } from './ReadingProgress';

export interface ReaderArticle {
  id: string;
  title: string;
  eyebrow: string;
  readTime: string;
  author?: string;
  img?: string;
  summary: string;
  paragraphs: string[];
  takeaways?: string[];
  accentBg?: string;
  accentColor?: string;
}

interface MobileArticleReaderProps {
  article: ReaderArticle | null;
  onClose: () => void;
  onPrev?: () => void;
  onNext?: () => void;
  hasPrev?: boolean;
  hasNext?: boolean;
  currentIndex?: number;
  totalCount?: number;
}

type FontSizePreset = 'sm' | 'md' | 'lg';

const FONT_PRESET_CLASSES: Record<FontSizePreset, string> = {
  sm: 'text-[15px] leading-[1.72]',
  md: 'text-[17px] leading-[1.78]',
  lg: 'text-[19px] leading-[1.82]',
};

const FONT_PRESET_ORDER: FontSizePreset[] = ['sm', 'md', 'lg'];

function rubberBand(offset: number, limit: number, factor = 0.25): number {
  const abs = Math.abs(offset);
  const damped = (abs * factor * limit) / (abs + limit);
  return offset < 0 ? -damped : damped;
}

export const MobileArticleReader: React.FC<MobileArticleReaderProps> = ({
  article,
  onClose,
  onPrev,
  onNext,
  hasPrev = false,
  hasNext = false,
  currentIndex,
  totalCount,
}) => {
  const [shown, setShown] = useState(false);
  const [fontSize, setFontSize] = useState<FontSizePreset>('md');
  const [copied, setCopied] = useState(false);

  const panelRef = useRef<HTMLDivElement>(null);
  const scrollerRef = useRef<HTMLDivElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;

  const dragRef = useRef<{
    startY: number;
    lastY: number;
    lastT: number;
    velocity: number;
    deltaY: number;
    height: number;
    moved: boolean;
  } | null>(null);

  // Lock background scroll across iOS Safari & Android Chrome without losing scroll position.
  useEffect(() => {
    if (!article) {
      setShown(false);
      return;
    }

    const scrollY = window.scrollY;
    const html = document.documentElement;
    const body = document.body;

    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevBodyPosition = body.style.position;
    const prevBodyTop = body.style.top;
    const prevBodyWidth = body.style.width;

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    body.style.position = 'fixed';
    body.style.top = `-${scrollY}px`;
    body.style.width = '100%';

    const raf = requestAnimationFrame(() => setShown(true));
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }
    if (panelRef.current) {
      panelRef.current.style.transform = '';
      panelRef.current.style.transition = '';
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onCloseRef.current();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('keydown', handleKeyDown);
      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      body.style.position = prevBodyPosition;
      body.style.top = prevBodyTop;
      body.style.width = prevBodyWidth;
      window.scrollTo(0, scrollY);
    };
  }, [Boolean(article)]);

  useEffect(() => {
    if (!article) return;
    if (scrollerRef.current) {
      scrollerRef.current.scrollTop = 0;
    }
  }, [article?.id]);

  if (!article || typeof document === 'undefined') return null;

  const wordCount = [article.summary, ...article.paragraphs]
    .join(' ')
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  const cycleFontSize = () => {
    const idx = FONT_PRESET_ORDER.indexOf(fontSize);
    setFontSize(FONT_PRESET_ORDER[(idx + 1) % FONT_PRESET_ORDER.length]);
  };

  const handleShare = async () => {
    const text = `${article.title} — Mental Beacon\n\n${article.summary}`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: article.title,
          text: article.summary,
          url: window.location.href,
        });
        return;
      }
      await navigator.clipboard.writeText(`${text}\n${window.location.href}`);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // User cancelled share sheet or clipboard unavailable.
    }
  };

  const scrollToTop = () => {
    scrollerRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Touch/pointer drag-to-dismiss on the mobile grabber/header.
  const writeTransform = (y: number, animate: boolean) => {
    const el = panelRef.current;
    if (!el) return;
    el.style.transition = animate
      ? 'transform 380ms cubic-bezier(0.32, 0.72, 0, 1)'
      : 'none';
    el.style.transform = y ? `translate3d(0, ${y}px, 0)` : '';
  };

  const onPointerDown = (e: React.PointerEvent) => {
    if (e.button !== 0 || (e.target as HTMLElement).closest('button, a')) return;
    const el = panelRef.current;
    if (!el) return;
    dragRef.current = {
      startY: e.clientY,
      lastY: e.clientY,
      lastT: performance.now(),
      velocity: 0,
      deltaY: 0,
      height: el.offsetHeight || 600,
      moved: false,
    };
    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent) => {
    const g = dragRef.current;
    if (!g) return;
    if (!g.moved && Math.abs(e.clientY - g.startY) < 6) return;
    if (!g.moved) {
      g.moved = true;
      g.startY = e.clientY;
    }
    const now = performance.now();
    g.velocity = (e.clientY - g.lastY) / Math.max(1, now - g.lastT);
    g.lastY = e.clientY;
    g.lastT = now;
    const raw = e.clientY - g.startY;
    g.deltaY = raw >= 0 ? raw : rubberBand(raw, g.height);
    writeTransform(g.deltaY, false);
  };

  const onPointerUp = () => {
    const g = dragRef.current;
    dragRef.current = null;
    if (!g || !g.moved) return;
    const projected = g.deltaY + g.velocity * 120;
    if (projected > g.height / 3.2) {
      onClose();
    } else {
      writeTransform(0, true);
    }
  };

  const gripHandlers = {
    onPointerDown,
    onPointerMove,
    onPointerUp,
    onPointerCancel: onPointerUp,
  };

  const fontLabel = fontSize === 'sm' ? 'Small' : fontSize === 'md' ? 'Medium' : 'Large';

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="mobile-reader-title"
      className="fixed inset-0 z-50 overflow-hidden sm:flex sm:items-center sm:justify-center sm:p-4"
    >
      {/* Backdrop scrim */}
      <button
        type="button"
        tabIndex={-1}
        aria-label="Close article"
        onClick={onClose}
        className={`fixed inset-0 bg-black/60 backdrop-blur-[2px] cursor-default transition-opacity duration-300 motion-reduce:transition-none ${
          shown ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Responsive bottom sheet anchored to bottom-0 on mobile, centered modal on desktop */}
      <div
        ref={panelRef}
        className={`fixed inset-x-0 bottom-0 sm:relative sm:inset-auto z-10 flex flex-col w-full sm:max-w-3xl h-[92dvh] sm:h-auto sm:max-h-[90vh] bg-[var(--bg-primary)] text-[var(--text-body)] rounded-t-[24px] sm:rounded-2xl border-t sm:border border-[var(--border-subtle)] shadow-lg overflow-hidden transition-all duration-300 ease-out motion-reduce:transition-none ${
          shown
            ? 'translate-y-0 sm:scale-100 opacity-100'
            : 'translate-y-full sm:translate-y-0 sm:scale-95 opacity-0'
        }`}
      >
        {/* Sticky mobile grabber + reader toolbar + reading progress */}
        <div
          {...gripHandlers}
          className="shrink-0 bg-[var(--bg-card-white)] border-b border-[var(--border-subtle)] px-4 sm:px-6 pt-2 pb-3 touch-none select-none"
        >
          {/* Mobile sheet drag handle */}
          <div className="flex justify-center pb-2 sm:hidden">
            <span className="h-1 w-10 rounded-full bg-[var(--border-subtle)]" />
          </div>

          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0 flex items-center gap-2">
              <span className="truncate text-xs font-bold uppercase tracking-widest text-[var(--text-eyebrow)]">
                {article.eyebrow}
              </span>
              {typeof currentIndex === 'number' && typeof totalCount === 'number' && totalCount > 1 && (
                <span className="shrink-0 text-xs font-medium tabular-nums text-[var(--text-body)]/60">
                  {currentIndex + 1}/{totalCount}
                </span>
              )}
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={cycleFontSize}
                aria-label={`Text size: ${fontLabel}. Tap to change`}
                title={`Text size: ${fontLabel}`}
                className="inline-flex items-center gap-1 h-10 px-2.5 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                <Type className="w-4 h-4" aria-hidden="true" />
                <span className="uppercase">{fontSize}</span>
              </button>

              <button
                type="button"
                onClick={handleShare}
                aria-label="Share article"
                title="Share article"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                {copied ? (
                  <Check className="w-4 h-4 text-[var(--accent-primary)]" aria-hidden="true" />
                ) : (
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                )}
              </button>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close article"
                className="inline-flex items-center justify-center w-10 h-10 rounded-xl text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <ReadingProgress
            scroller={scrollerRef}
            words={wordCount}
            className="mt-2.5"
          />
        </div>

        {/* Scrollable editorial body */}
        <div
          ref={scrollerRef}
          className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden overscroll-contain bg-[var(--bg-paper)] px-5 py-6 sm:px-10 sm:py-8"
        >
          <article className="w-full max-w-[65ch] mx-auto break-words [overflow-wrap:anywhere]">
            {article.img && (
              <div className="mb-6 rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-primary)]">
                <img
                  src={article.img}
                  alt={article.title}
                  className="w-full h-48 sm:h-64 object-cover"
                />
              </div>
            )}

            <header className="mb-6 pb-5 border-b border-[var(--border-subtle)]">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[var(--text-eyebrow)] mb-3">
                <span className="px-2.5 py-1 rounded-full bg-[var(--bg-card-sage)]/60 text-[var(--text-primary)]">
                  {article.eyebrow}
                </span>
                <span className="inline-flex items-center gap-1 tabular-nums text-[var(--text-body)]/75">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {article.readTime}
                </span>
                {article.author && (
                  <span className="text-[var(--text-body)]/75">· {article.author}</span>
                )}
              </div>

              <h2
                id="mobile-reader-title"
                className="text-2xl sm:text-3xl font-serif font-semibold tracking-tight text-[var(--text-primary)] leading-tight"
              >
                {article.title}
              </h2>

              <p className="mt-4 p-4 rounded-xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] text-sm sm:text-base text-[var(--text-primary)] leading-relaxed font-medium">
                {article.summary}
              </p>
            </header>

            <div
              className={`space-y-4 font-sans text-[var(--text-body)] ${FONT_PRESET_CLASSES[fontSize]}`}
            >
              {article.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            {article.takeaways && article.takeaways.length > 0 && (
              <section className="mt-8 p-5 rounded-2xl bg-[var(--bg-primary)] border border-[var(--border-subtle)] space-y-3">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-eyebrow)]">
                  Actionable Takeaways
                </h3>
                <ul className="space-y-2.5">
                  {article.takeaways.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-base text-[var(--text-body)] leading-relaxed"
                    >
                      <Check
                        className="w-4 h-4 mt-1 shrink-0 text-[var(--accent-primary)]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}

            <div className="mt-8 pt-5 border-t border-[var(--border-subtle)] flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-[var(--text-body)]/75">
                {article.author || 'Mental Beacon Editorial'}
              </span>
              <button
                type="button"
                onClick={scrollToTop}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-95 transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
              >
                <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Top</span>
              </button>
            </div>
          </article>
        </div>

        {/* Thumb-friendly sticky bottom footer */}
        <div className="shrink-0 bg-[var(--bg-card-white)] border-t border-[var(--border-subtle)] px-4 sm:px-6 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            {(hasPrev || hasNext) && (
              <>
                <button
                  type="button"
                  onClick={onPrev}
                  disabled={!hasPrev}
                  aria-label="Previous article"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Prev</span>
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  disabled={!hasNext}
                  aria-label="Next article"
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-primary)] text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-card-sage)]/40 active:scale-[0.98] disabled:opacity-40 disabled:cursor-not-allowed transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center justify-center min-h-[44px] px-5 rounded-xl bg-[var(--bg-banner-dark)] hover:bg-[var(--accent-primary)] active:translate-y-px text-[var(--text-on-dark)] text-sm font-semibold transition-colors motion-reduce:transition-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-primary)] focus-visible:ring-offset-2"
          >
            Finished Reading
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
};