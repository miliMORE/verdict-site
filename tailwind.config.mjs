export default {
  content: ['./src/**/*.{astro,html,js,ts,md}'],
  theme: { extend: {
    colors: { navy: { DEFAULT: '#030c1d', 800: '#0b1a33', 700: '#132643' }, brand: { DEFAULT: '#0082ba', dark: '#006a99', light: '#e6f4fa' }, accent: { DEFAULT: '#84bd00', dark: '#5f8a00', light: '#f2f8e3' } },
    fontFamily: { sans: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'] },
  } },
};
