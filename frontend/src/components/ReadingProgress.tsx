import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Check } from 'lucide-react';

export type ScrollRef = { readonly current: HTMLElement | null };

export interface UseReadingProgressOptions {
  target?: ScrollRef;
  scroller?: ScrollRef;
  steps?: number;
  words?: number;
  wordsPerMinute?: number;
}

export interface ReadingProgressState {
  step: number;
  steps: number;
  progress: number;
  percent: number;
  minutesLeft: number;
  totalMinutes: number;
  complete: boolean;
}

function clamp01(n: number): number {
  if (!Number.isFinite(n) || n < 0) return 0;
  return n > 1 ? 1 : n;
}

/**
 * Scroll-driven reading progress tracker (adapted from 21st.dev Reading Progress).
 */
export function useReadingProgress({
  target,
  scroller,
  steps = 40,
  words = 0,
  wordsPerMinute = 200,
}: UseReadingProgressOptions = {}): ReadingProgressState {
  const [step, setStep] = useState(0);
  const frame = useRef(0);

  const read = useCallback(() => {
    frame.current = 0;

    const scrollEl = scroller?.current ?? null;
    const targetEl = target?.current ?? null;
    const viewport = scrollEl ? scrollEl.clientHeight : window.innerHeight;

    let ratio: number;
    if (targetEl) {
      const rect = targetEl.getBoundingClientRect();
      const base = scrollEl ? scrollEl.getBoundingClientRect().top : 0;
      const travel = rect.height - viewport;
      ratio = travel <= 0 ? 1 : (base - rect.top) / travel;
    } else if (scrollEl) {
      const travel = scrollEl.scrollHeight - scrollEl.clientHeight;
      ratio = travel <= 0 ? 1 : scrollEl.scrollTop / travel;
    } else {
      const doc = document.documentElement;
      const travel = doc.scrollHeight - viewport;
      ratio = travel <= 0 ? 1 : window.scrollY / travel;
    }

    const next = Math.round(clamp01(ratio) * steps);
    setStep((prev) => (prev === next ? prev : next));
  }, [scroller, target, steps]);

  useEffect(() => {
    const scrollEl = scroller?.current ?? null;
    const targetEl = target?.current ?? null;
    const source: EventTarget = scrollEl ?? window;

    const schedule = () => {
      if (frame.current) return;
      frame.current = requestAnimationFrame(read);
    };

    source.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    const observer =
      typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(schedule);
    if (observer) {
      if (targetEl) observer.observe(targetEl);
      if (scrollEl) observer.observe(scrollEl);
      if (!targetEl && !scrollEl) observer.observe(document.documentElement);
    }

    read();

    return () => {
      source.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      observer?.disconnect();
      if (frame.current) cancelAnimationFrame(frame.current);
      frame.current = 0;
    };
  }, [read, scroller, target]);

  const progress = steps > 0 ? step / steps : 1;
  const totalMinutes =
    words > 0 ? Math.max(1, Math.ceil(words / wordsPerMinute)) : 0;
  const minutesLeft =
    words > 0 ? Math.ceil(((1 - progress) * words) / wordsPerMinute) : 0;

  return {
    step,
    steps,
    progress,
    percent: Math.round(progress * 100),
    minutesLeft,
    totalMinutes,
    complete: step >= steps,
  };
}

export interface ReadingProgressProps extends UseReadingProgressOptions {
  label?: string;
  doneLabel?: string;
  className?: string;
}

export const ReadingProgress: React.FC<ReadingProgressProps> = ({
  target,
  scroller,
  steps = 40,
  words = 0,
  wordsPerMinute = 200,
  label = 'Reading progress',
  doneLabel = 'Finished',
  className = '',
}) => {
  const { step, percent, minutesLeft, totalMinutes, complete } =
    useReadingProgress({ target, scroller, steps, words, wordsPerMinute });

  const estimate = words > 0;
  const readout = minutesLeft <= 1 ? '1 min left' : `${minutesLeft} min left`;
  const finish = `${doneLabel} · ${totalMinutes} min`;
  const valueText = estimate
    ? `${percent}% read, ${readout}`
    : `${percent}% read`;

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={steps}
        aria-valuenow={step}
        aria-valuetext={valueText}
        className="min-w-0 flex-1 rounded-full bg-[var(--border-subtle)]/60 p-[2px]"
      >
        <div
          className="h-1 origin-left rounded-full bg-[var(--accent-primary)] transition-transform duration-200 ease-out motion-reduce:transition-none"
          style={{ transform: `scaleX(${step / Math.max(1, steps)})` }}
        />
      </div>

      {estimate && (
        <div className="shrink-0 text-xs font-medium tabular-nums text-[var(--text-eyebrow)]">
          {complete ? (
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--text-primary)]">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{finish}</span>
            </span>
          ) : (
            <span>{readout}</span>
          )}
        </div>
      )}
    </div>
  );
};
