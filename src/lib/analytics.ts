import { site } from '../config/site';

// GoatCounter: privacy-friendly, cookie-free analytics. Nothing loads when
// `site.goatcounterCode` is empty, and nothing is ever counted locally/faked.

type GoatCounter = { count: (opts: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window {
    goatcounter?: GoatCounter & { no_onload?: boolean; allow_local?: boolean };
  }
}

const SCRIPT_SRC = 'https://gc.zgo.at/count.js';
let loaded = false;

/** Inject the official GoatCounter script once (safe to call several times). */
export function initAnalytics() {
  const code = site.goatcounterCode.trim();
  if (loaded || !code || typeof document === 'undefined') return;
  if (!/^[a-z0-9-]+$/i.test(code)) return;
  if (document.querySelector(`script[src="${SCRIPT_SRC}"]`)) return;
  loaded = true;
  const s = document.createElement('script');
  s.async = true;
  s.src = SCRIPT_SRC;
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(s);
}

/**
 * Record a named event, e.g. "click-github" or "project-open-jenkins-cicd".
 * Only fixed, non-personal names are ever sent: never form content, emails or IDs.
 */
export function track(event: string) {
  try {
    window.goatcounter?.count({ path: event, title: event, event: true });
  } catch {
    /* analytics must never break the page */
  }
}
