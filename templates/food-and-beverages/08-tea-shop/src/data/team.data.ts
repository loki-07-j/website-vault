import type { TeaMaster } from '../types'

export const teamMasters: TeaMaster[] = [
  {
    id: 'arvind-menon',
    name: 'Arvind Menon',
    role: 'Founder & Head Tea Sommelier',
    specialty: 'Single-estate sourcing',
    bio:
      'Arvind left a decade in finance to walk the tea gardens of Darjeeling and ' +
      'Assam. He curates every estate Amara pours and leads our direct-trade ' +
      'relationships with six family gardens.',
    image: '/assets/images/03.jpg',
    socials: [
      { label: 'Instagram', href: 'https://instagram.com' },
      { label: 'LinkedIn', href: 'https://linkedin.com' },
    ],
  },
  {
    id: 'mei-tan',
    name: 'Mei Tan',
    role: 'Master of Ceremony · Gongfu',
    specialty: 'Gongfu & oolong',
    bio:
      'Trained in Fujian, Mei guides our gongfu sessions and oolong flights. Her ' +
      'tableside brewing is the quiet heartbeat of the tasting room.',
    image: '/assets/images/09.jpg',
    socials: [{ label: 'Instagram', href: 'https://instagram.com' }],
  },
  {
    id: 'rhea-kapoor',
    name: 'Rhea Kapoor',
    role: 'Head Blender',
    specialty: 'House chai & tisanes',
    bio:
      'Rhea composes every Amara house blend by hand — from the Royal Masala Chai ' +
      'to our seasonal tisanes — balancing spice, leaf and aroma by the gram.',
    image: '/assets/images/08.jpg',
    socials: [{ label: 'Instagram', href: 'https://instagram.com' }],
  },
  {
    id: 'daniel-cruz',
    name: 'Daniel Cruz',
    role: 'Brew Bar Lead',
    specialty: 'Cold brew & service',
    bio:
      'Daniel runs the brew bar and trains our floor team. If your cup is perfect, ' +
      'there is a good chance Daniel calibrated the water that morning.',
    image: '/assets/images/27.jpg',
    socials: [{ label: 'Instagram', href: 'https://instagram.com' }],
  },
]
