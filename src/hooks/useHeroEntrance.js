import { useEffect, useState } from 'react';

/** Staggered hero entrance — waits until `gate` (e.g. campaign intro done) */
export function useHeroEntrance(gate = true, delayMs = 80) {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!gate) {
      setReady(false);
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setReady(true);
      return;
    }

    const id = requestAnimationFrame(() => {
      setTimeout(() => setReady(true), delayMs);
    });
    return () => cancelAnimationFrame(id);
  }, [gate, delayMs]);

  return ready;
}
