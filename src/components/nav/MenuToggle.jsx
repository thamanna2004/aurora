import React from 'react';
import { motion } from 'framer-motion';

export default function MenuToggle({ open, onClick, className = '' }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`menu-toggle ${open ? 'menu-toggle--open' : ''} ${className}`.trim()}
      aria-expanded={open}
      aria-label={open ? 'Close menu' : 'Open menu'}
    >
      <span className="menu-toggle__label type-display-sm">
        {open ? 'Close' : 'Menu'}
      </span>
      <span className="menu-toggle__icon" aria-hidden>
        <motion.span
          className="menu-toggle__line"
          animate={open ? { rotate: 45, y: 0 } : { rotate: 0, y: -5 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="menu-toggle__line"
          animate={open ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        />
        <motion.span
          className="menu-toggle__line"
          animate={open ? { rotate: -45, y: 0 } : { rotate: 0, y: 5 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        />
      </span>
    </button>
  );
}
