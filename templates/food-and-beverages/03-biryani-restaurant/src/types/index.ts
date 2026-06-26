export interface MenuItem {
  id: string
  name: string
  description: string
  price: string
  category: string
  image: string
  tags?: string[]
  signature?: boolean
}

export interface TeamMember {
  id: string
  name: string
  role: string
  bio: string
  image: string
}

export interface BlogPost {
  slug: string
  title: string
  excerpt: string
  body: string[]
  author: string
  date: string
  readTime: string
  category: string
  image: string
}

export interface EventPackage {
  id: string
  name: string
  capacity: string
  description: string
  features: string[]
  image: string
}

export interface Testimonial {
  id: string
  quote: string
  author: string
  role: string
  rating: number
}

export interface FaqItem {
  question: string
  answer: string
  category: string
}

export interface JobOpening {
  id: string
  title: string
  type: string
  location: string
  description: string
}
