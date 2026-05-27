export type PortfolioItem = {
  id: string
  title: string
  category: string
  description: string
  tags: string[]
  gradient: string
  metrics: { val: string; label: string }[]
  active: boolean
  order_index: number
  created_at?: string
  updated_at?: string
}

export type PricingPlan = {
  id: string
  name: string
  tagline: string
  price: string
  unit: string
  duration: string
  features: { text: string; included: boolean }[]
  cta: string
  is_featured: boolean
  color: string
  active: boolean
  order_index: number
  created_at?: string
  updated_at?: string
}

export type Service = {
  id: string
  icon_name: string
  title: string
  description: string
  features: string[]
  color: string
  is_featured: boolean
  active: boolean
  order_index: number
  created_at?: string
  updated_at?: string
}

export type ProcessStep = {
  id: string
  step_number: string
  title: string
  description: string
  icon_name: string
  duration: string
  order_index: number
  created_at?: string
  updated_at?: string
}

export type Testimonial = {
  id: string
  name: string
  role: string
  avatar_initials: string
  avatar_color: string
  rating: number
  text: string
  active: boolean
  order_index: number
  created_at?: string
  updated_at?: string
}

export type ContactSubmission = {
  id: string
  name: string
  email: string
  phone: string
  service: string
  budget: string
  message: string
  read_at: string | null
  created_at: string
}

export type AdminUser = {
  id: string
  email: string
  password?: string
  created_at?: string
  updated_at?: string
}
