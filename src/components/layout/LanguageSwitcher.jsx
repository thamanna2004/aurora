import React, { memo, useCallback, useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, Globe } from 'lucide-react';
import { LOCALE_CODES, LOCALES } from '../../constants/locales';
import { useTranslation } from '../../context/LocaleContext';

const ease = [0.16, 1, 0.3, 1];

function LanguageSwitcher({ className = '', variant = 'navbar' }) {
  const { locale, setLocale, t, isRtl } = useTranslation();
  const [open, setOpen] = useState(false);
  const rootRef = useRef(null);
  const current = LOCALES[locale];

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => {
      if (rootRef.current && !rootRef.current.contains(e.target)) close();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('pointerdown', onPointer);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, close]);

  const handleSelect = (code) => {
    if (code !== locale) setLocale(code);
    close();
  };

  return (
    <div
      ref={rootRef}
      className={`lang-switcher lang-switcher--${variant} ${className}`.trim()}
      data-lenis-prevent
    >
      <button
        type="button"
        className="lang-switcher__trigger"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-haspopup="listbox"
        aria-label={t('a11y.selectLanguage')}
      >
        <Globe className="lang-switcher__icon" size={15} strokeWidth={1.25} aria-hidden />
        <span className="lang-switcher__current">{current.short}</span>
        <ChevronDown
          className={`lang-switcher__chevron ${open ? 'is-open' : ''}`}
          size={14}
          strokeWidth={1.5}
          aria-hidden
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            className="lang-switcher__panel"
            role="listbox"
            aria-label={t('a11y.language')}
            initial={{ opacity: 0, y: isRtl ? 6 : -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: isRtl ? 4 : -4, scale: 0.98 }}
            transition={{ duration: 0.35, ease }}
          >
            {LOCALE_CODES.map((code) => {
              const item = LOCALES[code];
              const active = code === locale;
              return (
                <li key={code} role="option" aria-selected={active}>
                  <button
                    type="button"
                    className={`lang-switcher__option ${active ? 'is-active' : ''}`}
                    onClick={() => handleSelect(code)}
                  >
                    <span className="lang-switcher__option-short">{item.short}</span>
                    <span className="lang-switcher__option-label">{item.nativeLabel}</span>
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

export default memo(LanguageSwitcher);
