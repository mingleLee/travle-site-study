import { defineStore } from 'pinia'
import { ref } from 'vue'
import type { BookingForm } from '@/types/booking'

export const useBookingStore = defineStore('booking', () => {
  const bookingForm = ref<BookingForm>({
    departureDate: '',
    returnDate: '',
    adults: 1,
    children: 0,
    roomType: 'standard',
    fullName: '',
    email: '',
    phone: '',
    nationality: '',
    specialRequests: '',
    paymentMethod: 'credit-card',
    couponCode: ''
  })

  const selectedPackage = ref<string>('standard')

  function updateBookingForm(data: Partial<BookingForm>) {
    bookingForm.value = { ...bookingForm.value, ...data }
  }

  function resetBookingForm() {
    bookingForm.value = {
      departureDate: '',
      returnDate: '',
      adults: 1,
      children: 0,
      roomType: 'standard',
      fullName: '',
      email: '',
      phone: '',
      nationality: '',
      specialRequests: '',
      paymentMethod: 'credit-card',
      couponCode: ''
    }
  }

  return {
    bookingForm,
    selectedPackage,
    updateBookingForm,
    resetBookingForm
  }
})

