/** Shared Lenis instance for route changes and anchor scroll */
let instance = null;

export function setLenis(lenis) {
  instance = lenis;
}

export function getLenis() {
  return instance;
}

export function scrollToTop(immediate = true) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(0, { immediate });
    return;
  }
  window.scrollTo({ top: 0, left: 0, behavior: immediate ? 'instant' : 'smooth' });
}

const DEFAULT_SCROLL_OPTS = {
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - 2 ** (-10 * t)),
};

export function scrollToTarget(target, options = {}) {
  const lenis = getLenis();
  if (lenis) {
    lenis.scrollTo(target, { ...DEFAULT_SCROLL_OPTS, ...options });
    return;
  }
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior: 'smooth' });
  } else if (target instanceof Element) {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
