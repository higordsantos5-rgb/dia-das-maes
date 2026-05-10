/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        display: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
        body: ['Inter', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: {
          50: '#fffaf1',
          100: '#f7ead6',
          200: '#ead2b3',
          700: '#7a4f34',
          900: '#3f261b',
        },
        rosewarm: {
          100: '#ffe4e6',
          200: '#fecdd3',
          500: '#e45f78',
          700: '#a83a4f',
        },
        goldsoft: '#d6a94a',
      },
      boxShadow: {
        paper: '0 26px 80px rgba(87, 54, 35, 0.22), 0 8px 24px rgba(87, 54, 35, 0.12)',
        photo: '0 24px 55px rgba(82, 42, 35, 0.23)',
      },
      backgroundImage: {
        papergrain:
          'radial-gradient(circle at 20% 20%, rgba(122, 79, 52, 0.08) 0 1px, transparent 1px), linear-gradient(135deg, rgba(255,255,255,0.45), rgba(214,169,74,0.10))',
      },
    },
  },
  plugins: [],
};
