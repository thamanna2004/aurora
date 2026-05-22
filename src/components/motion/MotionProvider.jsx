import React, { memo } from 'react';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import { useSmoothMouse } from '../../hooks/useSmoothMouse';
import { useParallaxElements } from '../../hooks/useParallaxElements';
import { useLenis } from '../../hooks/useLenis';

/**
 * Site-wide motion: Lenis + GSAP ScrollTrigger, scroll reveal, parallax, mouse shift.
 */
function MotionProvider({ children }) {
  const ref = useScrollReveal({ threshold: 0.06, rootMargin: '0px 0px -5% 0px' });
  useLenis(true);
  useSmoothMouse(true);
  useParallaxElements(ref);

  return (
    <div ref={ref} className="motion-root">
      {children}
    </div>
  );
}

export default memo(MotionProvider);
