
import api from './api'

// Admin Event APIs
export const getAllAdminEvents = () => {
  return api.get('/v1/admin/events')
}

export const getAdminEventById = (eventId) => {
  return api.get(`/v1/admin/events/${eventId}`)
}

export const cancelAdminEvent = (eventId) => {
  return api.patch(`/v1/admin/events/${eventId}/cancel`)
}
