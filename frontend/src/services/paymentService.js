
import api from './api'

export const initiatePayment = (bookingId) => {
  return api.post('/v1/payments/initiate', {
    bookingId,
  })
}

export const processMockPayment = (paymentId) => {
  return api.patch(
    `/v1/payments/${paymentId}/mock-process`,
    {
      success: true,
    }
  )
}
