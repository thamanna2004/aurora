import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { prefersReducedMotion } from './prefersReducedMotion';

/** Cinematic headline clip reveal after intro */
export function useGsapHero(introReady, selector = '.hero-gsap-line') {
  const scopeRef = useRef(null);

  useEffect(() => {
    if (!introReady || !scopeRef.current || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.from(selector, {
        yPercent: 108,
        duration: 1.15,
        stagger: 0.1,
        ease: 'power4.out',
        delay: 0.05,
      });
      gsap.from('.hero-gsap-fade', {
        opacity: 0,
        y: 24,
        duration: 0.95,
        stagger: 0.08,
        ease: 'power3.out',
        delay: 0.35,
      });
    }, scopeRef);

    return () => ctx.revert();
  }, [introReady, selector]);

  return scopeRef;
}
