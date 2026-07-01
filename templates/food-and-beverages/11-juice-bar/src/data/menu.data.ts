import type { Drink, DrinkCategory } from '../types'

export const drinkCategories: { key: DrinkCategory; label: string; blurb: string }[] = [
  { key: 'Cold-Pressed Juice', label: 'Cold-Pressed', blurb: 'Whole fruit & veg, slow-pressed. Nothing from concentrate.' },
  { key: 'Smoothie',           label: 'Smoothies',    blurb: 'Thick, blended and ridiculously good for you.' },
  { key: 'Smoothie Bowl',      label: 'Bowls',        blurb: 'Spoonable smoothies, piled with crunch.' },
  { key: 'Wellness Shot',      label: 'Wellness Shots', blurb: 'Tiny, mighty 60ml hits of pure function.' },
  { key: 'Functional',         label: 'Functional',   blurb: 'Adaptogens, protein and good-mood blends.' },
]

export const drinks: Drink[] = [
  // ---------- COLD-PRESSED ----------
  {
    id: 'ruby-reset',
    name: 'Ruby Reset',
    category: 'Cold-Pressed Juice',
    ingredients: ['Beetroot', 'Apple', 'Carrot', 'Ginger', 'Lemon'],
    description: 'Our deep-red flagship — earthy beet and sweet carrot lifted with a sharp hit of ginger and lemon. Built for circulation and glow.',
    price: 240, priceUnit: '330ml', kcal: 140, benefit: 'Glow',
    color: '#EC1C64', image: '/assets/images/13.jpg', bestseller: true,
  },
  {
    id: 'green-machine',
    name: 'Green Machine',
    category: 'Cold-Pressed Juice',
    ingredients: ['Kale', 'Cucumber', 'Celery', 'Green apple', 'Mint', 'Lime'],
    description: 'The one that converts juice sceptics. Six greens pressed cool and bright, just sweet enough, deeply refreshing.',
    price: 260, priceUnit: '330ml', kcal: 110, benefit: 'Detox',
    color: '#97D700', image: '/assets/images/12.jpg', bestseller: true,
  },
  {
    id: 'sunrise-press',
    name: 'Sunrise Press',
    category: 'Cold-Pressed Juice',
    ingredients: ['Orange', 'Carrot', 'Turmeric', 'Black pepper'],
    description: 'Liquid sunshine — sweet carrot and orange with a warming turmeric kick and a crack of pepper to switch it on.',
    price: 230, priceUnit: '330ml', kcal: 130, benefit: 'Immunity',
    color: '#FF7A18', image: '/assets/images/21.jpg', bestseller: true,
  },
  {
    id: 'watermelon-cooler',
    name: 'Watermelon Cooler',
    category: 'Cold-Pressed Juice',
    ingredients: ['Watermelon', 'Strawberry', 'Mint', 'Lime'],
    description: 'Summer in a bottle. Pure pressed watermelon and strawberry with mint — hydrating, barely-there sweet.',
    price: 220, priceUnit: '330ml', kcal: 95, benefit: 'Hydration',
    color: '#FF3D7F', image: '/assets/images/22.jpg',
  },
  {
    id: 'golden-citrus',
    name: 'Golden Citrus',
    category: 'Cold-Pressed Juice',
    ingredients: ['Pineapple', 'Orange', 'Lemon', 'Ginger'],
    description: 'A zingy tropical wake-up — pineapple and citrus with ginger heat. Our most-ordered morning press.',
    price: 230, priceUnit: '330ml', kcal: 125, benefit: 'Energy',
    color: '#FFC107', image: '/assets/images/02.jpg',
  },

  // ---------- SMOOTHIES ----------
  {
    id: 'berry-bolt',
    name: 'Berry Bolt',
    category: 'Smoothie',
    ingredients: ['Strawberry', 'Blueberry', 'Banana', 'Almond milk', 'Chia'],
    description: 'Thick, purple and packed — mixed berries and banana blended with almond milk and chia for the long haul.',
    price: 280, priceUnit: '400ml', kcal: 240, benefit: 'Antioxidants',
    color: '#8A3FFC', image: '/assets/images/15.jpg', bestseller: true,
  },
  {
    id: 'mango-tango',
    name: 'Mango Tango',
    category: 'Smoothie',
    ingredients: ['Alphonso mango', 'Banana', 'Coconut', 'Passionfruit'],
    description: 'Creamy Alphonso mango with coconut and a tart passionfruit ripple. Tastes like a holiday.',
    price: 290, priceUnit: '400ml', kcal: 260, benefit: 'Mood',
    color: '#FF9438', image: '/assets/images/14.jpg',
  },
  {
    id: 'green-glow',
    name: 'Green Glow',
    category: 'Smoothie',
    ingredients: ['Spinach', 'Avocado', 'Banana', 'Pineapple', 'Coconut water'],
    description: 'Silky-smooth greens you’d never guess were greens — avocado and banana, brightened with pineapple.',
    price: 290, priceUnit: '400ml', kcal: 230, benefit: 'Glow',
    color: '#AEE82F', image: '/assets/images/12.jpg',
  },

  // ---------- BOWLS ----------
  {
    id: 'acai-supreme',
    name: 'Açaí Supreme Bowl',
    category: 'Smoothie Bowl',
    ingredients: ['Açaí', 'Banana', 'Granola', 'Strawberry', 'Coconut', 'Honey'],
    description: 'Our signature bowl — thick açaí base topped with house granola, fresh fruit and a drizzle of honey.',
    price: 360, priceUnit: 'bowl', kcal: 380, benefit: 'Antioxidants',
    color: '#8A3FFC', image: '/assets/images/15.jpg', bestseller: true,
  },
  {
    id: 'tropic-bowl',
    name: 'Tropic Sunrise Bowl',
    category: 'Smoothie Bowl',
    ingredients: ['Mango', 'Pineapple', 'Banana', 'Coconut flakes', 'Chia'],
    description: 'A golden mango-pineapple base under a rainbow of fruit, coconut and seeds. Breakfast that feels like dessert.',
    price: 350, priceUnit: 'bowl', kcal: 360, benefit: 'Energy',
    color: '#FF7A18', image: '/assets/images/14.jpg',
  },

  // ---------- WELLNESS SHOTS ----------
  {
    id: 'ginger-fire',
    name: 'Ginger Fire Shot',
    category: 'Wellness Shot',
    ingredients: ['Ginger', 'Lemon', 'Cayenne'],
    description: 'A 60ml wake-up slap. Cold-pressed ginger, lemon and a whisper of cayenne. Brace yourself.',
    price: 90, priceUnit: '60ml', kcal: 25, benefit: 'Immunity',
    color: '#FF7A18', image: '/assets/images/22.jpg',
  },
  {
    id: 'turmeric-shot',
    name: 'Turmeric Glow Shot',
    category: 'Wellness Shot',
    ingredients: ['Turmeric', 'Orange', 'Black pepper'],
    description: 'Anti-inflammatory gold — fresh turmeric root, orange and pepper for absorption. Glow from the inside.',
    price: 90, priceUnit: '60ml', kcal: 30, benefit: 'Glow',
    color: '#FFC107', image: '/assets/images/02.jpg',
  },

  // ---------- FUNCTIONAL ----------
  {
    id: 'protein-power',
    name: 'Protein Power',
    category: 'Functional',
    ingredients: ['Banana', 'Peanut butter', 'Oats', 'Whey', 'Cacao'],
    description: 'Post-workout fuel — 25g of protein blended with banana, oats and cacao. Tastes like a milkshake, works like a meal.',
    price: 320, priceUnit: '400ml', kcal: 340, benefit: 'Recovery',
    color: '#9E0B3E', image: '/assets/images/23.jpg',
  },
  {
    id: 'calm-adaptogen',
    name: 'Calm Adaptogen',
    category: 'Functional',
    ingredients: ['Ashwagandha', 'Blueberry', 'Banana', 'Oat milk', 'Date'],
    description: 'A grounding blend with ashwagandha and blueberry to take the edge off a loud day.',
    price: 330, priceUnit: '400ml', kcal: 250, benefit: 'Mood',
    color: '#8A3FFC', image: '/assets/images/15.jpg',
  },
]

export const bestSellers = drinks.filter(d => d.bestseller)
