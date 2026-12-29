import { site } from '../config/site';

// GoatCounter: privacy-friendly, cookie-free analytics. Nothing loads when
// `site.goatcounterCode` is empty, and nothing is ever counted locally/faked.

type GoatCounter = { count: (opts: { path: string; title?: string; event?: boolean }) => void };
declare global {
  interface Window {
    goatcounter?: GoatCounter & { no_onload?: boolean; allow_local?: boolean };
  }
}

export function initAnalytics() {
  const code = site.goatcounterCode.trim();
  if (!code || typeof document === 'undefined') return;
  if (!/^[a-z0-9-]+$/i.test(code)) return;
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.dataset.goatcounter = `https://${code}.goatcounter.com/count`;
  document.head.appendChild(s);
}

/** Record a named event, e.g. "click-github" or "project-open-jenkins-cicd". */
export function track(event: string) {
  try {
    window.goatcounter?.count({ path: event, title: event, event: true });
  } catch {
    /* analytics must never break the page */
  }
}
