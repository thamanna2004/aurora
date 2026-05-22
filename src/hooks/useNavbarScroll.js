import { useEffect, useRef, useState } from 'react';
import { getLenis } from '../lib/lenis';

/**
 * Navbar scroll state — throttled via rAF, uses Lenis when available.
 * Avoids re-rendering on every scroll tick.
 */
export function useNavbarScroll(isHome) {
  const [scrolled, setScrolled] = useState(false);
  const [overHero, setOverHero] = useState(false);
  const rafRef = useRef(0);
  const lastRef = useRef({ scrolled: false, overHero: false });

  useEffect(() => {
    const update = (y) => {
      const nextScrolled = y > 24;
      const nextOverHero = isHome && y < window.innerHeight * 0.9;
      const prev = lastRef.current;
      if (prev.scrolled !== nextScrolled || prev.overHero !== nextOverHero) {
        lastRef.current = { scrolled: nextScrolled, overHero: nextOverHero };
        setScrolled(nextScrolled);
        setOverHero(nextOverHero);
      }
    };

    const onScroll = ({ scroll }) => {
      const y = scroll ?? window.scrollY;
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        update(y);
      });
    };

    const onWindowScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        update(window.scrollY);
      });
    };

    const lenis = getLenis();
    if (lenis) {
      update(lenis.scroll);
      lenis.on('scroll', onScroll);
      return () => {
        lenis.off('scroll', onScroll);
        if (rafRef.current) cancelAnimationFrame(rafRef.current);
      };
    }

    update(window.scrollY);
    window.addEventListener('scroll', onWindowScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onWindowScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [isHome]);

  useEffect(() => {
    if (!isHome) setOverHero(false);
  }, [isHome]);

  return { scrolled, overHero };
}
