
import api from './api'

export const createBooking = (bookingData) => {
  return api.post('/v1/bookings', bookingData)
}

export const getMyBookings = () => {
  return api.get('/v1/bookings/my')
}
