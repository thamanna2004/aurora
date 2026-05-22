import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { REVEAL_TRANSITION, VIEWPORT_ONCE } from '../../lib/motion';

const OFFSETS = {
  up: { y: 36, x: 0 },
  down: { y: -24, x: 0 },
  left: { y: 0, x: -40 },
  right: { y: 0, x: 40 },
  none: { y: 0, x: 0 },
};

/**
 * Framer Motion reveal — use for key editorial blocks.
 * CSS `.reveal` classes remain for bulk section content.
 */
function Reveal({
  children,
  className = '',
  as = 'div',
  direction = 'up',
  delay = 0,
  duration,
  once = true,
}) {
  const reduce = useReducedMotion();
  const Component = motion[as] || motion.div;
  const offset = OFFSETS[direction] || OFFSETS.up;

  if (reduce) {
    const Tag = as === 'div' ? 'div' : as;
    return <Tag className={className}>{children}</Tag>;
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, ...offset }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ ...VIEWPORT_ONCE, once }}
      transition={{
        ...REVEAL_TRANSITION,
        delay,
        ...(duration != null ? { duration } : {}),
      }}
    >
      {children}
    </Component>
  );
}

export default React.memo(Reveal);
