/** Supported locales — Aurora Hotels i18n */
export const LOCALE_STORAGE_KEY = 'aurora_locale';

export type LocaleCode = 'en' | 'zh' | 'ar';

export type LocaleConfig = {
  code: LocaleCode;
  label: string;
  nativeLabel: string;
  short: string;
  dir: 'ltr' | 'rtl';
  htmlLang: string;
  fontClass: string;
};

export const LOCALES: Record<LocaleCode, LocaleConfig> = {
  en: {
    code: 'en',
    label: 'English',
    nativeLabel: 'English',
    short: 'EN',
    dir: 'ltr',
    htmlLang: 'en',
    fontClass: 'locale-en',
  },
  zh: {
    code: 'zh',
    label: 'Chinese',
    nativeLabel: '中文',
    short: '中文',
    dir: 'ltr',
    htmlLang: 'zh-Hans',
    fontClass: 'locale-zh',
  },
  ar: {
    code: 'ar',
    label: 'Arabic',
    nativeLabel: 'العربية',
    short: 'عر',
    dir: 'rtl',
    htmlLang: 'ar',
    fontClass: 'locale-ar',
  },
};

export const DEFAULT_LOCALE: LocaleCode = 'en';

export const LOCALE_CODES = Object.keys(LOCALES) as LocaleCode[];

export function isValidLocale(code: string): code is LocaleCode {
  return LOCALE_CODES.includes(code as LocaleCode);
}
