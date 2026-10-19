// Run page setup on every ClientRouter navigation; teardown via AbortSignal on astro:before-swap,
// so window/document listeners never pile up across navigations.
export function onPage(init: (signal: AbortSignal) => void) {
  let ctl: AbortController | null = null;
  document.addEventListener('astro:page-load', () => { ctl?.abort(); ctl = new AbortController(); init(ctl.signal); });
  document.addEventListener('astro:before-swap', () => { ctl?.abort(); ctl = null; });
}
