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
    gsap.set(els, { autoAlpha: 0, y: 16 });
    ST.batch(els, { start: 'top 90%', once: true, onEnter: (b: Element[]) => gsap.to(b, { autoAlpha: 1, y: 0, duration: 0.55, ease: 'power3.out', stagger: 0.06, clearProps: 'transform,opacity,visibility' }) });
    signal.addEventListener('abort', () => { ST.getAll().forEach((t: any) => t.kill()); gsap.killTweensOf(els); gsap.set(els, { clearProps: 'all' }); });
  });
});

// Slash wipe once per navigation (skipped on first load and under reduced motion).
document.addEventListener('astro:after-swap', () => {
  // ClientRouter resets <html> classes; restore once-per-session flags so the persisted header logo doesn't replay.
  try { const h = document.documentElement; if (sessionStorage.getItem('vm-head')) h.classList.add('head-seen'); if (sessionStorage.getItem('vm-hero')) h.classList.add('hero-seen'); } catch {}
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const h = document.documentElement; h.classList.remove('vt-run'); void h.offsetWidth; h.classList.add('vt-run');
  setTimeout(() => h.classList.remove('vt-run'), 700);
});
