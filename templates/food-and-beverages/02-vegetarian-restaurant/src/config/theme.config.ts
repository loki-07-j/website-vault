/**
 * VERDANT — theme tokens.
 * These mirror the palette in tailwind.config.js so brand colours live in one
 * mental model. To re-skin: update both this file (for inline styles) and the
 * matching keys in tailwind.config.js.
 */

export const colors = {
  cream:  '#FAF7F0',   // page background
  surface:'#FDFCF8',   // cards
  forest: '#1E3A2B',   // primary deep green
  forestDeep: '#16331F',
  leaf:   '#4F7942',   // secondary green
  sage:   '#9CAF88',   // soft accent
  clay:   '#C66B3D',   // warm terracotta accent
  gold:   '#B08D57',   // subtle warm metal
  ink:    '#28301F',   // body text
  muted:  '#6E7567',   // secondary text
} as const

export const fonts = {
  display: '"Fraunces", Georgia, serif',
  body: '"DM Sans", system-ui, sans-serif',
} as const

/* Shared Framer Motion easings/durations for a consistent feel */
export const motionEase = [0.16, 1, 0.3, 1] as const
export const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.7, ease: motionEase },
}
