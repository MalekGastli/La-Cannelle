import { useEffect, useMemo, useState } from 'react';
import { translations, type TranslationModule } from '../translations';
// FR/TR dictionaries removed — La Cannelle is DE/EN only

export type BaseLanguage = 'EN' | 'DE';
export type Language = BaseLanguage;
export const LANGUAGES: Language[] = ['DE', 'EN'];
export const isLanguage = (value: unknown): value is Language =>
  value === 'EN' || value === 'DE';

export const DEFAULT_LANGUAGE: Language = 'DE';
export const LANGUAGE_EVENT = 'lacannelle:language';
export const STORAGE_KEY = 'lacannelle_language';

/** Resolve a `Record<'EN' | 'DE', T>` translation module for the current language. */
export const pick = <T,>(moduleContent: Record<BaseLanguage, T>, language: Language): T => {
  return moduleContent[language];
};

const createSafeProxy = (target: any, fallbackLabel = ''): any =>
  new Proxy(target ?? {}, {
    get(obj, prop: string) {
      if (prop === '__isProxy') return true;
      const value = obj?.[prop as keyof typeof obj];
      if (value === undefined || value === null) {
        // Return a readable fallback instead of throwing so UI never crashes when a key is missing
        return typeof prop === 'string' ? (fallbackLabel || prop) : '';
      }
      if (typeof value === 'object') {
        return createSafeProxy(value, fallbackLabel);
      }
      return value;
    },
  });

export const useTranslation = (module: TranslationModule) => {
  const [language, setLanguage] = useState<Language>(DEFAULT_LANGUAGE);

  // Hydrate language preference once on the client
  useEffect(() => {
    const stored = typeof window !== 'undefined'
      ? (localStorage.getItem(STORAGE_KEY) as Language | null)
      : null;
    const next = isLanguage(stored) ? stored : DEFAULT_LANGUAGE;
    setLanguage(next);
    if (typeof window !== 'undefined' && stored !== next) {
      localStorage.setItem(STORAGE_KEY, next);
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next.toLowerCase();
    }
    // Keep every hook instance (header, page, widgets) in sync
    const onChange = (event: Event) => {
      const value = (event as CustomEvent<Language>).detail;
      if (isLanguage(value)) setLanguage(value);
    };
    window.addEventListener(LANGUAGE_EVENT, onChange);
    return () => window.removeEventListener(LANGUAGE_EVENT, onChange);
  }, []);

  // Persist language selection
  const persistLanguage = (next: Language) => {
    setLanguage(next);
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEY, next);
      window.dispatchEvent(new CustomEvent(LANGUAGE_EVENT, { detail: next }));
    }
    if (typeof document !== 'undefined') {
      document.documentElement.lang = next.toLowerCase();
    }
  };

  const toggleLanguage = () => {
    persistLanguage(language === 'DE' ? 'EN' : 'DE');
  };

  const t = useMemo(() => {
    const moduleTranslations: any = translations[module] || {};
    const moduleContent =
      moduleTranslations[language] ||
      moduleTranslations.EN ||
      translations.common?.[language] ||
      translations.common?.EN ||
      {};
    return createSafeProxy(moduleContent);
  }, [language, module]);

  return {
    t,
    language,
    toggleLanguage,
    setLanguage: persistLanguage,
  };
};
