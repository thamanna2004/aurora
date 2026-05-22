import { useEffect } from 'react';
import Lenis from 'lenis';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { prefersReducedMotion } from './prefersReducedMotion';
import { setLenis } from '../lib/lenis';
import { bindLenisScrollTrigger } from '../animations/scrollSync';

const NAV_OFFSET = -88;

/**
 * Lenis smooth scrolling synced with GSAP ScrollTrigger.
 */
export function useLenis(enabled = true) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) return;

    const lenis = new Lenis({
      autoRaf: true,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      lerp: 0.09,
      smoothWheel: true,
      touchMultiplier: 1.1,
      wheelMultiplier: 0.92,
      anchors: {
        offset: NAV_OFFSET,
        duration: 1.1,
        easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
      },
    });

    setLenis(lenis);
    document.documentElement.classList.add('lenis', 'lenis-smooth');

    const unbindScrollTrigger = bindLenisScrollTrigger(lenis);

    return () => {
      unbindScrollTrigger();
      lenis.destroy();
      setLenis(null);
      document.documentElement.classList.remove('lenis', 'lenis-smooth');
    };
  }, [enabled]);
}
