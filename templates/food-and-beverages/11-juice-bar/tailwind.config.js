/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        /* VIVA — bright, juicy, multi-fruit on a coconut-cream canvas with a
           blackberry-plum anchor. Deliberately NOT black+gold, NOT cream+forest-green,
           NOT espresso+saffron, NOT pine-teal+jade (the four previous templates). */
        coconut: {
          50:  '#FFFDFA',  // page background
          100: '#FFF7EE',  // cards / raised
          200: '#FBEDDF',  // soft border
          300: '#F3DEC9',
        },
        plum: {
          900: '#160516',  // deepest
          800: '#22091F',  // dark sections / footer
          700: '#360F2F',  // raised dark
          600: '#4A1740',
          500: '#6B2A5C',
          ink: '#1E0A20',  // primary text on light
        },
        berry: {   // primary — raspberry magenta
          50:  '#FFE8F0',
          100: '#FFC9DD',
          300: '#FF6FA3',
          400: '#FF3D7F',
          500: '#EC1C64',  // primary
          600: '#C8104F',
          700: '#9E0B3E',
        },
        tangerine: { // secondary
          300: '#FFB672',
          400: '#FF9438',
          500: '#FF7A18',
          600: '#E85F00',
        },
        lime: {     // tertiary pop
          300: '#C9F25C',
          400: '#AEE82F',
          500: '#97D700',
          600: '#7CB100',
        },
        sunny: {    // citrus yellow accent
          400: '#FFD23F',
          500: '#FFC107',
        },
        grape: {    // cool berry-purple accent (rainbow)
          400: '#A86BFF',
          500: '#8A3FFC',
        },
        ash: {      // muted text on light
          400: '#9A8E93',
          500: '#766A70',
          600: '#574A52',
        },
      },
      fontFamily: {
        display: ['Syne', 'system-ui', 'sans-serif'],
        sans:    ['Outfit', 'system-ui', 'sans-serif'],
        body:    ['Outfit', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        '7xl': ['4.5rem',  { lineHeight: '1.0' }],
        '8xl': ['6rem',    { lineHeight: '0.95' }],
        '9xl': ['8rem',    { lineHeight: '0.9' }],
        '10xl':['10rem',   { lineHeight: '0.86' }],
      },
      letterSpacing: { tightest: '-0.04em' },
      borderRadius: {
        blob: '42% 58% 63% 37% / 41% 44% 56% 59%', // organic juice-drop blob
        '4xl': '2rem',
        '5xl': '2.75rem',
      },
      animation: {
        'marquee':    'marquee 28s linear infinite',
        'marquee-rev':'marqueeRev 32s linear infinite',
        'float':      'float 7s ease-in-out infinite',
        'float-slow': 'float 11s ease-in-out infinite',
        'spin-slow':  'spin 26s linear infinite',
        'bob':        'bob 4s ease-in-out infinite',
        'pop':        'pop 0.5s cubic-bezier(0.34,1.56,0.64,1)',
        'wiggle':     'wiggle 6s ease-in-out infinite',
        'rise':       'rise 9s ease-in-out infinite',
      },
      keyframes: {
        marquee:    { '0%': { transform: 'translateX(0)' }, '100%': { transform: 'translateX(-50%)' } },
        marqueeRev: { '0%': { transform: 'translateX(-50%)' }, '100%': { transform: 'translateX(0)' } },
        float: {
          '0%,100%': { transform: 'translateY(0) rotate(0deg)' },
          '50%':     { transform: 'translateY(-18px) rotate(4deg)' },
        },
        bob: {
          '0%,100%': { transform: 'translateY(0)' },
          '50%':     { transform: 'translateY(-10px)' },
        },
        pop: {
          '0%':   { transform: 'scale(0.85)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        wiggle: {
          '0%,100%': { transform: 'rotate(-3deg)' },
          '50%':     { transform: 'rotate(3deg)' },
        },
        rise: {
          '0%':   { transform: 'translateY(20px)', opacity: '0' },
          '15%,85%': { opacity: '0.9' },
          '100%': { transform: 'translateY(-120px)', opacity: '0' },
        },
      },
      boxShadow: {
        juicy:   '0 22px 50px -18px rgba(236,28,100,0.45)',
        tang:    '0 22px 50px -18px rgba(255,122,24,0.40)',
        pop:     '0 14px 36px -12px rgba(30,10,32,0.30)',
        card:    '0 18px 44px -22px rgba(30,10,32,0.28)',
        soft:    '0 6px 22px -8px rgba(30,10,32,0.18)',
      },
      backgroundImage: {
        'rainbow':    'linear-gradient(90deg, #EC1C64, #FF7A18, #FFC107, #97D700, #8A3FFC)',
        'berry-grad': 'linear-gradient(135deg, #FF3D7F 0%, #EC1C64 55%, #C8104F 100%)',
        'tang-grad':  'linear-gradient(135deg, #FFB672 0%, #FF7A18 55%, #E85F00 100%)',
        'citrus-grad':'linear-gradient(135deg, #FFD23F 0%, #FF9438 100%)',
      },
      screens: { xs: '480px' },
    },
  },
  plugins: [],
}
