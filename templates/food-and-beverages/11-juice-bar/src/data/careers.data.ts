import type { Job } from '../types'

export const jobs: Job[] = [
  {
    id: 'juice-barista',
    title: 'Juice Barista',
    department: 'Bar',
    type: 'Full-time',
    location: 'Indiranagar, Bengaluru',
    blurb: 'Be the friendly face of Vivid — press, blend and build bowls fast, and make every regular feel like one.',
  },
  {
    id: 'press-room',
    title: 'Press Room Associate',
    department: 'Production',
    type: 'Full-time',
    location: 'Bengaluru',
    blurb: 'Run the early shift in our press room — selecting, washing, pressing and bottling the day’s juice with care.',
  },
  {
    id: 'delivery-rider',
    title: 'Cleanse Delivery Rider',
    department: 'Logistics',
    type: 'Part-time',
    location: 'Bengaluru',
    blurb: 'Get cold-pressed cleanses to doors fresh and on time. Your own two-wheeler, our insulated boxes.',
  },
  {
    id: 'nutrition-coach',
    title: 'Nutrition Coach',
    department: 'Wellness',
    type: 'Full-time',
    location: 'Indiranagar, Bengaluru',
    blurb: 'Guide customers through cleanses and plans with honest, qualified advice. Certification required.',
  },
  {
    id: 'social-creator',
    title: 'Social & Content Creator',
    department: 'Marketing',
    type: 'Full-time',
    location: 'Bengaluru / Hybrid',
    blurb: 'Make Vivid look as good as it tastes — shoot, edit and grow our channels with colour and energy.',
  },
]

export const perks: { title: string; text: string }[] = [
  { title: 'Free juice, daily', text: 'A press or smoothie on every shift, on the house.' },
  { title: 'Real growth', text: 'Barista → bar lead → manager paths, and we promote from within.' },
  { title: 'Health cover', text: 'Medical insurance for full-time crew from day one.' },
  { title: 'Good hours', text: 'No late nights — we close early and rest properly.' },
]
