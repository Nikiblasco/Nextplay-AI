import type { MouseEvent } from 'react';

/**
 * In-page links under HashRouter.
 * The router owns the URL hash (#/app/...), so a plain href="#features" is treated as a route
 * and lands on the 404 page. These helpers scroll to the element instead and leave the URL alone.
 */
export function scrollToId(id: string, { focus = false }: { focus?: boolean } = {}) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
  if (focus) {
    if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
    el.focus({ preventScroll: true });
  }
}

/** onClick handler for an <a href="#id">: scrolls (and optionally focuses) without touching the route. */
export const inPageLink = (id: string, opts?: { focus?: boolean; then?: () => void }) => (e: MouseEvent<HTMLAnchorElement>) => {
  e.preventDefault();
  scrollToId(id, opts);
  opts?.then?.();
};
