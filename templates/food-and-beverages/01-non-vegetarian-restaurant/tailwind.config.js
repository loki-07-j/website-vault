/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        dark: {
          950: '#040201',
          900: '#060302',
          800: '#0F0804',
          700: '#1A0F08',
          600: '#2A1F14',
          500: '#3D2D1E',
          400: '#5A3D28',
        },
        gold: {
          300: '#F5D99A',
          400: '#E8C47A',
          500: '#C8902A',
          600: '#A87020',
          700: '#7A5015',
        },
        crimson: {
          400: '#C03030',
          500: '#8B1C1C',
          600: '#6B1515',
        },
        cream: {
          50:  '#FDFAF5',
          100: '#F5E6D0',
          200: '#E8D5BA',
          300: '#D4C0A0',
        },
        muted: {
          400: '#9A8C7A',
          500: '#7A6E62',
          600: '#5A504A',
        },
      },
      fontFamily: {
        serif:  ['"Playfair Display"', 'Georgia', 'serif'],
        sans:   ['"Inter"', 'system-ui', 'sans-serif'],
        accent: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },
      fontSize: {
        '8xl': ['6rem',   { lineHeight: '1.05' }],
        '9xl': ['8rem',   { lineHeight: '1' }],
        '10xl':['10rem',  { lineHeight: '1' }],
      },
      animation: {
        'shimmer':         'shimmer 3s linear infinite',
        'float':           'float 6s ease-in-out infinite',
        'float-delayed':   'float 6s ease-in-out 2s infinite',
        'marquee':         'marquee 30s linear infinite',
        'marquee-rev':     'marquee 30s linear reverse infinite',
        'pulse-gold':      'pulseGold 3s ease-in-out infinite',
        'spin-slow':       'spin 25s linear infinite',
        'fade-in-up':      'fadeInUp 0.8s ease forwards',
        'grain':           'grain 0.5s steps(1) infinite',
      },
      keyframes: {
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
          '50%':      { transform: 'translateY(-18px) rotate(1deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseGold: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(200,144,42,0.15)' },
          '50%':      { boxShadow: '0 0 50px rgba(200,144,42,0.45)' },
        },
        fadeInUp: {
          from: { opacity: '0', transform: 'translateY(30px)' },
          to:   { opacity: '1', transform: 'translateY(0)' },
        },
        grain: {
          '0%, 100%': { transform: 'translate(0,0)' },
          '10%':  { transform: 'translate(-5%,-10%)' },
          '20%':  { transform: 'translate(-15%,5%)' },
          '30%':  { transform: 'translate(7%,-25%)' },
          '40%':  { transform: 'translate(-5%,25%)' },
          '50%':  { transform: 'translate(-15%,10%)' },
          '60%':  { transform: 'translate(15%,0%)' },
          '70%':  { transform: 'translate(0%,15%)' },
          '80%':  { transform: 'translate(3%,35%)' },
          '90%':  { transform: 'translate(-10%,10%)' },
        },
      },
      backgroundImage: {
        'gradient-gold':   'linear-gradient(135deg, #C8902A 0%, #E8C47A 50%, #C8902A 100%)',
        'gradient-gold-v': 'linear-gradient(180deg, #C8902A 0%, #E8C47A 100%)',
        'gradient-dark':   'linear-gradient(135deg, #060302 0%, #1A0F08 100%)',
        'gradient-card':   'linear-gradient(135deg, rgba(200,144,42,0.07) 0%, rgba(255,255,255,0.02) 100%)',
        'gradient-hero':   'linear-gradient(to right, rgba(6,3,2,0.95) 50%, rgba(6,3,2,0.4) 100%)',
        'gradient-hero-mob':'linear-gradient(to bottom, rgba(6,3,2,0.5) 0%, rgba(6,3,2,0.92) 100%)',
      },
      boxShadow: {
        'gold':       '0 0 30px rgba(200,144,42,0.15), 0 0 60px rgba(200,144,42,0.05)',
        'gold-lg':    '0 0 60px rgba(200,144,42,0.3), 0 0 120px rgba(200,144,42,0.1)',
        'gold-inner': 'inset 0 1px 0 rgba(232,196,122,0.2)',
        'card':       '0 4px 40px rgba(0,0,0,0.6)',
        'card-hover': '0 20px 70px rgba(0,0,0,0.7), 0 0 40px rgba(200,144,42,0.12)',
        'dish':       '0 30px 80px rgba(0,0,0,0.8), 0 10px 30px rgba(200,144,42,0.15)',
      },
      screens: {
        'xs': '480px',
        '3xl': '1920px',
      },
    },
  },
  plugins: [],
}
