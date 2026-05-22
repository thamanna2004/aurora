import { useEffect } from 'react';
import { prefersReducedMotion } from './prefersReducedMotion';

/** Smooth CSS variables --mouse-x / --mouse-y in range ~[-1, 1] for subtle shifts */
export function useSmoothMouse(enabled = true) {
  useEffect(() => {
    if (!enabled || prefersReducedMotion()) {
      document.documentElement.style.setProperty('--mouse-x', '0');
      document.documentElement.style.setProperty('--mouse-y', '0');
      return;
    }

    let currentX = 0;
    let currentY = 0;
    let targetX = 0;
    let targetY = 0;
    let rafId = 0;

    const onMove = (e) => {
      targetX = (e.clientX / window.innerWidth - 0.5) * 2;
      targetY = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.045;
      currentY += (targetY - currentY) * 0.045;
      document.documentElement.style.setProperty('--mouse-x', currentX.toFixed(4));
      document.documentElement.style.setProperty('--mouse-y', currentY.toFixed(4));
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('mousemove', onMove, { passive: true });
    rafId = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('mousemove', onMove);
      cancelAnimationFrame(rafId);
      document.documentElement.style.setProperty('--mouse-x', '0');
      document.documentElement.style.setProperty('--mouse-y', '0');
    };
  }, [enabled]);
}
