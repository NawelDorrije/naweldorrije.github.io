// Preferences (language, theme) live in localStorage. Storage can be blocked
// (private mode, strict settings), so every access is guarded.
export function readPref(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

export function writePref(key: string, value: string) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* preference simply not remembered */
  }
}
