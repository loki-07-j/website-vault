// ─── Visual theme configuration ──────────────────────────────────────────────
// Adjust colours, fonts, and spacing to match the brand assets.

export const themeConfig = {
  // Primary brand palette (to be updated after reviewing uploaded assets)
  colors: {
    primary:   "#B5451B", // Deep brick-red — rich, appetite-stimulating
    secondary: "#F4A223", // Warm amber-gold — premium accent
    dark:      "#1A1209", // Near-black warm brown — backgrounds
    light:     "#FFF8F0", // Warm off-white — light backgrounds
    surface:   "#FFFFFF",
    muted:     "#6B6058", // Muted warm grey for body text
  },

  // Typography
  fonts: {
    heading: "'Playfair Display', serif",   // Premium editorial heading
    body:    "'Inter', sans-serif",          // Clean, readable body
    accent:  "'Cormorant Garamond', serif",  // Elegant accent/pull-quotes
  },

  // Google Fonts import string (added to index.html)
  googleFonts:
    "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;500;600;700&family=Inter:wght@300;400;500;600&family=Cormorant+Garamond:ital,wght@0,400;0,600;1,400&display=swap",

  // Border radius scale
  radius: {
    sm:  "0.375rem",
    md:  "0.75rem",
    lg:  "1.25rem",
    xl:  "2rem",
    full:"9999px",
  },

  // Animation preferences
  animation: {
    durationFast:   0.3,
    durationNormal: 0.6,
    durationSlow:   1.0,
    easing: [0.25, 0.1, 0.25, 1] as [number, number, number, number],
  },
};
