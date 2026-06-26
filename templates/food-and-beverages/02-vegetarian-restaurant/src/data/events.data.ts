import type { EventPackage } from '@/types'

export const events: EventPackage[] = [
  {
    id: 'e1', name: 'Private Dining Room',
    capacity: 'Up to 24 guests',
    description: 'An intimate, plant-filled room for milestone dinners and quiet celebrations, with a bespoke seasonal menu.',
    features: ['Dedicated host', 'Custom tasting menu', 'Curated drink pairings', 'Floral styling'],
    image: '/assets/images/20.jpg',
  },
  {
    id: 'e2', name: 'The Harvest Table',
    capacity: 'Up to 60 guests',
    description: 'A shared, family-style feast down a long table — perfect for birthdays, reunions and joyful occasions.',
    features: ['Family-style menu', 'Live chef station', 'Welcome cold-press bar', 'Cake & dessert spread'],
    image: '/assets/images/18.jpg',
  },
  {
    id: 'e3', name: 'Corporate & Offsite',
    capacity: 'Up to 40 guests',
    description: 'Working lunches and team dinners with private space, fast service and AV-ready seating.',
    features: ['Private section', 'Set business menu', 'Projector & Wi-Fi', 'Flexible timing'],
    image: '/assets/images/10.jpg',
  },
  {
    id: 'e4', name: 'Full Restaurant Buyout',
    capacity: 'Up to 120 guests',
    description: 'Take over the whole of Verdant for weddings, launches and once-in-a-lifetime gatherings.',
    features: ['Exclusive use', 'Multi-course menu', 'Full bar & barista', 'Event coordinator'],
    image: '/assets/images/12.jpg',
  },
]
