import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react';
import { LANGS, type L, type Lang } from './types';
import { I18nContext, type Ctx } from './context';
import { ui } from '../content/ui';
import { readPref, writePref } from '../lib/storage';

const STORAGE_KEY = 'nd-lang';

function initialLang(): Lang {
  const saved = readPref(STORAGE_KEY);
  return LANGS.includes(saved as Lang) ? (saved as Lang) : 'en';
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang);

  const setLang = useCallback((l: Lang) => {
    setLangState(l);
    writePref(STORAGE_KEY, l);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = ui.metaTitle[lang];
    document.querySelector('meta[name="description"]')?.setAttribute('content', ui.metaDescription[lang]);
  }, [lang]);

  const value = useMemo<Ctx>(
    () => ({
      lang,
      setLang,
      t: (key) => (ui[key] as L)[lang],
      pick: (v) => v[lang],
    }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}
