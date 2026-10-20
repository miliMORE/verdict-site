// Lazy GSAP reveals. GSAP is never in the initial JS: it is imported after idle, only when motion is allowed.
// Elements are visible by default; only below-the-fold targets are hidden, and only once GSAP is ready.
import { onPage } from './lifecycle';
const SEL = '[data-reveal], .tile, .step-card, main h2.h2';
type G = typeof import('gsap')['gsap'];
let gsapP: Promise<{ gsap: G; ST: any }> | null = null;
const load = () => (gsapP ??= Promise.all([import('gsap'), import('gsap/ScrollTrigger')]).then(([g, s]) => { g.gsap.registerPlugin(s.ScrollTrigger); return { gsap: g.gsap, ST: s.ScrollTrigger }; }));
const idle = (fn: () => void) => ('requestIdleCallback' in window ? (window as any).requestIdleCallback(fn, { timeout: 1500 }) : setTimeout(fn, 300));
onPage(signal => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  idle(async () => {
    if (signal.aborted) return;
    const { gsap, ST } = await load();
    if (signal.aborted) return;
    const els = [...document.querySelectorAll<HTMLElement>(SEL)].filter(el => el.getBoundingClientRect().top > innerHeight * 0.92);
    if (!els.length) return;
    document.documentElement.classList.add('js-motion');
    gsap.set(els, { opacity: 0, y: 16 }); // opacity, not autoAlpha: hidden-but-focusable, so keyboard order never skips cards
    ST.batch(els, { start: 'top 90%', once: true, onEnter: (b: Element[]) => gsap.to(b, { opacity: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity,visibility' }) });
    // A keyboard user tabbing into a not-yet-revealed card sees it at once.
    document.addEventListener('focusin', e => { const t = (e.target as Element).closest?.(SEL); if (t && els.includes(t as HTMLElement)) gsap.to(t, { opacity: 1, y: 0, duration: 0.2, clearProps: 'transform,opacity' }); }, { signal });
    signal.addEventListener('abort', () => { ST.getAll().forEach((t: any) => t.kill()); gsap.killTweensOf(els); gsap.set(els, { clearProps: 'all' }); });
  });
});

// Restore once-per-session flags after each swap (ClientRouter resets <html> classes),
// so the persisted header logo never replays its draw.
document.addEventListener('astro:after-swap', () => {
  try { const h = document.documentElement; if (sessionStorage.getItem('vm-head')) h.classList.add('head-seen'); if (sessionStorage.getItem('vm-hero')) h.classList.add('hero-seen'); } catch {}
});

// Thin brand-blue progress line during navigation. Module-level listeners: registered once.
const bar = () => document.querySelector<HTMLElement>('.nav-progress');
document.addEventListener('astro:before-preparation', () => {
  const b = bar(); if (!b) return;
  b.classList.remove('is-done', 'is-loading'); void b.offsetWidth; b.classList.add('is-loading');
});
document.addEventListener('astro:page-load', () => {
  const b = bar(); if (!b || !b.classList.contains('is-loading')) return;
  b.classList.replace('is-loading', 'is-done');
  setTimeout(() => b.classList.remove('is-done'), 450);
});
