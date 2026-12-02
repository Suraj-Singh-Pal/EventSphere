
import api from './api'

export const getPublishedEvents = () => {
  return api.get('/v1/events')
}

export const getPublishedEventById = (eventId) => {
  return api.get(`/v1/events/${eventId}`)
}
