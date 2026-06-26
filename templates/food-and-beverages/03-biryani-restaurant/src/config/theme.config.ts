/**
 * ZAFRAAN — theme tokens (mirror tailwind.config.js for inline styles).
 * Warm, dark, spice-forward: espresso base + saffron + chili-red.
 */

export const colors = {
  char:    '#150B07',  // page background
  surface: '#1F120C',  // cards
  raised:  '#2C1A11',
  saffron: '#E9A23B',  // primary
  saffronLight: '#F7C766',
  amber:   '#C9852A',
  chili:   '#C0392B',  // accent
  cream:   '#F6EAD7',  // headings / light text
  body:    '#E7D4B8',  // body text
  muted:   '#B79B82',  // secondary text
} as const

export const fonts = {
  display: '"Yeseva One", Georgia, serif',
  body: 'Mulish, system-ui, sans-serif',
} as const

export const motionEase = [0.16, 1, 0.3, 1] as const
