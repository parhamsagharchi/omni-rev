type Direction = 'ltr';

export type Language = 'en' | 'fr';

export type Locale = {
  locale: string;
  language: string;
  direction: Direction;
  displayName: string;
  calendar: 'gregorian';
  calenderLocale: 'gregorian_en';
};
