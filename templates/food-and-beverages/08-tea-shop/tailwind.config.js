/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* AMARA — jewel-toned pine-teal base, jade primary, honey + copper
           warmth. Deliberately NOT black+gold, NOT light cream+green,
           NOT espresso+saffron (the three previous templates). */
        ink: {
          950: '#06100D',  // deepest void
          900: '#0A1714',  // page background
          800: '#0F211C',  // surface / cards
          700: '#163029',  // raised panels
          600: '#1E3F36',  // hairline / border base
          500: '#2A5247',  // strong border
        },
        jade: {
          200: '#BFEAD4',
          300: '#92DBB7',
          400: '#5FC79B',
          500: '#3FB286',  // primary
          600: '#2E9070',
          700: '#226E56',
        },
        honey: {
          300: '#F4D599',
          400: '#E9BB6C',
          500: '#DDA049',  // warm accent
          600: '#C5842F',
        },
        copper: {
          400: '#CE9268',
          500: '#B87333',
          600: '#965A22',
        },
        clay: {
          400: '#D9977A',
          500: '#C2714F',
          600: '#A0573A',
        },
        porcelain: {
          100: '#F6F1E8',  // headings / light text
          200: '#EAE2D3',  // body text
          300: '#D5Cab6',
        },
        sage: {
          400: '#9FB6A8',  // secondary text
          500: '#7C968A',
          600: '#5A7167',
        },
      },
      fontFamily: {
        display: ['Marcellus', 'Cormorant Garamond', 'serif'],
        serif:   ['Marcellus', 'Cormorant Garamond', 'serif'],
        sans:    ['Jost', 'system-ui', 'sans-serif'],
        body:    ['Jost', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem',  { lineHeight: '1.03' }],
        '8xl': ['6rem',    { lineHeight: '1' }],
        '9xl': ['8rem',    { lineHeight: '0.94' }],
        '10xl':['10rem',   { lineHeight: '0.9' }],
      },
      letterSpacing: {
        ultra: '0.42em',
      },
      borderRadius: {
        leaf: '60% 40% 55% 45% / 55% 50% 50% 45%', // organic tea-leaf blob
        '4xl': '2rem',
      },
      animation: {
        'steam':      'steam 7s ease-in-out infinite',
        'steam-slow': 'steam 11s ease-in-out infinite',
        'drift':      'drift 16s ease-in-out infinite',
        'marquee':    'marquee 40s linear infinite',
        'float':      'float 8s ease-in-out infinite',
        'spin-slow':  'spin 36s linear infinite',
        'pulse-soft': 'pulseSoft 4s ease-in-out infinite',
        'pour':       'pour 2.4s ease-in-out infinite',
        'sheen':      'sheen 4s linear infinite',
      },
      keyframes: {
        steam: {
          '0%,100%': { transform: 'translateY(0) scaleX(1)',     opacity: '0.25' },
          '50%':     { transform: 'translateY(-18px) scaleX(1.1)', opacity: '0.55' },
        },
        drift: {
          '0%,100%': { transform: 'translate(0,0) rotate(0deg)' },
          '33%':     { transform: 'translate(14px,-20px) rotate(8deg)' },
          '66%':     { transform: 'translate(-12px,-10px) rotate(-6deg)' },
        },
        marquee: {
          '0%':   { transform: 'translateX(0)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-16px) rotate(2deg)' },
        },
        pulseSoft: {
          '0%,100%': { opacity: '0.45' },
          '50%':     { opacity: '1' },
        },
        pour: {
          '0%':   { transform: 'scaleY(0)', opacity: '0', transformOrigin: 'top' },
          '30%':  { transform: 'scaleY(1)', opacity: '0.9' },
          '100%': { transform: 'scaleY(1)', opacity: '0.9' },
        },
        sheen: {
          '0%':   { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
      },
      boxShadow: {
        steep:    '0 24px 70px -20px rgba(0,0,0,0.7), 0 0 0 1px rgba(63,178,134,0.06)',
        glow:     '0 0 40px rgba(63,178,134,0.30)',
        'glow-honey': '0 0 50px rgba(221,160,73,0.28)',
        rail:     '24px 0 60px -30px rgba(0,0,0,0.8)',
        card:     '0 18px 50px -22px rgba(0,0,0,0.65)',
      },
      backgroundImage: {
        'jade-grad':   'linear-gradient(135deg, #2E9070 0%, #3FB286 50%, #5FC79B 100%)',
        'honey-grad':  'linear-gradient(135deg, #C5842F 0%, #DDA049 55%, #F4D599 100%)',
        'ink-fade':    'linear-gradient(180deg, rgba(10,23,20,0) 0%, #0A1714 88%)',
        'sheen-grad':  'linear-gradient(110deg, transparent 30%, rgba(246,241,232,0.18) 50%, transparent 70%)',
      },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
}
