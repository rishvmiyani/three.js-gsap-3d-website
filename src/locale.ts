import { createContext, useContext } from 'react';

/**
 * English UI strings.
 */
export type Locale = 'en';

export const STRINGS = {
  menu: { en: 'Menu' },
  close: { en: 'Close' },
  contact: { en: 'Contact' },
  bag: { en: 'Bag' },
  home: { en: 'Home' },
  privacy: { en: 'Privacy' },
  range: { en: 'Range' },
  benefits: { en: 'Benefits' },
  mix: { en: 'Mix a pack' },
  finder: { en: 'Find your flavor' },
  halal: { en: 'Quality & standards' },
  limited: { en: 'Limited editions' },
  stores: { en: 'Find a store' },
  about: { en: 'About us' },
  faq: { en: 'FAQ' },
  newsletter: { en: 'Newsletter' },
  language: { en: 'English' },
  languageLabel: { en: 'English' },
  scroll: { en: 'Scroll to discover' },
  addToBag: { en: 'Add to bag' },
  allFlavors: { en: 'All flavors' },
  tagline: { en: 'Fuel your wild side' },
  notFoundTitle: { en: 'Lost in the wild' },
  notFoundText: { en: 'This page doesn’t exist. Head back to the range.' },
  backHome: { en: 'Back to the range' },
  shopTheRange: { en: 'Shop the range' },
  shopTitle: { en: 'Shop Grizzly Energy' },
  claims: { en: 'Eight flavors · Crafted by Rishv Miyani' },
  mixOwn: { en: 'Mix your own pack' },
} as const;

export type StringKey = keyof typeof STRINGS;

/** Flavor names (English). */
export const FLAVOR_NAMES_UR: Record<string, string> = {};

export const LOCALE_STORAGE_KEY = 'grizzly_locale';

export interface LocaleContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: StringKey) => string;
}

export const LocaleContext = createContext<LocaleContextValue>({ locale: 'en', setLocale: () => {}, t: (key) => STRINGS[key].en });

export function initialLocale(): Locale {
  return 'en';
}

export function useLocale() {
  return useContext(LocaleContext);
}
