/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,jsx}'],
  theme: {
    extend: {
      colors: {
        brand: {
          purple: '#6C4CF1',
          secondary: '#8B5CF6',
          light: '#F0EBFF',
        },
        teal: {
          DEFAULT: '#0FAF9A',
          light: '#E5F8F4',
        },
        coral: {
          DEFAULT: '#FF7A6B',
          light: '#FFF0ED',
        },
        sky: {
          brand: '#29B6D1',
          light: '#E8F8FC',
        },
        amber: {
          brand: '#F5A623',
          light: '#FFF6E5',
        },
        surface: {
          bg: '#F7F8FC',
          card: '#FFFFFF',
          border: '#E5EAF2',
        },
        ink: {
          main: '#18243A',
          secondary: '#64748B',
        },
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', '"Inter"', 'system-ui', 'sans-serif'],
      },
      boxShadow: {
        soft: '0 4px 20px -2px rgba(24, 36, 58, 0.05)',
        card: '0 10px 30px -5px rgba(24, 36, 58, 0.06)',
        glow: '0 10px 25px -5px rgba(108, 76, 241, 0.28)',
      },
    },
  },
  plugins: [],
};
