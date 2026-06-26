/**
 * ZAFRAAN — single-file brand customisation.
 * Edit everything about the business here; the whole site reads from this file.
 */

export const site = {
  name: 'Zafraan',
  tagline: 'The Art of Dum',
  shortDesc: 'Royal dum biryani, slow-cooked and sealed with handfuls of saffron and centuries of craft.',
  established: 1998,
  cuisine: 'Dum Biryani · Mughlai',
  city: 'Hyderabad',
  priceRange: '₹₹',
} as const

export const contact = {
  phone: '+91 90000 78600',
  whatsapp: '+91 90000 78600',
  email: 'hello@zafraan.in',
  reservationsEmail: 'reserve@zafraan.in',
  address: {
    line1: '14, Banjara Hills, Road No. 12',
    line2: 'Hyderabad',
    city: 'Hyderabad',
    state: 'Telangana',
    pincode: '500034',
    full: '14, Banjara Hills, Road No. 12, Hyderabad, Telangana 500034',
  },
  mapUrl: 'https://maps.google.com/?q=Banjara+Hills+Hyderabad',
} as const

export const hours = [
  { day: 'Monday – Thursday', time: '12:00 PM – 11:00 PM' },
  { day: 'Friday – Saturday', time: '12:00 PM – 12:30 AM' },
  { day: 'Sunday', time: '12:00 PM – 11:30 PM' },
] as const

export const social = {
  instagram: 'https://instagram.com',
  facebook: 'https://facebook.com',
  zomato: 'https://zomato.com',
  swiggy: 'https://swiggy.com',
} as const

export const hero = {
  eyebrow: 'Pure Dum · Saffron-Sealed · Hyderabad',
  titleTop: 'Sealed in',
  titleAccent: 'saffron',
  titleEnd: 'slow-cooked in fire',
  subtitle:
    'Aged basmati, hand-pounded spice and tender layers — sealed under dough and cooked on dum until the lid lifts on something royal.',
  videoPoster: '/assets/images/01.jpg',
  video: '/assets/videos/01.mp4',
} as const

export const stats = [
  { value: '25+', label: 'Years on Dum' },
  { value: '18', label: 'Biryani Varieties' },
  { value: '38', label: 'Hand-Ground Spices' },
  { value: '4.8', label: 'Guest Rating' },
] as const

export const images = {
  ogImage: '/assets/images/01.jpg',
  signatureHandi: '/assets/images/01.jpg',
  aboutMain: '/assets/images/23.jpg',
  aboutInset: '/assets/images/05.jpg',
  spread: '/assets/images/27.jpg',
  diningRoom: '/assets/images/23.jpg',
  service: '/assets/images/18.jpg',
  reservations: '/assets/images/23.jpg',
  eventsHero: '/assets/images/27.jpg',
  contactHero: '/assets/images/18.jpg',
  birista: '/assets/images/20.jpg',
} as const

export const nav = [
  { label: 'Menu', href: '/menu' },
  { label: 'Story', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Events', href: '/events' },
  { label: 'Journal', href: '/blog' },
  { label: 'Contact', href: '/contact' },
] as const
