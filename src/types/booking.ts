export interface BookingForm {
  departureDate: string
  returnDate: string
  adults: number
  children: number
  roomType: string
  fullName: string
  email: string
  phone: string
  nationality: string
  specialRequests: string
  paymentMethod: string
  couponCode: string
}

export interface Review {
  id: number
  userId: number
  userName: string
  userAvatar: string
  rating: number
  comment: string
  travelDate: string
  createdAt: string
}


