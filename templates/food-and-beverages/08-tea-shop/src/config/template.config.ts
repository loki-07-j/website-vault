/**
 * AMARA — Tea House
 * Single-file brand customisation. Edit business details, contact,
 * navigation, hero copy and image paths here.
 */

export const site = {
  brand: 'Amara',
  brandFull: 'Amara Tea House',
  tagline: 'The Art of the Leaf',
  established: '2014',
  description:
    'A modern tea house where Indian chai heritage meets the slow ritual of ' +
    'single-origin loose-leaf. Hand-blended, brewed by the cup, served in calm.',
  // image used for hero poster / OG
  heroPoster: '/assets/images/04.jpg',
  ogImage: '/assets/images/01.jpg',
}

export const contact = {
  phone: '+91 98840 22014',
  phoneHref: 'tel:+919884022014',
  email: 'hello@amaratea.house',
  emailHref: 'mailto:hello@amaratea.house',
  whatsapp: '+91 98840 22014',
  address: {
    line1: '14 Cardamom Lane, Boat Club Road',
    line2: 'Alwarpet, Chennai 600018',
    mapQuery: 'Alwarpet+Chennai',
  },
  hours: [
    { day: 'Mon – Thu', time: '8:00 AM – 10:00 PM' },
    { day: 'Fri – Sat', time: '8:00 AM – 11:30 PM' },
    { day: 'Sunday',    time: '9:00 AM – 10:00 PM' },
  ],
}

export const social = [
  { label: 'Instagram', handle: '@amara.tea', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'Facebook',  handle: 'Amara Tea House', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'YouTube',   handle: 'Amara Tea House', href: 'https://youtube.com', icon: 'youtube' },
  { label: 'Pinterest', handle: '@amaratea', href: 'https://pinterest.com', icon: 'pinterest' },
] as const

/** Primary navigation (drives the overlay menu + footer). */
export const nav = [
  { label: 'Home',        path: '/' },
  { label: 'Our Story',   path: '/about' },
  { label: 'Tea Menu',    path: '/menu' },
  { label: 'Tastings',    path: '/events' },
  { label: 'Gallery',     path: '/gallery' },
  { label: 'Tea Masters', path: '/team' },
  { label: 'Journal',     path: '/blog' },
  { label: 'Careers',     path: '/careers' },
  { label: 'FAQ',         path: '/faq' },
  { label: 'Visit Us',    path: '/contact' },
] as const

export const hero = {
  kicker: 'Chennai · Est. 2014',
  headline: ['Steeped', 'in', 'stillness'],
  sub:
    'Forty-one single-origin teas and slow-poured masala chai, brewed leaf by ' +
    'leaf in a room built for unhurried afternoons.',
  ctaPrimary: { label: 'Explore the Menu', path: '/menu' },
  ctaSecondary: { label: 'Reserve a Table', path: '/reservations' },
}

export const stats = [
  { value: '41', label: 'Single-origin teas' },
  { value: '12', label: 'House chai blends' },
  { value: '6', suffix: 'estates', label: 'Direct-trade gardens' },
  { value: '10', suffix: 'yrs', label: 'Steeping since 2014' },
]

/** Mapping notes for assets — see public/assets/IMAGES-GUIDE.txt */
export const images = {
  hero: '/assets/images/04.jpg',
  founder: '/assets/images/03.jpg',
  interiorWide: '/assets/images/30.jpg',
  counter: '/assets/images/31.jpg',
  ritualVideo: '/assets/videos/01.mp4',
}
