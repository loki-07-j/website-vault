import type { TeaEvent } from '../types'

export const events: TeaEvent[] = [
  {
    id: 'gongfu-flight',
    title: 'Gongfu Oolong Flight',
    type: 'Tasting',
    blurb:
      'A guided six-steep journey through a single rock oolong, brewed tableside in ' +
      'the gongfu style. Watch one leaf evolve from cup to cup.',
    duration: '75 min',
    price: '₹900 / guest',
    capacity: '2–8 guests',
    image: '/assets/images/16.jpg',
    schedule: 'Sat & Sun · 11 AM and 4 PM',
  },
  {
    id: 'chai-masterclass',
    title: 'The Art of Masala Chai',
    type: 'Workshop',
    blurb:
      'Roll up your sleeves with Head Blender Rhea and build your own spice mix, then ' +
      'master the stovetop simmer. Leave with a tin of your blend.',
    duration: '90 min',
    price: '₹1,200 / guest',
    capacity: 'Up to 10',
    image: '/assets/images/08.jpg',
    schedule: 'Fridays · 6 PM',
  },
  {
    id: 'origins-tasting',
    title: 'Origins: A Tea Garden Tasting',
    type: 'Tasting',
    blurb:
      'Travel through Darjeeling, Assam, Uji and Fujian in five cups. A sommelier-led ' +
      'flight that maps terroir to taste.',
    duration: '60 min',
    price: '₹750 / guest',
    capacity: '2–12 guests',
    image: '/assets/images/17.jpg',
    schedule: 'Daily · 3 PM',
  },
  {
    id: 'private-room',
    title: 'The Private Tasting Room',
    type: 'Private',
    blurb:
      'Reserve our wood-and-marble back room for birthdays, brand events or quiet ' +
      'celebrations. We design a bespoke flight around your guests.',
    duration: 'Half / full day',
    price: 'From ₹15,000',
    capacity: '8–24 guests',
    image: '/assets/images/28.jpg',
    schedule: 'By appointment',
  },
  {
    id: 'corporate-tea',
    title: 'Corporate Tea Service',
    type: 'Private',
    blurb:
      'On-site brew bars and curated tea hampers for offices, launches and client ' +
      'gifting. Calm, considered, and unmistakably Amara.',
    duration: 'Bespoke',
    price: 'On request',
    capacity: 'Any size',
    image: '/assets/images/06.jpg',
    schedule: 'Citywide',
  },
  {
    id: 'seasonal-harvest',
    title: 'First Flush Harvest Evening',
    type: 'Seasonal',
    blurb:
      'A spring-only celebration of the year’s first Darjeeling pluck, paired with ' +
      'small bites and live tableside brewing.',
    duration: '2 hrs',
    price: '₹1,800 / guest',
    capacity: 'Up to 20',
    image: '/assets/images/18.jpg',
    schedule: 'March – April',
  },
]
