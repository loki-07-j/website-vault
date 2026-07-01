import type { Job } from '../types'

export const jobs: Job[] = [
  {
    id: 'tea-host',
    title: 'Tea Host / Server',
    department: 'Floor',
    type: 'Full-time',
    location: 'Alwarpet, Chennai',
    blurb:
      'Be the calm, knowledgeable face of Amara — guiding guests through the menu, ' +
      'pouring with care, and keeping the room serene.',
  },
  {
    id: 'brew-bar-barista',
    title: 'Brew Bar Barista',
    department: 'Brew Bar',
    type: 'Full-time',
    location: 'Alwarpet, Chennai',
    blurb:
      'Master our pour-over, cold-brew and matcha stations. Precision with water, ' +
      'temperature and timing is everything here.',
  },
  {
    id: 'apprentice-blender',
    title: 'Apprentice Tea Blender',
    department: 'Blending',
    type: 'Full-time',
    location: 'Alwarpet, Chennai',
    blurb:
      'Train under our Head Blender to compose house chai and seasonal tisanes. A ' +
      'sharp palate and patient hands required.',
  },
  {
    id: 'events-coordinator',
    title: 'Tastings & Events Coordinator',
    department: 'Events',
    type: 'Full-time',
    location: 'Alwarpet, Chennai',
    blurb:
      'Plan and host our tastings, workshops and private bookings — from the first ' +
      'enquiry to the final, satisfied cup.',
  },
  {
    id: 'weekend-host',
    title: 'Weekend Tasting Host',
    department: 'Floor',
    type: 'Part-time',
    location: 'Alwarpet, Chennai',
    blurb:
      'Lead our weekend gongfu flights and origin tastings. Ideal for students of ' +
      'tea who love an audience.',
  },
]

export const perks: { title: string; text: string }[] = [
  { title: 'Tea education', text: 'Paid training, sommelier courses and garden field trips.' },
  { title: 'Profit share', text: 'A genuine stake in the room you help build.' },
  { title: 'Leaf allowance', text: 'A monthly tin of any tea on the menu, on us.' },
  { title: 'Four-day weeks', text: 'Sustainable rosters built around rest.' },
]
