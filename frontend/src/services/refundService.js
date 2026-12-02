
import api from './api'

// Attendee APIs
export const requestRefund = (bookingId, reason) => {
  return api.post(`/v1/refunds/bookings/${bookingId}`, {
    reason,
  })
}

export const getMyRefunds = () => {
  return api.get('/v1/refunds/my')
}

// Admin APIs
export const getAllRefunds = () => {
  return api.get('/v1/admin/refunds')
}

export const approveRefund = (refundId) => {
  return api.patch(`/v1/admin/refunds/${refundId}/approve`)
}

export const rejectRefund = (refundId) => {
  return api.patch(`/v1/admin/refunds/${refundId}/reject`)
}

export const completeRefund = (refundId) => {
  return api.patch(`/v1/admin/refunds/${refundId}/complete`)
}
