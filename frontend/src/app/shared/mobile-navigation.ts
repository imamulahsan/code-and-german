/** Bring selected content into view on small screens without overriding motion preferences. */
export function showMobileContent(target?: HTMLElement): void {
  if (!target || !window.matchMedia('(max-width: 700px)').matches) return;
  target.scrollIntoView({
    block: 'start',
    behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches
      ? 'auto'
      : 'smooth',
  });
}
