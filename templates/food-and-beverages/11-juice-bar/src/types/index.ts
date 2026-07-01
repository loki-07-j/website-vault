export type DrinkCategory =
  | 'Cold-Pressed Juice'
  | 'Smoothie'
  | 'Smoothie Bowl'
  | 'Wellness Shot'
  | 'Functional'

export interface Drink {
  id: string
  name: string
  category: DrinkCategory
  ingredients: string[]    // displayed as colorful tags
  description: string
  price: number            // ₹
  priceUnit: string        // "330ml", "bowl", "60ml"
  kcal: number
  benefit: string          // e.g. "Immunity", "Glow", "Energy"
  color: string            // hex used for accents/tag dot
  image: string
  bestseller?: boolean
}

export interface CrewMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  funFact: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  body: string[]
  category: string
  author: string
  date: string
  readMins: number
  image: string
  featured?: boolean
}

export interface Testimonial {
  id: string
  quote: string
  name: string
  role: string
  image?: string
  rating: number
}

export interface Cleanse {
  id: string
  title: string
  days: number
  bottles: string
  blurb: string
  forWho: string
  price: string
  image: string
  popular?: boolean
}

export interface Job {
  id: string
  title: string
  department: string
  type: string
  location: string
  blurb: string
}

export interface Faq {
  question: string
  answer: string
  group: string
}
