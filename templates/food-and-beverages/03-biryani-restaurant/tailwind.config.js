/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Warm, dark, spice-forward — NOT cold black+gold, NOT light-organic */
        char: {
          900: '#0C0604',  // deepest
          800: '#150B07',  // page bg
          700: '#1F120C',  // surface
          600: '#2C1A11',  // raised
          500: '#3D2719',  // border / hairline base
        },
        saffron: {
          300: '#F7C766',
          400: '#F0B43F',
          500: '#E9A23B',
          600: '#C9852A',
        },
        chili: {
          400: '#D9543F',
          500: '#C0392B',
          600: '#9E2A1E',
        },
        cream: {
          100: '#F6EAD7',
          200: '#E7D4B8',
          300: '#CDB390',
        },
        muted: {
          400: '#B79B82',
          500: '#8A745F',
          600: '#5E4A3A',
        },
      },
      fontFamily: {
        display: ['"Yeseva One"', 'Georgia', 'serif'],
        serif:   ['"Yeseva One"', 'Georgia', 'serif'],
        sans:    ['Mulish', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem',  { lineHeight: '1.02' }],
        '8xl': ['6rem',    { lineHeight: '1' }],
        '9xl': ['8rem',    { lineHeight: '0.95' }],
      },
      borderRadius: {
        arch: '50% 50% 12px 12px / 38% 38% 12px 12px', // Mughal-arch top
        '4xl': '2rem',
      },
      animation: {
        'steam':      'steam 6s ease-in-out infinite',
        'shimmer':    'shimmer 3.5s linear infinite',
        'marquee':    'marquee 36s linear infinite',
        'float':      'float 7s ease-in-out infinite',
        'spin-slow':  'spin 30s linear infinite',
        'pulse-soft': 'pulseSoft 3.5s ease-in-out infinite',
      },
      keyframes: {
        steam: {
          '0%,100%': { transform: 'translateY(0) scaleX(1)', opacity: '0.35' },
          '50%':     { transform: 'translateY(-16px) scaleX(1.08)', opacity: '0.6' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-14px) rotate(3deg)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.5' },
          '50%':     { opacity: '1' },
        },
      },
      boxShadow: {
        ember:    '0 20px 60px rgba(0,0,0,0.55), 0 0 40px rgba(233,162,59,0.10)',
        glow:     '0 0 40px rgba(233,162,59,0.35)',
        'glow-lg':'0 0 70px rgba(233,162,59,0.45)',
        plate:    '0 30px 80px rgba(0,0,0,0.7)',
      },
      backgroundImage: {
        'saffron-grad': 'linear-gradient(135deg, #C9852A 0%, #F0B43F 50%, #E9A23B 100%)',
      },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
}
