/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        forest: {
          DEFAULT: '#064B35',
          50: '#E8F0EC',
          100: '#C7DDD2',
          200: '#9CC0AC',
          300: '#6FA285',
          400: '#3F805F',
          500: '#1C6644',
          600: '#064B35',
          700: '#073A2B',
          800: '#052E21',
          900: '#031F16',
        },
        gold: {
          DEFAULT: '#E6B943',
          50: '#FBF3DD',
          100: '#F5E4B5',
          200: '#EFD08A',
          300: '#E6B943',
          400: '#D4A736',
          500: '#B88E2A',
          600: '#947120',
          700: '#6E541A',
          800: '#483811',
        },
        navy: {
          DEFAULT: '#0B2340',
          50: '#E2E8EE',
          100: '#B8C6D5',
          200: '#839AB3',
          300: '#4E6F92',
          400: '#26496C',
          500: '#0B2340',
          600: '#091D33',
          700: '#071526',
          800: '#050E1A',
        },
        ivory: '#F8F7F0',
        'dark-text': '#17251F',
        'muted-text': '#65736C',
      },
      fontFamily: {
        display: ['"Manrope"', 'system-ui', 'sans-serif'],
        body: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      maxWidth: {
        '8xl': '88rem',
        content: '1200px',
      },
      animation: {
        'fade-in': 'fadeIn 0.6s ease-out forwards',
        'fade-up': 'fadeUp 0.7s ease-out forwards',
        'slide-in': 'slideIn 0.5s ease-out forwards',
        'scale-in': 'scaleIn 0.5s ease-out forwards',
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%': { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        slideIn: {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        scaleIn: {
          '0%': { opacity: '0', transform: 'scale(0.96)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
      },
    },
  },
  plugins: [],
};
