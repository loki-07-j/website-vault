export interface TeaItem {
  id: string
  name: string
  origin: string
  category: TeaCategory
  notes: string          // tasting notes
  description: string
  price: number          // per pot / cup (₹)
  priceUnit: string      // e.g. "pot", "cup", "100g"
  caffeine: 'None' | 'Low' | 'Medium' | 'High'
  brewTemp: string       // e.g. "85°C"
  brewTime: string       // e.g. "3–4 min"
  image: string
  tags?: string[]
  signature?: boolean
}

export type TeaCategory =
  | 'Masala Chai'
  | 'Black'
  | 'Green'
  | 'Oolong'
  | 'White'
  | 'Herbal'
  | 'Iced & Cold Brew'

export interface TeaMaster {
  id: string
  name: string
  role: string
  bio: string
  image: string
  specialty: string
  socials?: { label: string; href: string }[]
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  body: string[]          // paragraphs
  category: string
  author: string
  date: string            // ISO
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

export interface TeaEvent {
  id: string
  title: string
  type: 'Tasting' | 'Workshop' | 'Private' | 'Seasonal'
  blurb: string
  duration: string
  price: string
  capacity: string
  image: string
  schedule?: string
}

export interface Job {
  id: string
  title: string
  department: string
  type: string            // Full-time / Part-time
  location: string
  blurb: string
}

export interface Faq {
  question: string
  answer: string
  group: string
}
