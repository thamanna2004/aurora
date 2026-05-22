import type { LocaleCode } from '../constants/locales';
import en from './en';
import zh from './zh';
import ar from './ar';

export type Messages = typeof en;

const bundles: Record<LocaleCode, Messages> = { en, zh, ar };

export function getMessages(locale: LocaleCode): Messages {
  return bundles[locale] ?? bundles.en;
}
