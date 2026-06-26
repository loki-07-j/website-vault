// ─── Menu ───────────────────────────────────────────────────────────────────
export type MenuCategory =
  | 'starters'
  | 'mains'
  | 'grills'
  | 'seafood'
  | 'desserts'
  | 'beverages'

export interface MenuItem {
  id: string
  name: string
  description: string
  price: number
  category: MenuCategory
  image: string
  tags: string[]
  isChefSpecial?: boolean
  isSpicy?: boolean
  isNew?: boolean
}

// ─── Team ────────────────────────────────────────────────────────────────────
export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
  specialty?: string
  experience?: string
  social?: {
    instagram?: string
    linkedin?: string
  }
}

// ─── Testimonials ────────────────────────────────────────────────────────────
export interface Testimonial {
  id: string
  name: string
  title: string
  quote: string
  rating: number
  date: string
  platform?: string
}

// ─── Blog ────────────────────────────────────────────────────────────────────
export interface BlogPost {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  category: string
  author: string
  date: string
  readTime: string
  image: string
  tags: string[]
}

// ─── Events ──────────────────────────────────────────────────────────────────
export interface EventType {
  id: string
  title: string
  subtitle: string
  description: string
  capacity: string
  image: string
  features: string[]
  priceNote: string
  icon: string
}

// ─── Careers ─────────────────────────────────────────────────────────────────
export type JobType = 'Full-time' | 'Part-time' | 'Contract'

export interface JobListing {
  id: string
  title: string
  department: string
  type: JobType
  location: string
  description: string
  requirements: string[]
  salary?: string
  postedDate: string
}

// ─── FAQ ─────────────────────────────────────────────────────────────────────
export interface FAQItem {
  id: string
  question: string
  answer: string
  category: string
}

// ─── Stats ───────────────────────────────────────────────────────────────────
export interface Stat {
  value: number
  suffix: string
  label: string
  prefix?: string
}

// ─── Navigation ──────────────────────────────────────────────────────────────
export interface NavLink {
  label: string
  href: string
  children?: NavLink[]
}
