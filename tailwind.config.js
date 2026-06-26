/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        vault: {
          black:     '#08080a',
          dark:      '#0f0f12',
          card:      '#17171c',
          border:    '#26262e',
          muted:     '#6b6b78',
          light:     '#a8a8b8',
          white:     '#f0f0ec',
          gold:      '#c9a84c',
          'gold-light': '#e8c872',
          'gold-dim': '#8a6e2e',
          amber:     '#f59e0b',
          indigo:    '#6366f1',
        },
      },
      fontFamily: {
        sans:    ['Inter', 'system-ui', 'sans-serif'],
        display: ['Inter', 'system-ui', 'sans-serif'],
        serif:   ['"Playfair Display"', 'Georgia', 'serif'],
        mono:    ['JetBrains Mono', 'Fira Code', 'monospace'],
      },
      backgroundImage: {
        'vault-gradient': 'linear-gradient(135deg, #08080a 0%, #0f0f18 50%, #08080a 100%)',
        'gold-gradient':  'linear-gradient(135deg, #8a6e2e 0%, #c9a84c 50%, #e8c872 100%)',
        'gold-shine':     'linear-gradient(90deg, #8a6e2e 0%, #e8c872 50%, #8a6e2e 100%)',
        'card-gradient':  'linear-gradient(135deg, #17171c 0%, #1e1e25 100%)',
        'hero-radial':    'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(201,168,76,0.12) 0%, transparent 70%)',
      },
      animation: {
        'fade-in':      'fadeIn 0.6s ease forwards',
        'fade-up':      'fadeUp 0.6s ease forwards',
        'scale-in':     'scaleIn 0.4s ease forwards',
        'glow-pulse':   'glowPulse 2s ease-in-out infinite',
        'shimmer':      'shimmer 2.5s linear infinite',
        'spin-slow':    'spin 8s linear infinite',
        'vault-open':   'vaultOpen 1.2s cubic-bezier(0.16, 1, 0.3, 1) forwards',
        'light-pour':   'lightPour 0.8s ease forwards',
        'float':        'float 4s ease-in-out infinite',
      },
      keyframes: {
        fadeIn: {
          '0%':   { opacity: '0' },
          '100%': { opacity: '1' },
        },
        fadeUp: {
          '0%':   { opacity: '0', transform: 'translateY(24px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        scaleIn: {
          '0%':   { opacity: '0', transform: 'scale(0.92)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        glowPulse: {
          '0%, 100%': { boxShadow: '0 0 20px rgba(201,168,76,0.3)' },
          '50%':      { boxShadow: '0 0 40px rgba(201,168,76,0.6)' },
        },
        shimmer: {
          '0%':   { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        vaultOpen: {
          '0%':   { transform: 'perspective(1000px) rotateY(0deg)' },
          '100%': { transform: 'perspective(1000px) rotateY(-110deg)' },
        },
        lightPour: {
          '0%':   { opacity: '0', transform: 'scaleX(0)' },
          '100%': { opacity: '1', transform: 'scaleX(1)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%':      { transform: 'translateY(-12px)' },
        },
      },
      boxShadow: {
        'gold':      '0 0 30px rgba(201,168,76,0.25)',
        'gold-lg':   '0 0 60px rgba(201,168,76,0.35)',
        'card':      '0 4px 24px rgba(0,0,0,0.4)',
        'card-hover':'0 8px 40px rgba(0,0,0,0.6)',
        'inner-gold':'inset 0 1px 0 rgba(201,168,76,0.2)',
      },
    },
  },
  plugins: [],
}
