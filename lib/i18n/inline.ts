import type { Language } from '@/lib/hooks/useTranslation';

export function L(language: Language, de: string, en: string): string {
  if (language === 'DE') return de;
  return en;
}

const LOCALES: Record<Language, string> = { DE: 'de-DE', EN: 'en-US' };
export const localeOf = (language: Language): string => LOCALES[language];

const WEEKDAYS: Record<Language, string[]> = {
  DE: ['Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa', 'So'],
  EN: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
};
export const weekdaysOf = (language: Language): string[] => WEEKDAYS[language];

/** Explicit four-language copy for strings that interpolate values. */
export function P(language: Language, copy: Record<Language, string>): string {
  return copy[language];
}

export function minPeopleLabel(language: Language, count: number): string {
  return L(language, `${count} Personen Minimum`, `${count} guest minimum`);
}

// Descriptions that come from the seeded default menus are stored in German.
const MENU_DESCRIPTIONS: Record<string, Record<'EN', string>> = {
  'Viel Auswahl für besondere Anlässe!': { EN: 'Plenty of choice for special occasions!' },
  'Das Standard Fingerfood-Menü': { EN: 'Our standard finger food menu' },
  'Überschaulich aber preiswert!': { EN: 'Compact but good value!' },
  'Das Klassische Büffet!': { EN: 'The classic buffet!' },
};

export function menuDesc(language: Language, description?: string | null): string {
  const text = description || '';
  if (language === 'DE') return text;
  return MENU_DESCRIPTIONS[text]?.EN ?? text;
}
