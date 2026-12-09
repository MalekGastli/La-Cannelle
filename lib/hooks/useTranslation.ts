import { useEffect, useMemo, useState } from 'react';
import { translations, type TranslationModule } from '../translations';
import { TR } from '../translations/dictionaries';

export type BaseLanguage = 'EN' | 'FR';
export type Language = BaseLanguage | 'TR';
export const LANGUAGES: Language[] = ['TR', 'EN', 'FR'];
export const isLanguage = (value: unknown): value is Language =>
  value === 'EN' || value === 'FR' || value === 'TR';

const DICTIONARIES: Record<'TR', Record<string, string>> = { TR };

const localizeDeep = (node: any, dict: Record<string, string>): any => {
  if (typeof node === 'string') return dict[node] ?? node;
  if (Array.isArray(node)) return node.map((item) => localizeDeep(item, dict));
  if (node && typeof node === 'object') {
    const out: Record<string, any> = {};
    for (const key of Object.keys(node)) out[key] = localizeDeep(node[key], dict);
    return out;
  }
  return node;
};

export const DEFAULT_LANGUAGE: Language = 'FR';
export const LANGUAGE_EVENT = 'eclattraiteur:language';
export const STORAGE_KEY = 'eclattraiteur_language';

const pickCache = new WeakMap<object, Partial<Record<'TR', any>>>();

/** Resolve a `Record<'EN' | 'FR', T>` translation module for any language (TR derives from EN). */
export const pick = <T,>(moduleContent: Record<BaseLanguage, T>, language: Language): T => {
  if (language === 'FR' || language === 'EN') return moduleContent[language];
  const cached = pickCache.get(moduleContent) ?? {};
  if (!cached[language]) {
    cached[language] = localizeDeep(moduleContent.EN, DICTIONARIES[language]);
    pickCache.set(moduleContent, cached);
  }
  return cached[language] as T;
};

const createSafeProxy = (target: any, fallbackLabel = ''): any =>
  new Proxy(target ?? {}, {
    get(obj, prop: string) {
      if (prop === '__isProxy') return true;
      const value = obj?.[prop as keyof typeof obj];
      if (value === undefined || value === null) {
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
    const onChange = (event: Event) => {
      const value = (event as CustomEvent<Language>).detail;
      if (isLanguage(value)) setLanguage(value);
    };
    window.addEventListener(LANGUAGE_EVENT, onChange);
    return () => window.removeEventListener(LANGUAGE_EVENT, onChange);
  }, []);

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
    persistLanguage(language === 'FR' ? 'EN' : 'FR');
  };

  const t = useMemo(() => {
    const moduleTranslations: any = translations[module] || {};
    if (language === 'TR') {
      const base = moduleTranslations.EN ?? translations.common.EN;
      return createSafeProxy(localizeDeep(base, DICTIONARIES.TR));
    }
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
