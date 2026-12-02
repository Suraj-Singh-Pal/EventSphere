
import api from './api'

export const getEventTickets = (eventId) => {
  return api.get(`/v1/events/${eventId}/tickets`)
}
