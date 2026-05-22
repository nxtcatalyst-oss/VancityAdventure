export interface AdventurePin {
  id: string
  location_name: string
  latitude: number
  longitude: number
  youtube_id: string
  thumbnail_url?: string
  country?: string
  year?: number
}

export interface YouTubeVideo {
  id: string
  title: string
  description: string
  thumbnail: string
  duration: string
  publishedAt: string
  viewCount?: string
}

export interface CrewMember {
  name: string
  role: string
  bio: string
  image: string
  accentFont?: boolean
  links?: { label: string; href: string; variant: 'primary' | 'outline' }[]
}

export interface Testimonial {
  quote: string
  author: string
}

export interface SponsorLogo {
  name: string
  image: string
  href?: string
}

export interface Product {
  name: string
  price: string
  image: string
  href: string
}

export interface BuildItem {
  name: string
  brand: string
  href?: string
}

export interface NewsletterSubscriber {
  email: string
  source?: string
}
