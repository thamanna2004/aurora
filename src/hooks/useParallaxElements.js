import { useEffect } from 'react';
import { prefersReducedMotion } from './prefersReducedMotion';

/** Applies subtle translateY to [data-parallax] elements based on viewport position */
export function useParallaxElements(rootRef) {
  useEffect(() => {
    const root = rootRef?.current;
    if (!root || prefersReducedMotion()) return;

    const elements = Array.from(root.querySelectorAll('[data-parallax]'));
    if (!elements.length) return;

    let ticking = false;

    const update = () => {
      const vh = window.innerHeight;
      elements.forEach((el) => {
        const speed = parseFloat(el.getAttribute('data-parallax')) || 0.12;
        const rect = el.getBoundingClientRect();
        const progress = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const y = progress * speed * -72;
        el.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0)`;
      });
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      elements.forEach((el) => {
        el.style.transform = '';
      });
    };
  }, [rootRef]);
}
