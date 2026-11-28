/** @type {import('tailwindcss').Config} */
// All colours and fonts come from the Guider design system.
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: '#006B5A', ink: '#002425', container: '#86F3D8' },
        secondary: '#14967F',
        deep: '#0B3B3C',
        gold: '#F4B446',
        surface: { DEFAULT: '#FBF9F6', card: '#FFFFFF', muted: '#F5F3F0', muted2: '#EFEEEB' },
        ink: { DEFAULT: '#1B1C1A', soft: '#404848', muted: '#7AA5A6' },
        outline: '#C0C8C8',
        danger: '#BA1A1A',
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        script: ['Caveat', 'cursive'],
      },
      borderRadius: { card: '16px', control: '12px' },
      boxShadow: {
        card: '0 1px 2px rgba(0,0,0,0.05)',
        hover: '0 4px 6px -1px rgba(0,0,0,0.1)',
        brand: '0 4px 6px -1px rgba(0,107,90,0.2)',
      },
    },
  },
  plugins: [],
}
