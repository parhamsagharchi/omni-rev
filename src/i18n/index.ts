import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

import locales from './locales';
import { resources } from './resources';
import type { Language, Locale } from './i18n.types';

const DEFAULT_LANGUAGE: Language = import.meta.env.VITE_DEFAULT_LANGUAGE || 'en';

export const getDefaultLocale = (): Locale => {
  return locales[DEFAULT_LANGUAGE];
};

export const getCurrentLocale = (): Locale => {
  return locales[DEFAULT_LANGUAGE] || locales['en'];
};

i18n.use(initReactI18next).init({
  resources,
  fallbackLng: 'en',
  lng: DEFAULT_LANGUAGE,
  defaultNS: 'general',
  react: {
    bindI18n: 'languageChanged',
    bindI18nStore: '',
    transEmptyNodeValue: '',
    transSupportBasicHtmlNodes: true,
    useSuspense: true,
  },
});

export default i18n;
