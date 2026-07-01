/**
 * VIVA — Cold-Pressed Juice & Smoothie Bar
 * Single-file brand customisation. Edit business details, contact,
 * navigation, hero copy and image paths here.
 */

export const site = {
  brand: 'Vivid',
  brandFull: 'Vivid Juicery',
  tagline: 'Drink the Rainbow',
  established: '2018',
  description:
    'A cold-pressed juicery and smoothie bar. Real fruit, real vegetables, ' +
    'nothing from concentrate — pressed fresh every morning and bottled by hand.',
  heroPoster: '/assets/images/01.jpg',
  ogImage: '/assets/images/01.jpg',
}

export const contact = {
  phone: '+91 91234 50180',
  phoneHref: 'tel:+919123450180',
  email: 'hello@vividjuicery.in',
  emailHref: 'mailto:hello@vividjuicery.in',
  whatsapp: '+91 91234 50180',
  address: {
    line1: '7 Citrus Walk, Indiranagar 100ft Road',
    line2: 'Bengaluru 560038',
    mapQuery: 'Indiranagar+Bengaluru',
  },
  hours: [
    { day: 'Mon – Fri', time: '7:00 AM – 9:00 PM' },
    { day: 'Sat – Sun', time: '8:00 AM – 10:00 PM' },
  ],
}

export const social = [
  { label: 'Instagram', handle: '@vivid.juicery', href: 'https://instagram.com', icon: 'instagram' },
  { label: 'Facebook',  handle: 'Vivid Juicery', href: 'https://facebook.com', icon: 'facebook' },
  { label: 'YouTube',   handle: 'Vivid Juicery', href: 'https://youtube.com', icon: 'youtube' },
  { label: 'TikTok',    handle: '@vividjuice', href: 'https://tiktok.com', icon: 'tiktok' },
] as const

/** Primary navigation (drives the desktop bar, overlay + mobile tab bar). */
export const nav = [
  { label: 'Home',     path: '/' },
  { label: 'Our Story',path: '/about' },
  { label: 'Menu',     path: '/menu' },
  { label: 'Cleanses', path: '/events' },
  { label: 'Gallery',  path: '/gallery' },
  { label: 'Crew',     path: '/team' },
  { label: 'Journal',  path: '/blog' },
  { label: 'Careers',  path: '/careers' },
  { label: 'FAQ',      path: '/faq' },
  { label: 'Visit',    path: '/contact' },
] as const

export const hero = {
  kicker: 'Cold-pressed in Bengaluru · since 2018',
  headlineTop: 'Drink the',
  headlinePop: 'Rainbow',
  sub:
    'Twenty-two cold-pressed juices, smoothies and bowls — pressed from whole ' +
    'fruit and vegetables every morning, never from concentrate.',
  ctaPrimary: { label: 'Order Now', path: '/reservations' },
  ctaSecondary: { label: 'See the Menu', path: '/menu' },
}

export const stats = [
  { value: '22', label: 'Juices & smoothies' },
  { value: '100', suffix: '%', label: 'Whole fruit, no concentrate' },
  { value: '0', label: 'Added refined sugar' },
  { value: '6', suffix: 'am', label: 'Pressed fresh daily' },
]

/** Asset mapping — see public/assets/IMAGES-GUIDE.txt */
export const images = {
  hero: '/assets/images/14.jpg',      // landscape — used for inner-page heroes
  heroSplash: '/assets/images/01.jpg', // the tall splash (portrait) — for the menu image card
  introVideo: '/assets/videos/01.mp4',
  interiorWide: '/assets/images/03.jpg',
  counter: '/assets/images/19.jpg',
  process: '/assets/images/09.jpg',
  founder: '/assets/images/04.jpg',
}
