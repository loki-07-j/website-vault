/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* Warm, light, organic — opposite of a dark luxury theme */
        cream: {
          50:  '#FDFCF8',
          100: '#FAF7F0',
          200: '#F3ECDF',
          300: '#E8DCC7',
          400: '#D9C8A9',
        },
        forest: {
          900: '#10271A',
          800: '#16331F',
          700: '#1E3A2B',
          600: '#2C5238',
          500: '#3C6B47',
          400: '#5A8A63',
        },
        leaf: {
          500: '#4F7942',
          400: '#6B9A57',
          300: '#8DB67E',
        },
        sage: {
          500: '#9CAF88',
          300: '#C2CFB4',
        },
        clay: {
          600: '#A8542B',
          500: '#C66B3D',
          400: '#D98A5E',
        },
        gold: {
          500: '#B08D57',
          400: '#CBA875',
        },
        ink: {
          900: '#161C15',
          700: '#28301F',
          500: '#3B4232',
        },
        muted: {
          500: '#6E7567',
          400: '#8A9182',
          300: '#A9AE9E',
        },
      },
      fontFamily: {
        display: ['Fraunces', 'Georgia', 'serif'],
        serif:   ['Fraunces', 'Georgia', 'serif'],
        sans:    ['"DM Sans"', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl':  ['4.5rem',  { lineHeight: '1.02' }],
        '8xl':  ['6rem',    { lineHeight: '1' }],
        '9xl':  ['8rem',    { lineHeight: '0.96' }],
      },
      borderRadius: {
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      animation: {
        'sway':         'sway 7s ease-in-out infinite',
        'sway-slow':    'sway 11s ease-in-out infinite',
        'marquee':      'marquee 38s linear infinite',
        'spin-slow':    'spin 26s linear infinite',
        'pulse-soft':   'pulseSoft 3.5s ease-in-out infinite',
      },
      keyframes: {
        sway: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-14px) rotate(2deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.5' },
          '50%':     { opacity: '1' },
        },
      },
      boxShadow: {
        soft:   '0 10px 40px rgba(30,58,43,0.08)',
        card:   '0 18px 50px rgba(30,58,43,0.10)',
        lift:   '0 30px 70px rgba(30,58,43,0.16)',
      },
      screens: {
        xs: '480px',
      },
    },
  },
  plugins: [],
}
