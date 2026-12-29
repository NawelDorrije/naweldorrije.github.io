import { createContext } from 'react';
import type { Lang } from './types';
import type { UIKey } from '../content/ui';

export type Ctx = {
  lang: Lang;
  setLang: (l: Lang) => void;
  /** Translate a UI string key. */
  t: (key: UIKey) => string;
  /** Pick the current language from a localized value. */
  pick: <T>(value: Record<Lang, T>) => T;
};

export const I18nContext = createContext<Ctx | null>(null);
