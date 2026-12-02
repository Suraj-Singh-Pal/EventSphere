
import api from './api'

// Public APIs
export const getPublishedEvents = () => {
  return api.get('/v1/events')
}

export const getPublishedEventById = (eventId) => {
  return api.get(`/v1/events/${eventId}`)
}

// Organizer APIs
export const createEvent = (eventData) => {
  return api.post('/v1/events', eventData)
}

export const getMyEvents = () => {
  return api.get('/v1/events/organizer/my-events')
}

export const updateEvent = (eventId, eventData) => {
  return api.put(`/v1/events/${eventId}`, eventData)
}

export const publishEvent = (eventId) => {
  return api.patch(`/v1/events/${eventId}/publish`)
}

export const cancelEvent = (eventId) => {
  return api.patch(`/v1/events/${eventId}/cancel`)
}
