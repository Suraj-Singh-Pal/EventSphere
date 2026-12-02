
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { createBooking } from '../services/bookingService'
import {
  initiatePayment,
  processMockPayment,
} from '../services/paymentService'

function BookingForm({ tickets }) {
  const { isAuthenticated } = useAuth()

  const availableTickets = tickets.filter(
    (ticket) => ticket.active && ticket.availableQuantity > 0
  )

  const [ticketTypeId, setTicketTypeId] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [couponCode, setCouponCode] = useState('')

  const [loading, setLoading] = useState(false)
  const [paymentLoading, setPaymentLoading] = useState(false)

  const [error, setError] = useState('')
  const [paymentError, setPaymentError] = useState('')

  const [booking, setBooking] = useState(null)
  const [payment, setPayment] = useState(null)
  const [paymentId, setPaymentId] = useState(null)

  const selectedTicketId =
    ticketTypeId || availableTickets[0]?.id?.toString() || ''

  const selectedTicket = availableTickets.find(
    (ticket) => ticket.id.toString() === selectedTicketId
  )

  const resetBookingState = () => {
    setBooking(null)
    setPayment(null)
    setPaymentId(null)
    setError('')
    setPaymentError('')
  }

  const handleBooking = async (event) => {
    event.preventDefault()

    setError('')
    setPaymentError('')
    setBooking(null)
    setPayment(null)
    setPaymentId(null)

    if (!selectedTicketId || !selectedTicket) {
      setError('Please select an available ticket.')
      return
    }

    if (
      quantity < 1 ||
      quantity > selectedTicket.availableQuantity
    ) {
      setError(
        `Please select a quantity between 1 and ${selectedTicket.availableQuantity}.`
      )
      return
    }

    try {
      setLoading(true)

      const response = await createBooking({
        ticketTypeId: Number(selectedTicketId),
        quantity: Number(quantity),
        couponCode: couponCode.trim() || null,
      })

      setBooking(response.data.data)
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Booking could not be created. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  const handleMockPayment = async () => {
    if (!booking) {
      return
    }

    setPaymentError('')

    try {
      setPaymentLoading(true)

      let currentPaymentId = paymentId

      // Initiate payment only once.
      if (!currentPaymentId) {
        const initiateResponse = await initiatePayment(booking.id)

        const initiatedPayment = initiateResponse.data.data

        currentPaymentId = initiatedPayment.id

        setPaymentId(currentPaymentId)
        setPayment(initiatedPayment)
      }

      // Process the mock payment.
      const processResponse = await processMockPayment(
        currentPaymentId
      )

      setPayment(processResponse.data.data)
    } catch (err) {
      setPaymentError(
        err.response?.data?.message ||
          'Mock payment could not be processed. Please try again.'
      )
    } finally {
      setPaymentLoading(false)
    }
  }

  if (!isAuthenticated) {
    return (
      <section className="mt-6 w-full min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/75 p-4 shadow-xl shadow-violet-900/5 backdrop-blur-xl sm:mt-10 sm:p-6">
        <div className="mb-4 inline-flex items-center rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
          EVENTSPHERE BOOKING
        </div>

        <h2 className="break-words text-xl font-extrabold text-gray-900 sm:text-2xl">
          Book Your Tickets
        </h2>

        <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
          Please login to book tickets for this event.
        </p>

        <Link
          to="/login"
          className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:w-auto"
        >
          Login to Book
        </Link>
      </section>
    )
  }

  return (
    <section className="mt-6 w-full min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/75 p-4 shadow-xl shadow-violet-900/5 backdrop-blur-xl sm:mt-10 sm:p-6 md:p-8">
      <div className="mb-5">
        <div className="mb-3 inline-flex items-center rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
          EVENTSPHERE BOOKING
        </div>

        <h2 className="break-words text-xl font-extrabold text-gray-900 sm:text-2xl">
          Book Your Tickets
        </h2>

        <p className="mt-2 text-sm leading-6 text-gray-600">
          Choose your ticket and reserve your place at the event.
        </p>
      </div>

      {availableTickets.length === 0 ? (
        <div className="rounded-xl border border-orange-200 bg-orange-50/80 p-4">
          <p className="text-sm leading-7 text-orange-800 sm:text-base">
            No tickets are currently available for booking.
          </p>
        </div>
      ) : (
        <form
          onSubmit={handleBooking}
          className="mt-5 min-w-0 space-y-5 sm:mt-6 sm:space-y-6"
        >
          <div className="min-w-0">
            <label
              htmlFor="ticketType"
              className="mb-2 block text-sm font-bold text-gray-800"
            >
              Select Ticket
            </label>

            <select
              id="ticketType"
              value={selectedTicketId}
              onChange={(event) => {
                setTicketTypeId(event.target.value)
                setQuantity(1)
                resetBookingState()
              }}
              className="min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white/90 px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 sm:px-4"
              required
            >
              {availableTickets.map((ticket) => (
                <option key={ticket.id} value={ticket.id}>
                  {ticket.name} — ₹{ticket.price} (
                  {ticket.availableQuantity} available)
                </option>
              ))}
            </select>
          </div>

          <div className="min-w-0">
            <label
              htmlFor="quantity"
              className="mb-2 block text-sm font-bold text-gray-800"
            >
              Quantity
            </label>

            <input
              id="quantity"
              type="number"
              min="1"
              max={selectedTicket?.availableQuantity || 1}
              value={quantity}
              onChange={(event) => {
                setQuantity(Number(event.target.value))
                resetBookingState()
              }}
              className="min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white/90 px-3 py-3 text-sm text-gray-900 outline-none transition focus:border-violet-500 focus:ring-4 focus:ring-violet-100 sm:px-4"
              required
            />
          </div>

          <div className="min-w-0">
            <label
              htmlFor="couponCode"
              className="mb-2 block text-sm font-bold text-gray-800"
            >
              Coupon Code
              <span className="ml-2 font-normal text-gray-500">
                (optional)
              </span>
            </label>

            <input
              id="couponCode"
              type="text"
              value={couponCode}
              onChange={(event) => {
                setCouponCode(event.target.value)
                resetBookingState()
              }}
              placeholder="Enter coupon code"
              className="min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white/90 px-3 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 sm:px-4"
            />
          </div>

          {selectedTicket && (
            <div className="overflow-hidden rounded-2xl bg-gradient-to-br from-violet-700 via-indigo-700 to-violet-900 p-4 text-white shadow-lg shadow-violet-900/15 sm:p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-violet-100 sm:text-sm">
                Estimated Total
              </p>

              <p className="mt-1 break-words text-3xl font-extrabold sm:text-4xl">
                ₹{selectedTicket.price * quantity}
              </p>

              <p className="mt-2 text-xs text-violet-100 sm:text-sm">
                {quantity} ticket{quantity > 1 ? 's' : ''} selected
              </p>
            </div>
          )}

          {error && (
            <p className="break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700">
              {error}
            </p>
          )}

          {booking && (
            <div className="min-w-0 rounded-xl border border-emerald-200 bg-emerald-50/90 p-4 text-sm text-emerald-900 sm:p-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-emerald-600 text-white">
                  ✓
                </span>

                <p className="font-extrabold">
                  Booking created successfully!
                </p>
              </div>

              <div className="mt-3 space-y-2 break-words">
                <p>
                  <span className="font-semibold">Booking reference:</span>{' '}
                  {booking.bookingReference}
                </p>

                <p>
                  <span className="font-semibold">Amount:</span> ₹
                  {booking.totalAmount}
                </p>

                <p>
                  <span className="font-semibold">Status:</span>{' '}
                  {booking.status}
                </p>
              </div>
            </div>
          )}

          {!booking && (
            <button
              type="submit"
              disabled={loading || !selectedTicket}
              className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
            >
              {loading ? 'Creating Booking...' : 'Book Ticket'}
            </button>
          )}
        </form>
      )}

      {booking && (
        <div className="mt-5 min-w-0 space-y-4 sm:mt-6">
          <div className="min-w-0 rounded-xl border border-violet-100 bg-white/70 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-extrabold text-gray-900">
                Mock Payment
              </h3>

              <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-bold text-orange-700">
                Test Mode
              </span>
            </div>

            <p className="mt-3 text-sm leading-6 text-gray-600">
              This is a test payment flow. No real money will be
              charged.
            </p>

            {payment && (
              <div className="mt-4 space-y-2 break-words rounded-lg bg-violet-50/80 p-3 text-sm text-gray-700">
                <p>
                  <span className="font-semibold">
                    Payment reference:
                  </span>{' '}
                  {payment.paymentReference}
                </p>

                <p>
                  <span className="font-semibold">
                    Payment status:
                  </span>{' '}
                  {payment.status}
                </p>
              </div>
            )}
          </div>

          {paymentError && (
            <p className="break-words rounded-xl border border-red-200 bg-red-50 p-3 text-sm leading-6 text-red-700">
              {paymentError}
            </p>
          )}

          {payment?.status !== 'SUCCESS' &&
            payment?.status !== 'COMPLETED' && (
              <button
                type="button"
                onClick={handleMockPayment}
                disabled={paymentLoading}
                className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-orange-500 to-orange-600 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
              >
                {paymentLoading
                  ? 'Processing Mock Payment...'
                  : 'Proceed to Mock Payment'}
              </button>
            )}

          {(payment?.status === 'SUCCESS' ||
            payment?.status === 'COMPLETED') && (
            <p className="break-words rounded-xl border border-emerald-200 bg-emerald-50 p-3 text-sm font-bold leading-6 text-emerald-800 sm:p-4">
              Mock payment completed successfully!
            </p>
          )}
        </div>
      )}
    </section>
  )
}

export default BookingForm
