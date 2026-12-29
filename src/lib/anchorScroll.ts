/**
 * Sections use `content-visibility: auto` for a fast first paint: until a
 * section has been rendered once, the browser only reserves an estimated
 * height for it. A jump to a far anchor (e.g. #contact) would then be computed
 * with estimates and stop short once real heights are known.
 *
 * As soon as the visitor follows an in-page link (or opens a deep link), lay
 * every section out once — `.sections-ready` — so the scroll is computed with
 * real heights and lands exactly under the header. This happens on a visitor
 * action, never during the initial page load.
 */
const READY = 'sections-ready';

function targetOf(hash: string): HTMLElement | null {
  if (hash.length < 2 || hash.startsWith('#case-')) return null;
  try {
    return document.getElementById(decodeURIComponent(hash.slice(1)));
  } catch {
    return null;
  }
}

function prepare(): void {
  const root = document.documentElement;
  if (root.classList.contains(READY)) return;
  root.classList.add(READY);
  void root.offsetHeight; // apply the real layout before the browser scrolls
}

/** Install once; returns a cleanup function. */
export function installAnchorScroll(): () => void {
  // Capture phase: runs before the browser performs the link's default scroll.
  const onClick = (e: MouseEvent) => {
    const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
    if (a && targetOf(a.getAttribute('href') ?? '')) prepare();
  };
  // Hash typed or changed without a click (back/forward, edited URL).
  const onHash = () => {
    const target = targetOf(window.location.hash);
    if (target && !document.documentElement.classList.contains(READY)) {
      prepare();
      target.scrollIntoView({ block: 'start' });
    }
  };
  document.addEventListener('click', onClick, true);
  window.addEventListener('hashchange', onHash);

  // Deep link opened directly (https://…/#contact).
  const initial = targetOf(window.location.hash);
  if (initial) {
    prepare();
    const align = () => {
      // Only if the visitor has not moved on since.
      if (targetOf(window.location.hash) === initial) initial.scrollIntoView({ block: 'start', behavior: 'instant' });
    };
    align();
    // Fonts and images arriving can still shift the layout: realign once they are in.
    void document.fonts?.ready.then(align);
    if (document.readyState !== 'complete') window.addEventListener('load', align, { once: true });
  }

  return () => {
    document.removeEventListener('click', onClick, true);
    window.removeEventListener('hashchange', onHash);
  };
}
