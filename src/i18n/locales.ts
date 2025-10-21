import type { Locale } from './i18n.types';

const locales: Record<string, Locale> = {
  en: {
    locale: 'en-GB',
    language: 'en',
    direction: 'ltr',
    calenderLocale: 'gregorian_en',
    calendar: 'gregorian',
    displayName: 'English',
  },
  fr: {
    locale: 'fr-FR',
    language: 'fr',
    direction: 'ltr',
    displayName: 'Français',
    calendar: 'gregorian',
    calenderLocale: 'gregorian_en',
  },
};

export default locales;