import {createContext, useContext, useLayoutEffect, useState} from 'react';
import {messages} from './messages';

export const languages = [
  {code: 'en', name: 'English'},
  {code: 'ar', name: 'العربية', rtl: true},
  {code: 'ur', name: 'اردو', rtl: true},
  {code: 'hi', name: 'हिन्दी'},
];
const storageKey = 'haya-moon-language';
const LocaleContext = createContext(null);

function initialLanguage() {
  try {
    const stored = localStorage.getItem(storageKey);
    if (languages.some(language => language.code === stored)) return stored;
  } catch {
    // Language changes still work when browser storage is unavailable.
  }
  return 'en';
}

export function LocaleProvider({children}) {
  const [locale, setLocale] = useState(initialLanguage);
  const rtl = Boolean(languages.find(language => language.code === locale)?.rtl);

  useLayoutEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = rtl ? 'rtl' : 'ltr';
    try {
      localStorage.setItem(storageKey, locale);
    } catch {
      // Persistence is optional.
    }
  }, [locale, rtl]);

  const t = (text) => typeof text === 'string' ? messages[text.trim().toLowerCase()]?.[locale] ?? text : text;
  return <LocaleContext.Provider value={{locale, setLocale, rtl, t}}>{children}</LocaleContext.Provider>;
}

export function useLocale() {
  return useContext(LocaleContext);
}
