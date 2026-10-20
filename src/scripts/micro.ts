// PR6 micro-interactions: count-up stats, workflow step sequence, magnetic demo buttons.
// All gated on reduced motion; magnetic only on fine pointers. Transform/opacity only.
import { onPage } from './lifecycle';
onPage(signal => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // Pause infinite CSS loops (pattern drift, badge idle) off-screen and in hidden tabs.
  const vis = () => document.documentElement.classList.toggle('tab-hidden', document.hidden);
  document.addEventListener('visibilitychange', vis, { signal }); vis();
  if ('IntersectionObserver' in window) {
    const lo = new IntersectionObserver(es => es.forEach(e => (e.target as HTMLElement).classList.toggle('loop-off', !e.isIntersecting)));
    document.querySelectorAll('.mark-pattern, .hb3d').forEach(el => lo.observe(el));
    signal.addEventListener('abort', () => lo.disconnect());
  }
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return; io.unobserve(e.target); const el = e.target as HTMLElement;
    if (el.dataset.count) {
      const n = +el.dataset.count, t0 = performance.now(), d = 900;
      const tick = (t: number) => { if (signal.aborted) return; const p = Math.min(1, (t - t0) / d); el.textContent = String(Math.round(n * (1 - Math.pow(1 - p, 3)))); if (p < 1) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    } else el.classList.add('in');
  }), { threshold: 0.4 });
  signal.addEventListener('abort', () => io.disconnect());
  // Only animate things that start below the fold, so nothing visible ever resets.
  const below = (el: Element) => el.getBoundingClientRect().top > innerHeight;
  document.querySelectorAll<HTMLElement>('[data-count]').forEach(el => { if (below(el)) { el.textContent = '0'; io.observe(el); } });
  document.querySelectorAll<HTMLElement>('.wf').forEach(el => { if (below(el)) { el.classList.add('wf-arm'); io.observe(el); } });
  if (!matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach(btn => {
    const label = btn.querySelector<HTMLElement>('.mag-label');
    let raf = 0;
    const set = (x: number, y: number) => { btn.style.transform = x || y ? `translate(${x}px, ${y}px)` : ''; if (label) label.style.transform = x || y ? `translate(${x * 0.5}px, ${y * 0.5}px)` : ''; };
    const move = (e: PointerEvent) => { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
      const r = btn.getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2, dx = e.clientX - cx, dy = e.clientY - cy, dist = Math.hypot(dx, dy), R = 80 + r.width / 2;
      if (dist > R) { if (btn.classList.contains('mag-on')) { btn.classList.remove('mag-on'); set(0, 0); } return; }
      const k = 6 * (1 - dist / R) / Math.max(1, dist); btn.classList.add('mag-on'); set(dx * k, dy * k);
    }); };
    addEventListener('pointermove', move, { passive: true, signal });
    signal.addEventListener('abort', () => { cancelAnimationFrame(raf); set(0, 0); });
  });
});
