import React, { useCallback, useEffect, useState } from 'react';
import { LocaleContext, STRINGS, initialLocale, type Locale, type StringKey } from './locale';

/** Provides the UI language (English, left-to-right). */
export const LocaleProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  useEffect(() => {
    document.documentElement.lang = 'en';
    document.documentElement.dir = 'ltr';
  }, []);

  const setLocale = useCallback((_next: Locale) => {
    setLocaleState('en');
  }, []);

  const t = useCallback((key: StringKey) => STRINGS[key][locale], [locale]);

  return <LocaleContext.Provider value={{ locale, setLocale, t }}>{children}</LocaleContext.Provider>;
};
