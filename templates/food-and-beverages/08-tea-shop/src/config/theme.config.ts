/**
 * AMARA — theme tokens.
 *
 * These mirror `tailwind.config.js` so colours can also be used inline
 * (e.g. in the R3F 3D scene, SVG fills, or canvas gradients).
 *
 * To re-skin the whole site, change the values here AND the matching
 * scales in `tailwind.config.js`. A few alternate presets are provided
 * at the bottom — copy one into `colors`/`fonts` to switch themes.
 */

export const colors = {
  ink:       '#0A1714',  // page background
  inkSoft:   '#0F211C',  // surface / cards
  inkRaised: '#163029',  // raised panels
  border:    '#1E3F36',
  jade:      '#3FB286',  // primary
  jadeLight: '#5FC79B',
  jadeDeep:  '#2E9070',
  honey:     '#DDA049',  // warm accent
  honeyLight:'#F4D599',
  copper:    '#B87333',
  clay:      '#C2714F',  // secondary accent
  porcelain: '#F6F1E8',  // headings / light text
  body:      '#EAE2D3',  // body text
  muted:     '#9FB6A8',  // secondary text
} as const

export const fonts = {
  display: 'Marcellus, "Cormorant Garamond", serif',
  body:    'Jost, system-ui, sans-serif',
} as const

/** Shared cinematic easing — used across Framer Motion transitions. */
export const motionEase = [0.16, 1, 0.3, 1] as const

/* ----------------------------------------------------------------
   ALTERNATE PRESETS (optional) — paste into `colors` above to switch
   ---------------------------------------------------------------- */
export const presets = {
  // The shipped look
  steepedPine: {
    ink: '#0A1714', jade: '#3FB286', honey: '#DDA049', porcelain: '#F6F1E8',
  },
  // Warmer, lighter "tea atelier" daylight variant
  parchmentJade: {
    ink: '#F4EEE2', jade: '#2E9070', honey: '#C5842F', porcelain: '#1B2B25',
  },
  // Cool, modern "matcha & slate"
  matchaSlate: {
    ink: '#12161A', jade: '#7FB069', honey: '#E0B15A', porcelain: '#F1F3EF',
  },
} as const
