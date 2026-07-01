import type { TeaItem, TeaCategory } from '../types'

export const teaCategories: { key: TeaCategory; label: string; blurb: string }[] = [
  { key: 'Masala Chai',     label: 'Masala Chai',      blurb: 'Slow-simmered on the stove, spiced by hand.' },
  { key: 'Black',           label: 'Black Teas',       blurb: 'Full-bodied single estates, brisk and bright.' },
  { key: 'Green',           label: 'Green Teas',       blurb: 'Grassy, delicate, gently vegetal.' },
  { key: 'Oolong',          label: 'Oolong',           blurb: 'Half-oxidised, orchid-sweet and layered.' },
  { key: 'White',           label: 'White Teas',       blurb: 'The lightest leaf — soft, floral, rare.' },
  { key: 'Herbal',          label: 'Herbal & Tisanes', blurb: 'Caffeine-free botanicals and roots.' },
  { key: 'Iced & Cold Brew',label: 'Iced & Cold Brew', blurb: 'Slow-steeped cold, poured over ice.' },
]

export const teas: TeaItem[] = [
  // ---------- MASALA CHAI ----------
  {
    id: 'royal-masala-chai',
    name: 'Royal Masala Chai',
    origin: 'Assam, India',
    category: 'Masala Chai',
    notes: 'Cardamom · clove · cinnamon · malt',
    description:
      'Our house signature — Assam CTC slow-simmered with whole green cardamom, ' +
      'cassia bark, clove and a whisper of black pepper, finished with farm milk and jaggery.',
    price: 120, priceUnit: 'kulhad',
    caffeine: 'High', brewTemp: '100°C', brewTime: '8 min on the flame',
    image: '/assets/images/04.jpg',
    tags: ['Best seller', 'Stovetop'], signature: true,
  },
  {
    id: 'kesar-badam-chai',
    name: 'Kesar Badam Chai',
    origin: 'Kashmir & Assam',
    category: 'Masala Chai',
    notes: 'Saffron · almond · cardamom',
    description:
      'A celebration cup — saffron threads and ground almond folded into spiced ' +
      'chai, served in brass with a dusting of slivered pistachio.',
    price: 180, priceUnit: 'cup',
    caffeine: 'High', brewTemp: '100°C', brewTime: '9 min',
    image: '/assets/images/22.jpg',
    tags: ['Festive'], signature: true,
  },
  {
    id: 'adrak-tulsi-chai',
    name: 'Adrak Tulsi Chai',
    origin: 'Nilgiris, India',
    category: 'Masala Chai',
    notes: 'Ginger · holy basil · honey',
    description:
      'Fresh-pounded ginger and holy basil leaf for the grey-sky afternoons. ' +
      'Bright, warming, and quietly medicinal.',
    price: 110, priceUnit: 'cup',
    caffeine: 'Medium', brewTemp: '100°C', brewTime: '7 min',
    image: '/assets/images/02.jpg',
  },

  // ---------- BLACK ----------
  {
    id: 'second-flush-darjeeling',
    name: 'Second Flush Darjeeling',
    origin: 'Margaret’s Hope, Darjeeling',
    category: 'Black',
    notes: 'Muscatel · ripe stone fruit',
    description:
      'The “champagne of teas.” A single-estate summer flush with the prized ' +
      'muscatel lift — amber in the cup, long on the finish.',
    price: 240, priceUnit: 'pot',
    caffeine: 'Medium', brewTemp: '90°C', brewTime: '3–4 min',
    image: '/assets/images/26.jpg',
    tags: ['Single estate'], signature: true,
  },
  {
    id: 'assam-golden-tips',
    name: 'Assam Golden Tips',
    origin: 'Mangalam Estate, Assam',
    category: 'Black',
    notes: 'Malt · cocoa · honey',
    description:
      'Golden-tipped orthodox Assam, malty and full, built to take milk or to ' +
      'stand gloriously alone.',
    price: 200, priceUnit: 'pot',
    caffeine: 'High', brewTemp: '95°C', brewTime: '4 min',
    image: '/assets/images/25.jpg',
  },
  {
    id: 'nilgiri-frost',
    name: 'Nilgiri Frost',
    origin: 'Coonoor, Tamil Nadu',
    category: 'Black',
    notes: 'Brisk · citrus · floral',
    description:
      'A rare winter-frost harvest from the Blue Mountains — clean, brisk and ' +
      'fragrant, with a crystalline brightness.',
    price: 220, priceUnit: 'pot',
    caffeine: 'Medium', brewTemp: '90°C', brewTime: '3 min',
    image: '/assets/images/01.jpg',
  },

  // ---------- GREEN ----------
  {
    id: 'ceremonial-matcha',
    name: 'Ceremonial Matcha',
    origin: 'Uji, Japan',
    category: 'Green',
    notes: 'Umami · sweet grass · cream',
    description:
      'Stone-ground first-harvest tencha, whisked to a jade froth in the bowl. ' +
      'Vivid, smooth and deeply savoury.',
    price: 260, priceUnit: 'bowl',
    caffeine: 'Medium', brewTemp: '70°C', brewTime: 'Whisk 60 sec',
    image: '/assets/images/10.jpg',
    tags: ['Whisked to order'], signature: true,
  },
  {
    id: 'dragonwell-longjing',
    name: 'Dragonwell Longjing',
    origin: 'West Lake, Hangzhou',
    category: 'Green',
    notes: 'Chestnut · toasted · sweet',
    description:
      'Pan-fired flat-leaf green with the classic chestnut warmth and a clean, ' +
      'lingering sweetness. Endlessly re-steepable.',
    price: 230, priceUnit: 'pot',
    caffeine: 'Low', brewTemp: '80°C', brewTime: '2–3 min',
    image: '/assets/images/19.jpg',
  },
  {
    id: 'jasmine-pearl',
    name: 'Jasmine Silver Pearl',
    origin: 'Fujian, China',
    category: 'Green',
    notes: 'Jasmine blossom · honey',
    description:
      'Hand-rolled pearls scented over seven nights with fresh jasmine. They ' +
      'unfurl slowly, releasing a soft floral perfume.',
    price: 240, priceUnit: 'pot',
    caffeine: 'Low', brewTemp: '80°C', brewTime: '3 min',
    image: '/assets/images/11.jpg',
  },

  // ---------- OOLONG ----------
  {
    id: 'milk-oolong',
    name: 'Jin Xuan Milk Oolong',
    origin: 'Nantou, Taiwan',
    category: 'Oolong',
    notes: 'Buttery · creamy · orchid',
    description:
      'High-mountain oolong with a naturally silky, milk-like body and a soft ' +
      'orchid top note. A guest favourite for first-timers.',
    price: 270, priceUnit: 'pot',
    caffeine: 'Medium', brewTemp: '90°C', brewTime: '3 min · multi-steep',
    image: '/assets/images/16.jpg',
    tags: ['Multi-steep'], signature: true,
  },
  {
    id: 'da-hong-pao',
    name: 'Da Hong Pao',
    origin: 'Wuyi Mountains, Fujian',
    category: 'Oolong',
    notes: 'Roasted · mineral · dark honey',
    description:
      'A legendary rock oolong — charcoal-roasted, with deep mineral “yan yun” ' +
      'and notes of dark honey and stone fruit.',
    price: 320, priceUnit: 'pot',
    caffeine: 'Medium', brewTemp: '95°C', brewTime: 'Gongfu · 6 steeps',
    image: '/assets/images/13.jpg',
  },

  // ---------- WHITE ----------
  {
    id: 'silver-needle',
    name: 'Silver Needle',
    origin: 'Fuding, Fujian',
    category: 'White',
    notes: 'Melon · hay · soft sweetness',
    description:
      'Only the unopened spring buds, downy-silver and barely processed. The ' +
      'gentlest tea we pour — quiet, sweet and clean.',
    price: 290, priceUnit: 'pot',
    caffeine: 'Low', brewTemp: '80°C', brewTime: '4–5 min',
    image: '/assets/images/18.jpg',
    tags: ['Rare harvest'],
  },
  {
    id: 'white-peony',
    name: 'White Peony (Bai Mu Dan)',
    origin: 'Zhenghe, Fujian',
    category: 'White',
    notes: 'Floral · apricot · cocoa husk',
    description:
      'Bud-and-leaf white tea, fuller than Silver Needle, with a gentle apricot ' +
      'fruitiness and a rounded, comforting body.',
    price: 250, priceUnit: 'pot',
    caffeine: 'Low', brewTemp: '85°C', brewTime: '4 min',
    image: '/assets/images/23.jpg',
  },

  // ---------- HERBAL ----------
  {
    id: 'kashmiri-kahwa',
    name: 'Kashmiri Kahwa',
    origin: 'Kashmir Valley',
    category: 'Herbal',
    notes: 'Saffron · cinnamon · almond',
    description:
      'A green-saffron infusion brightened with cinnamon, cardamom and crushed ' +
      'almond — caffeine-light, golden and aromatic.',
    price: 160, priceUnit: 'cup',
    caffeine: 'Low', brewTemp: '90°C', brewTime: '5 min',
    image: '/assets/images/24.jpg',
    tags: ['Caffeine-light'],
  },
  {
    id: 'rose-chamomile',
    name: 'Rose & Chamomile',
    origin: 'House blend',
    category: 'Herbal',
    notes: 'Rose petal · chamomile · honey',
    description:
      'An evening tisane of Egyptian chamomile and Pushkar rose petals. Soft, ' +
      'calming and faintly sweet — our most-ordered nightcap.',
    price: 140, priceUnit: 'pot',
    caffeine: 'None', brewTemp: '95°C', brewTime: '5–6 min',
    image: '/assets/images/12.jpg',
  },
  {
    id: 'turmeric-tulsi',
    name: 'Golden Turmeric Tulsi',
    origin: 'House blend',
    category: 'Herbal',
    notes: 'Turmeric · holy basil · ginger',
    description:
      'A restorative caffeine-free brew of turmeric, holy basil, ginger and a ' +
      'crack of black pepper. Earthy, warming, good for you.',
    price: 150, priceUnit: 'cup',
    caffeine: 'None', brewTemp: '95°C', brewTime: '6 min',
    image: '/assets/images/05.jpg',
  },

  // ---------- ICED & COLD BREW ----------
  {
    id: 'peach-oolong-cold-brew',
    name: 'Peach Oolong Cold Brew',
    origin: 'House cold-steep',
    category: 'Iced & Cold Brew',
    notes: 'White peach · oolong · honey',
    description:
      'Milk oolong cold-steeped for sixteen hours with sun-dried white peach, ' +
      'poured tall over clear ice. Crisp and fragrant.',
    price: 190, priceUnit: 'glass',
    caffeine: 'Low', brewTemp: 'Cold · 16 hr', brewTime: 'Served over ice',
    image: '/assets/images/17.jpg',
    tags: ['Summer'], signature: true,
  },
  {
    id: 'iced-saffron-chai',
    name: 'Iced Saffron Chai Latte',
    origin: 'House recipe',
    category: 'Iced & Cold Brew',
    notes: 'Saffron · cardamom · oat milk',
    description:
      'Our spiced chai chilled and shaken with saffron and silky oat milk — the ' +
      'after-lunch pick-me-up, served long and cold.',
    price: 200, priceUnit: 'glass',
    caffeine: 'Medium', brewTemp: 'Cold-shaken', brewTime: 'Served over ice',
    image: '/assets/images/23.jpg',
  },
]

export const signatureTeas = teas.filter(t => t.signature)
