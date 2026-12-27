import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { safeStorage } from './safeStorage';

// The languages the game is in. English is the original; Traditional Chinese
// follows Taiwan conventions (docs/localization.md).
export const LOCALES = ['en', 'zh-TW'];

// A first visit takes the browser's language: Traditional Chinese for
// Taiwan, Hong Kong and Macau, English for everyone else.
const fromBrowser = () => {
  const languages = navigator.languages ?? [navigator.language ?? 'en'];
  const traditional = languages.some(language =>
    /^zh-(tw|hk|mo|hant)/i.test(language)
  );
  return traditional ? 'zh-TW' : 'en';
};

export const useLocaleStore = create(
  persist(
    set => ({
      locale: fromBrowser(),
      setLocale: locale => {
        if (LOCALES.includes(locale)) set({ locale });
      },
    }),
    { name: 'locale-storage', storage: safeStorage }
  )
);
