/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#E64A19',
          'primary-dark': '#C93B10',
          secondary: '#F4A226',
          accent: '#4E8B3D',
          dark: '#3E1F0D',
          cream: '#FFFBF5',
          sand: '#FFF3E2',
        },
      },
      fontFamily: {
        sans: ['"Hind Siliguri"', '"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        card: '0 6px 24px -6px rgba(62, 31, 13, 0.10)',
        soft: '0 2px 12px -2px rgba(62, 31, 13, 0.08)',
      },
    },
  },
  plugins: [],
};
