/**
 * VIVA — theme tokens.
 *
 * Mirrors `tailwind.config.js` so colours can also be used inline
 * (e.g. in the R3F 3D juice blob, SVG fills, canvas gradients).
 *
 * To re-skin: change values here AND the matching scales in
 * tailwind.config.js. Alternate presets are at the bottom.
 */

export const colors = {
  canvas:    '#FFFDFA',  // page background
  cream:     '#FFF7EE',  // cards / raised
  plum:      '#22091F',  // dark sections / footer
  ink:       '#1E0A20',  // primary text
  berry:     '#EC1C64',  // primary
  berryLight:'#FF3D7F',
  tangerine: '#FF7A18',  // secondary
  lime:      '#97D700',  // tertiary
  sunny:     '#FFC107',
  grape:     '#8A3FFC',
  muted:     '#766A70',  // secondary text
} as const

export const fonts = {
  display: 'Syne, system-ui, sans-serif',
  body:    'Outfit, system-ui, sans-serif',
} as const

/** Shared springy easing used across Framer Motion transitions. */
export const motionEase = [0.22, 1, 0.36, 1] as const

/* ----------------------------------------------------------------
   ALTERNATE PRESETS — paste into `colors` above to switch looks
   ---------------------------------------------------------------- */
export const presets = {
  rainbow: { berry: '#EC1C64', tangerine: '#FF7A18', lime: '#97D700', plum: '#22091F' },
  // cooler "green press" variant
  greenPress: { berry: '#16A34A', tangerine: '#84CC16', lime: '#BEF264', plum: '#0B2417' },
  // tropical "sunset" variant
  sunset: { berry: '#FF2D55', tangerine: '#FF8A00', lime: '#FFC400', plum: '#2B0A24' },
} as const
