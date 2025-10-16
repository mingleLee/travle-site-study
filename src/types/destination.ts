export interface Destination {
  id: number
  name: string
  country: string
  description: string
  shortDescription: string
  price: number
  rating: number
  reviews: number
  imageUrl: string
  images: string[]
  duration: string
  difficulty: 'easy' | 'moderate' | 'challenging'
  bestTime: string
  location: {
    lat: number
    lng: number
  }
  included: string[]
  notIncluded: string[]
  highlights: string[]
}

export interface Package {
  id: number
  name: string
  type: 'economy' | 'standard' | 'luxury'
  price: number
  features: string[]
}

