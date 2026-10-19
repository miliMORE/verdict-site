// Product dropdown: click/Enter toggles, hover opens on fine pointers, Escape and outside click close.
import { onPage } from './lifecycle';
onPage(signal => {
  document.querySelectorAll<HTMLElement>('.nav-dd').forEach(dd => {
    const btn = dd.querySelector<HTMLButtonElement>('.nav-dd-btn')!;
    let hoverAt = 0;
    const set = (o: boolean) => { dd.classList.toggle('open', o); btn.setAttribute('aria-expanded', String(o)); };
    btn.addEventListener('click', () => set(Date.now() - hoverAt < 500 || !dd.classList.contains('open')), { signal });
    if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
      let t = 0;
      dd.addEventListener('pointerenter', () => { clearTimeout(t); if (!dd.classList.contains('open')) hoverAt = Date.now(); set(true); }, { signal });
      dd.addEventListener('pointerleave', () => { t = window.setTimeout(() => set(false), 120); }, { signal });
    }
    dd.addEventListener('keydown', e => { if (e.key === 'Escape') { set(false); btn.focus(); } }, { signal });
    dd.addEventListener('focusout', e => { if (!dd.contains(e.relatedTarget as Node)) set(false); }, { signal });
    document.addEventListener('click', e => { if (!dd.contains(e.target as Node)) set(false); }, { signal });
  });
});
