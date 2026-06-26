import type { MenuItem } from '@/types'

export const menuCategories = [
  'Signature Biryanis',
  'Kebabs & Starters',
  'Breads & Salans',
  'Sweets & Sips',
] as const

export const menu: MenuItem[] = [
  // ── Signature Biryanis ──
  {
    id: 'b1', name: 'Zafraan Royal Mutton Dum',
    description: 'Our crown — aged basmati, tender mutton, hand-pounded spice, sealed and slow-cooked on dum with a fistful of saffron.',
    price: '₹620', category: 'Signature Biryanis', image: '/assets/images/01.jpg',
    tags: ['Signature', 'Serves 1–2'], signature: true,
  },
  {
    id: 'b2', name: 'Hyderabadi Chicken Dum',
    description: 'The classic kacchi-style chicken biryani, marinated overnight and cooked under sealed dough.',
    price: '₹480', category: 'Signature Biryanis', image: '/assets/images/10.jpg',
    tags: ['Bestseller'], signature: true,
  },
  {
    id: 'b3', name: 'Gosht Lucknowi (Awadhi)',
    description: 'A gentler, fragrant Awadhi pulao-style biryani with rose, kewra and slow-braised gosht.',
    price: '₹590', category: 'Signature Biryanis', image: '/assets/images/27.jpg',
  },
  {
    id: 'b4', name: 'Murgh Tikka Biryani',
    description: 'Char-grilled chicken tikka folded through saffron rice with burnt-garlic birista.',
    price: '₹510', category: 'Signature Biryanis', image: '/assets/images/02.jpg',
  },
  {
    id: 'b5', name: 'Subz Bahar Veg Biryani',
    description: 'Garden vegetables, paneer and toasted cashew layered with the same royal masala.',
    price: '₹420', category: 'Signature Biryanis', image: '/assets/images/03.jpg',
    tags: ['Vegetarian'],
  },
  {
    id: 'b6', name: 'Keema & Egg Biryani',
    description: 'Spiced minced mutton keema and farm eggs, a rich Hyderabadi street favourite.',
    price: '₹450', category: 'Signature Biryanis', image: '/assets/images/04.jpg',
  },

  // ── Kebabs & Starters ──
  {
    id: 'k1', name: 'Galouti Kebab',
    description: 'Melt-in-the-mouth minced kebab on mini sheermal, a Lucknowi heirloom.',
    price: '₹390', category: 'Kebabs & Starters', image: '/assets/images/06.jpg',
    tags: ['Signature'], signature: true,
  },
  {
    id: 'k2', name: 'Murgh Malai Tikka',
    description: 'Creamy cardamom-marinated chicken, char-grilled in the tandoor.',
    price: '₹360', category: 'Kebabs & Starters', image: '/assets/images/07.jpg',
  },
  {
    id: 'k3', name: 'Tangdi Kebab',
    description: 'Smoky chicken drumsticks in a fiery red-spice marinade.',
    price: '₹340', category: 'Kebabs & Starters', image: '/assets/images/08.jpg',
  },
  {
    id: 'k4', name: 'Paneer Tikka Shahi',
    description: 'Cottage cheese, bell pepper and onion, kissed by coal.',
    price: '₹320', category: 'Kebabs & Starters', image: '/assets/images/09.jpg',
    tags: ['Vegetarian'],
  },

  // ── Breads & Salans ──
  {
    id: 's1', name: 'Sheermal',
    description: 'Saffron-glazed mildly sweet flatbread, baked to order.',
    price: '₹90', category: 'Breads & Salans', image: '/assets/images/11.jpg',
    tags: ['Vegetarian'],
  },
  {
    id: 's2', name: 'Mirchi ka Salan',
    description: 'Peanut-sesame chilli gravy — the rightful companion to any dum biryani.',
    price: '₹160', category: 'Breads & Salans', image: '/assets/images/12.jpg',
    tags: ['Vegetarian'],
  },
  {
    id: 's3', name: 'Burhani Raita',
    description: 'Garlic-mint yoghurt, cooling and essential.',
    price: '₹120', category: 'Breads & Salans', image: '/assets/images/13.jpg',
    tags: ['Vegetarian'],
  },

  // ── Sweets & Sips ──
  {
    id: 'd1', name: 'Double ka Meetha',
    description: 'Saffron-soaked bread pudding with rabri and toasted nuts.',
    price: '₹220', category: 'Sweets & Sips', image: '/assets/images/14.jpg',
    tags: ['Signature'], signature: true,
  },
  {
    id: 'd2', name: 'Qubani ka Meetha',
    description: 'Slow-stewed Hyderabadi apricots with fresh cream.',
    price: '₹240', category: 'Sweets & Sips', image: '/assets/images/16.jpg',
  },
  {
    id: 'd3', name: 'Rooh Afza Falooda',
    description: 'Rose, vermicelli, basil seed and a scoop of kulfi.',
    price: '₹210', category: 'Sweets & Sips', image: '/assets/images/17.jpg',
    tags: ['Vegetarian'],
  },
  {
    id: 'd4', name: 'Irani Chai',
    description: 'The Hyderabad ritual — strong, milky, slightly sweet.',
    price: '₹80', category: 'Sweets & Sips', image: '/assets/images/19.jpg',
  },
]

export const featuredMenu = menu.filter(m => m.signature)
