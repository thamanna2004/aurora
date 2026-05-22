import { useEffect, useRef } from 'react';
import { prefersReducedMotion } from './prefersReducedMotion';

const REVEAL_SELECTORS = [
  '.reveal',
  '.reveal-line',
  '.reveal-scale',
  '.reveal-fade',
  '.reveal-slide-left',
  '.reveal-slide-right',
  '.section-enter',
  '.reveal-stagger',
].join(', ');

/**
 * Reveal-on-scroll with cinematic easing. Unobserves after visible once.
 */
export function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const { threshold = 0.08, rootMargin = '0px 0px -6% 0px' } = options;

  useEffect(() => {
    const root = ref.current;
    if (!root) return;

    const revealAll = () => {
      root.querySelectorAll(REVEAL_SELECTORS).forEach((el) => {
        el.classList.add('is-visible');
      });
      root.querySelectorAll('.reveal-stagger').forEach((el) => {
        el.classList.add('is-visible');
      });
    };

    if (prefersReducedMotion()) {
      revealAll();
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    const observe = () => {
      root.querySelectorAll(REVEAL_SELECTORS).forEach((el) => observer.observe(el));
    };

    observe();

    const mutation = new MutationObserver(observe);
    mutation.observe(root, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutation.disconnect();
    };
  }, [threshold, rootMargin]);

  return ref;
}
