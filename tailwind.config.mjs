export default {
  content: ['./src/**/*.{astro,html,js,ts,md}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#030c1d', 800: '#0b1a33', 700: '#132643' }, brand: { DEFAULT: '#0082ba', cta: '#007eb5', dark: '#006a99', light: '#e6f4fa' } /* cta: closest shade to #0082ba with >= 4.5:1 against white (4.52:1), C8 2026-10-23 */, accent: { DEFAULT: '#84bd00', dark: '#5f8a00', light: '#f2f8e3' } },
    fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
  } },
};
