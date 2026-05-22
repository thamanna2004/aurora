import { useEffect } from 'react';
import { scrollToTarget } from '../lib/lenis';

const NAV_OFFSET = -88;

/**
 * Smooth in-page anchors via Lenis when available.
 */
export function useAnchorScroll() {
  useEffect(() => {
    const onClick = (e) => {
      const anchor = e.target.closest('a[href^="#"]');
      if (!anchor) return;
      const hash = anchor.getAttribute('href');
      if (!hash || hash === '#') return;
      const target = document.querySelector(hash);
      if (!target) return;
      e.preventDefault();
      scrollToTarget(target, { offset: NAV_OFFSET });
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);
}
