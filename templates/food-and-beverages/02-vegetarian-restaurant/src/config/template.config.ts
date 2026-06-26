/**
 * VERDANT — single-file brand customisation.
 * Edit everything about the business here; the whole site reads from this file.
 */

export const site = {
  name: 'Verdant',
  tagline: 'Garden to Table',
  shortDesc: 'A plant-forward kitchen serving seasonal, farm-fresh vegetarian cuisine.',
  established: 2014,
  cuisine: 'Pure-Veg · Farm-to-Table',
  city: 'Bengaluru',
  priceRange: '₹₹',
} as const

export const contact = {
  phone: '+91 98450 11223',
  whatsapp: '+91 98450 11223',
  email: 'hello@verdantkitchen.in',
  reservationsEmail: 'reserve@verdantkitchen.in',
  address: {
    line1: '7, Lavelle Road',
    line2: 'Ashok Nagar',
    city: 'Bengaluru',
    state: 'Karnataka',
    pincode: '560001',
    full: '7, Lavelle Road, Ashok Nagar, Bengaluru, Karnataka 560001',
  },
  mapUrl: 'https://maps.google.com/?q=Lavelle+Road+Bengaluru',
} as const

export const hours = [
  { day: 'Monday – Thursday', time: '11:30 AM – 10:30 PM' },
  { day: 'Friday – Saturday', time: '11:00 AM – 11:30 PM' },
  { day: 'Sunday', time: '10:00 AM – 11:00 PM' },
] as const

export const social = {
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  zomato: 'https://zomato.com',
  swiggy: 'https://swiggy.com',
} as const

export const hero = {
  eyebrow: 'Pure-Veg · Seasonal · Bengaluru',
  titleTop: 'Rooted in',
  titleAccent: 'freshness',
  subtitle:
    'Every dish begins in the soil — heirloom produce, foraged herbs and slow-cooked craft, plated with intention. Vegetarian, the way it was meant to taste.',
  videoPoster: '/assets/images/12.jpg',
  video: '/assets/videos/01.mp4',
} as const

export const stats = [
  { value: '11+', label: 'Years Growing' },
  { value: '80+', label: 'Seasonal Dishes' },
  { value: '40+', label: 'Local Farms' },
  { value: '4.9', label: 'Guest Rating' },
] as const

/* Brand image map — change a single path here to re-skin a whole section */
export const images = {
  ogImage: '/assets/images/29.jpg',
  aboutMain: '/assets/images/12.jpg',
  aboutInset: '/assets/images/33.jpg',
  qualityBg: '/assets/images/01.jpg',
  diningRoom: '/assets/images/20.jpg',
  chefPresenting: '/assets/images/29.jpg',
  reservations: '/assets/images/20.jpg',
  eventsHero: '/assets/images/18.jpg',
  contactHero: '/assets/images/06.jpg',
} as const

export const nav = [
  { label: 'About', href: '/about' },
  { label: 'Menu', href: '/menu' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events', href: '/events' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const
