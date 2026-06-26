import type { MenuItem } from '@/types'

export const menuCategories = [
  'Garden Starters',
  'From the Wood Oven',
  'Earth Bowls & Grains',
  'Sweets & Sips',
] as const

export const menu: MenuItem[] = [
  // ── Garden Starters ──
  {
    id: 'm1', name: 'Charred Beetroot Carpaccio',
    description: 'Slow-roasted heirloom beets, whipped cashew cream, candied walnut and micro-greens.',
    price: '₹420', category: 'Garden Starters', image: '/assets/images/13.jpg',
    tags: ['Vegan', 'Gluten-free'], signature: true,
  },
  {
    id: 'm2', name: 'Tandoori Smoked Broccoli',
    description: 'Coal-kissed broccoli, mint-yoghurt, pomegranate pearls and toasted seeds.',
    price: '₹390', category: 'Garden Starters', image: '/assets/images/14.jpg',
    tags: ['Jain-friendly'],
  },
  {
    id: 'm3', name: 'Truffle Mushroom Galouti',
    description: 'Slow-cooked wild mushrooms, warm spice, served on saffron mini roomali.',
    price: '₹460', category: 'Garden Starters', image: '/assets/images/15.jpg',
    tags: ['Signature'], signature: true,
  },
  {
    id: 'm4', name: 'Heirloom Tomato & Burrata',
    description: 'Vine tomatoes, creamy burrata, basil oil and sourdough soldiers.',
    price: '₹480', category: 'Garden Starters', image: '/assets/images/17.jpg',
  },

  // ── From the Wood Oven ──
  {
    id: 'm5', name: 'Smoked Paneer Steak',
    description: 'Coal-roasted farm paneer, makhani jus and burnt-garlic crumble.',
    price: '₹520', category: 'From the Wood Oven', image: '/assets/images/29.jpg',
    tags: ['Chef’s Pick'], signature: true,
  },
  {
    id: 'm6', name: 'Kerala Jackfruit Biryani',
    description: 'Tender young jackfruit, saffron rice, fried onion and a side of burani raita.',
    price: '₹490', category: 'From the Wood Oven', image: '/assets/images/19.jpg',
  },
  {
    id: 'm7', name: 'Wild Mushroom Risotto',
    description: 'Foraged mushrooms, aged parmesan-style cheese and cold-pressed herb oil.',
    price: '₹540', category: 'From the Wood Oven', image: '/assets/images/21.jpg',
  },
  {
    id: 'm8', name: 'Stuffed Baby Aubergine',
    description: 'Peanut-sesame masala, curry leaf tempering and steamed millet.',
    price: '₹470', category: 'From the Wood Oven', image: '/assets/images/23.jpg',
    tags: ['Vegan'],
  },

  // ── Earth Bowls & Grains ──
  {
    id: 'm9', name: 'Ancient Grains Buddha Bowl',
    description: 'Millet, roast root vegetables, sprouts and a tahini-lime dressing.',
    price: '₹430', category: 'Earth Bowls & Grains', image: '/assets/images/25.jpg',
    tags: ['Vegan', 'High-protein'],
  },
  {
    id: 'm10', name: 'The Farmers’ Thali',
    description: 'A daily-changing six-dish platter built from the morning’s market haul.',
    price: '₹560', category: 'Earth Bowls & Grains', image: '/assets/images/18.jpg',
    tags: ['Daily Special'], signature: true,
  },
  {
    id: 'm11', name: 'Quinoa Moong Khichdi',
    description: 'Comforting quinoa-moong, cultured ghee and seasonal greens.',
    price: '₹390', category: 'Earth Bowls & Grains', image: '/assets/images/26.jpg',
    tags: ['Gluten-free'],
  },
  {
    id: 'm12', name: 'Green Garden Salad',
    description: 'Just-picked leaves, citrus segments, toasted seeds and herb vinaigrette.',
    price: '₹360', category: 'Earth Bowls & Grains', image: '/assets/images/16.jpg',
    tags: ['Vegan', 'Raw'],
  },

  // ── Sweets & Sips ──
  {
    id: 'm13', name: 'Clay-Set Jaggery Doi',
    description: 'Slow-set yoghurt sweetened with palm jaggery in a terracotta pot.',
    price: '₹260', category: 'Sweets & Sips', image: '/assets/images/27.jpg',
  },
  {
    id: 'm14', name: 'Dark Chocolate & Beet Cake',
    description: 'Flourless dark chocolate, roast beetroot and cold-pressed olive oil.',
    price: '₹290', category: 'Sweets & Sips', image: '/assets/images/28.jpg',
    tags: ['Gluten-free'],
  },
  {
    id: 'm15', name: 'Sunrise Cold-Press',
    description: 'Carrot, orange and ginger, pressed to order each morning.',
    price: '₹220', category: 'Sweets & Sips', image: '/assets/images/30.jpg',
    tags: ['Vegan'],
  },
  {
    id: 'm16', name: 'House Tulsi Kombucha',
    description: 'Small-batch fermented tea with holy basil and a whisper of honey.',
    price: '₹240', category: 'Sweets & Sips', image: '/assets/images/32.jpg',
  },
]

export const featuredMenu = menu.filter(m => m.signature)
