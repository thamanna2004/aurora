import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  DEFAULT_LOCALE,
  LOCALE_STORAGE_KEY,
  LOCALES,
  isValidLocale,
} from '../constants/locales';
import { getMessages } from '../locales';

const LocaleContext = createContext(null);

function readStoredLocale() {
  try {
    const stored = localStorage.getItem(LOCALE_STORAGE_KEY);
    if (stored && isValidLocale(stored)) return stored;
  } catch {
    /* ignore */
  }
  return DEFAULT_LOCALE;
}

export function LocaleProvider({ children }) {
  const [locale, setLocaleState] = useState(readStoredLocale);
  const config = LOCALES[locale];
  const messages = useMemo(() => getMessages(locale), [locale]);

  const setLocale = useCallback((code) => {
    if (!isValidLocale(code)) return;
    setLocaleState(code);
    try {
      localStorage.setItem(LOCALE_STORAGE_KEY, code);
    } catch {
      /* ignore */
    }
  }, []);

  useEffect(() => {
    const { dir, htmlLang, fontClass } = config;
    document.documentElement.lang = htmlLang;
    document.documentElement.dir = dir;
    document.documentElement.dataset.locale = locale;

    document.documentElement.classList.remove('locale-en', 'locale-zh', 'locale-ar');
    document.documentElement.classList.add(fontClass);
    if (dir === 'rtl') {
      document.documentElement.classList.add('is-rtl');
    } else {
      document.documentElement.classList.remove('is-rtl');
    }
  }, [locale, config]);

  const t = useCallback(
    (key, params) => {
      const parts = key.split('.');
      let current = messages;
      for (const part of parts) {
        if (current == null || typeof current !== 'object') return key;
        current = current[part];
      }
      if (Array.isArray(current)) return current;
      if (typeof current !== 'string') return key;
      if (!params) return current;
      return current.replace(/\{\{(\w+)\}\}/g, (_, name) =>
        params[name] != null ? String(params[name]) : `{{${name}}}`
      );
    },
    [messages]
  );

  const value = useMemo(
    () => ({
      locale,
      config,
      messages,
      dir: config.dir,
      isRtl: config.dir === 'rtl',
      setLocale,
      t,
    }),
    [locale, config, messages, setLocale, t]
  );

  return <LocaleContext.Provider value={value}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  const ctx = useContext(LocaleContext);
  if (!ctx) throw new Error('useLocale must be used within LocaleProvider');
  return ctx;
}

/** Shorthand translation hook */
export function useTranslation() {
  const { t, locale, dir, isRtl, setLocale, config, messages } = useLocale();
  return { t, locale, dir, isRtl, setLocale, config, messages };
}
