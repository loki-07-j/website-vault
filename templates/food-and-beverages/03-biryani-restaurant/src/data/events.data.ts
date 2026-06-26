import type { EventPackage } from '@/types'

export const events: EventPackage[] = [
  {
    id: 'e1', name: 'The Royal Room',
    capacity: 'Up to 24 guests',
    description: 'An intimate, heritage-styled private room for celebrations — a tableside dum reveal included.',
    features: ['Private dining room', 'Tableside seal-breaking', 'Custom biryani spread', 'Dedicated steward'],
    image: '/assets/images/23.jpg',
  },
  {
    id: 'e2', name: 'Dawat Feast',
    capacity: 'Up to 70 guests',
    description: 'A grand shared dawat — multiple biryanis, kebab counters and Hyderabadi sweets, served family-style.',
    features: ['Live kebab counter', 'Three biryani handis', 'Sweets & Irani chai bar', 'Festive styling'],
    image: '/assets/images/27.jpg',
  },
  {
    id: 'e3', name: 'Corporate Daawat',
    capacity: 'Up to 45 guests',
    description: 'Business lunches and team dinners with reserved space, quick service and set menus.',
    features: ['Reserved section', 'Set business menu', 'Fast service', 'Invoicing & GST'],
    image: '/assets/images/18.jpg',
  },
  {
    id: 'e4', name: 'Outdoor Catering',
    capacity: '100 – 1000 guests',
    description: 'We bring the handis to you — weddings, mehfils and large gatherings catered end to end.',
    features: ['On-site dum cooking', 'Full crew & service', 'Live counters', 'Custom menu design'],
    image: '/assets/images/01.jpg',
  },
]
