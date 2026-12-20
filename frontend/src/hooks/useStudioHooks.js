/**
 * @fileoverview Reusable performance-optimized React hooks for cursor tracking,
 * API data loading, count-up metrics, and scroll progress.
 */

import { useEffect, useState, useRef } from 'react';

/**
 * Loads asynchronous API data with automatic abort-safe cleanup.
 * @template T
 * @param {() => Promise<T>} fetcher
 * @param {Array<unknown>} [deps=[]]
 * @param {T | null} [initialValue=null]
 */
export function useApiData(fetcher, deps = [], initialValue = null) {
  const [data, setData] = useState(initialValue);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);

    fetcher()
      .then((result) => {
        if (active) setData(result);
      })
      .catch((err) => {
        if (active) setError(err?.message || 'Failed to load data');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return { data, loading, error };
}

/**
 * Animates a numeric value upward once the referenced element enters the viewport.
 * Matches FuzzPro's "In Numbers" count-up choreography.
 */
export function useCountUp(target, durationMs = 1500) {
  const [value, setValue] = useState(0);
  const ref = useRef(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || !target) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const tick = (now) => {
            const progress = Math.min(1, (now - start) / durationMs);
            // Smooth cubic ease-out
            const eased = 1 - Math.pow(1 - progress, 3);
            setValue(Math.round(eased * target));
            if (progress < 1) {
              requestAnimationFrame(tick);
            } else {
              setValue(target);
            }
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        }
      },
      { threshold: 0.35 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target, durationMs]);

  return { ref, value };
}

/**
 * Tracks whether the user has scrolled past a vertical pixel threshold.
 */
export function useScrolledPast(threshold = 120) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [threshold]);

  return scrolled;
}
