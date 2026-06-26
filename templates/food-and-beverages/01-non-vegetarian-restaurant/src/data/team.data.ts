import type { TeamMember } from '@/types'

export const teamMembers: TeamMember[] = [
  {
    id: 'tm-01',
    name: 'Chef Arjun Mehta',
    role: 'Executive Head Chef & Co-Founder',
    specialty: 'Heritage Indian & Modern Grills',
    experience: '22 Years',
    bio: 'Trained at Le Cordon Bleu Paris and the Culinary Institute of America, Chef Arjun returned to India to champion premium non-vegetarian cuisine. He has cooked for Heads of State and curated menus for five Michelin-starred restaurants across London, Dubai and Singapore before founding Aurum Grill.',
    image: '/assets/images/10.jpg',
    social: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'tm-02',
    name: 'Chef Priya Sundaram',
    role: 'Chef de Cuisine — Chettinad Specialist',
    specialty: 'Chettinad & South Indian Cuisine',
    experience: '16 Years',
    bio: 'Born in Karaikudi, the heart of Chettinad culinary tradition, Chef Priya spent a decade learning authentic recipes from the region\'s oldest families. She brings authenticity, precision and passion to every Chettinad creation at Aurum Grill.',
    image: '/assets/images/09.jpg',
    social: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'tm-03',
    name: 'Chef Rohan D\'Souza',
    role: 'Grill Master & Meat Specialist',
    specialty: 'Tandoor, Open Fire & Artisan Grills',
    experience: '18 Years',
    bio: 'Chef Rohan mastered the art of fire-cooked meats across Mumbai\'s Irani cafés, Bangalore\'s brewery kitchens and London\'s Hawksmoor. His tandoor work is legendary — a full chicken that falls off the bone with buttery smokiness.',
    image: '/assets/images/11.jpg',
    social: {
      instagram: 'https://instagram.com',
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'tm-04',
    name: 'Kavitha Nair',
    role: 'General Manager',
    specialty: 'Hospitality Operations',
    experience: '14 Years',
    bio: 'Kavitha brings warmth and precision to every guest interaction at Aurum Grill. With a background in luxury hotel management from the Oberoi Group, she ensures every visit is a seamless, memorable experience.',
    image: '/assets/images/25.jpg',
    social: {
      linkedin: 'https://linkedin.com',
    },
  },
  {
    id: 'tm-05',
    name: 'Chef Layla Hassan',
    role: 'Pastry & Dessert Chef',
    specialty: 'Indian Fusion Desserts',
    experience: '10 Years',
    bio: 'Layla blends French pastry technique with Indian flavour philosophy — turning gulab jamun into cheesecake and kulfi into a fine-dining showpiece. Her dessert menu is the perfect finale to every Aurum Grill experience.',
    image: '/assets/images/26.jpg',
    social: {
      instagram: 'https://instagram.com',
    },
  },
  {
    id: 'tm-06',
    name: 'Vikram Shetty',
    role: 'Sommelier & Beverage Director',
    specialty: 'Mocktails, Craft Beverages & Pairings',
    experience: '12 Years',
    bio: 'Vikram curates Aurum Grill\'s beverages to complement every dish on the menu. His signature mocktail menu uses fresh-pressed juices, house-made syrups and unexpected aromatics — proving world-class drinking doesn\'t need alcohol.',
    image: '/assets/images/25.jpg',
    social: {
      linkedin: 'https://linkedin.com',
    },
  },
]

export const headChef = teamMembers[0]
