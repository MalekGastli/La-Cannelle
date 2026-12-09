import type { Language } from '@/lib/hooks/useTranslation';
import { INLINE_TR } from './inlineDictionaries';

/**
 * Inline copy for the public pages: French and English are written next to the markup,
 * Turkish is looked up by the English source string (falls back to English).
 */
export function L(language: Language, fr: string, en: string): string {
  if (language === 'FR') return fr;
  if (language === 'TR') return INLINE_TR[en] ?? en;
  return en;
}

const LOCALES: Record<Language, string> = { EN: 'en-US', FR: 'fr-FR', TR: 'tr-TR' };
export const localeOf = (language: Language): string => LOCALES[language];

const WEEKDAYS: Record<Language, string[]> = {
  EN: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  FR: ['Lun', 'Mar', 'Mer', 'Jeu', 'Ven', 'Sam', 'Dim'],
  TR: ['Pzt', 'Sal', 'Çar', 'Per', 'Cum', 'Cmt', 'Paz'],
};
export const weekdaysOf = (language: Language): string[] => WEEKDAYS[language];

/** Explicit three-language copy for strings that interpolate values. */
export function P(language: Language, copy: Record<Language, string>): string {
  return copy[language];
}

/** "N guests minimum" in all three languages. */
export function minPeopleLabel(language: Language, count: number): string {
  return P(language, {
    EN: `${count} guest minimum`,
    FR: `${count} convives minimum`,
    TR: `En az ${count} kişi`,
  });
}

const MENU_DESCRIPTIONS: Record<string, Record<'EN' | 'FR' | 'TR', string>> = {
  'Un grand choix pour les grandes occasions !': {
    EN: 'Plenty of choice for special occasions!',
    FR: 'Un grand choix pour les grandes occasions !',
    TR: 'Özel günler için geniş seçenekler!',
  },
  'Notre menu de bouchées standard': {
    EN: 'Our standard finger food menu',
    FR: 'Notre menu de bouchées standard',
    TR: 'Standart fingerfood menümüz',
  },
  'Simple mais économique !': {
    EN: 'Compact but good value!',
    FR: 'Simple mais économique !',
    TR: 'Sade ama uygun fiyatlı!',
  },
  'Le buffet classique !': {
    EN: 'The classic buffet!',
    FR: 'Le buffet classique !',
    TR: 'Klasik büfe!',
  },
};

export function menuDesc(language: Language, description?: string | null): string {
  const text = description || '';
  if (language === 'FR') return text;
  return MENU_DESCRIPTIONS[text]?.[language] ?? text;
}
