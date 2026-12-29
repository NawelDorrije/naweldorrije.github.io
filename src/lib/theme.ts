import { useCallback, useEffect, useState } from 'react';
import { readPref, writePref } from './storage';

export type Theme = 'light' | 'dark';
const KEY = 'nd-theme';

/** Light by default; dark only when the visitor chooses it (remembered). */
export function useTheme() {
  const [theme, setTheme] = useState<Theme>(() => (readPref(KEY) === 'dark' ? 'dark' : 'light'));

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#071325' : '#ffffff');
  }, [theme]);

  const toggle = useCallback(() => {
    setTheme((t) => {
      const next = t === 'dark' ? 'light' : 'dark';
      writePref(KEY, next);
      return next;
    });
  }, []);

  return { theme, toggle };
}
