// ─── Business & site-level configuration ────────────────────────────────────
// All text that a buyer would customise is centralised here.

export const templateConfig = {
  // Business identity
  businessName: "Spice Empire",
  tagline: "Where Every Meal Tells a Story",
  description:
    "Authentic non-vegetarian cuisine crafted with premium ingredients, bold spices, and generations of culinary heritage.",

  // Contact details
  phone: "+91 98765 43210",
  email: "info@spiceempire.com",
  address: {
    street: "12, Anna Salai",
    city: "Chennai",
    state: "Tamil Nadu",
    pincode: "600002",
    country: "India",
  },
  mapEmbedUrl: "", // Paste Google Maps embed src here

  // Social media
  social: {
    instagram: "https://instagram.com/spiceempire",
    facebook:  "https://facebook.com/spiceempire",
    twitter:   "https://twitter.com/spiceempire",
    youtube:   "",
    zomato:    "",
    swiggy:    "",
  },

  // Opening hours
  openingHours: [
    { day: "Monday – Friday", hours: "11:00 AM – 11:00 PM" },
    { day: "Saturday",        hours: "10:00 AM – 11:30 PM" },
    { day: "Sunday",          hours: "10:00 AM – 11:00 PM" },
  ],

  // SEO
  seo: {
    siteName:    "Spice Empire",
    siteUrl:     "https://www.spiceempire.com",
    defaultTitle:       "Spice Empire — Authentic Non-Vegetarian Restaurant in Chennai",
    defaultDescription: "Premium non-vegetarian dining experience in Chennai. Biryani, kebabs, seafood, and more. Reserve your table today.",
    ogImage: "/assets/images/hero/hero-bg.jpg",
    twitterHandle: "@spiceempire",
  },

  // Reservation form endpoint (replace with real backend / Formspree / EmailJS)
  reservationEndpoint: "/api/reservation",
  contactEndpoint:     "/api/contact",
};
