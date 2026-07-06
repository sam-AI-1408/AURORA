import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        display: ['Orbitron', 'Rajdhani', 'sans-serif'],
        mono: ['JetBrains Mono', 'monospace'],
      },
      colors: {
        aurora: {
          50: '#F5F7FF',
          100: '#E5E9FF',
          200: '#C7CDFD',
          300: '#9CA0FA',
          400: '#6C63FF',
          500: '#5B4CED',
          600: '#4339C5',
          700: '#342B90',
          800: '#251F63',
          900: '#151338',
        },
      },
      boxShadow: {
        glow: '0 0 40px rgba(102, 126, 234, 0.25)',
        soft: '0 20px 80px rgba(0, 0, 0, 0.35)',
      },
      backgroundImage: {
        'cyber-gradient': 'radial-gradient(circle at top, rgba(108,99,255,0.16), transparent 28%), radial-gradient(circle at 80% 20%, rgba(0,229,255,0.14), transparent 24%), linear-gradient(180deg, #050816 0%, #0B1220 100%)',
      },
    },
  },
  plugins: [require('@tailwindcss/typography')],
};

export default config;
