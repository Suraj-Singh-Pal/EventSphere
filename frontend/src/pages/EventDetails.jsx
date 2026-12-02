
import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import BookingForm from '../components/BookingForm'
import { getPublishedEventById } from '../services/eventService'
import { getEventTickets } from '../services/ticketService'

function EventDetails() {
  const { id } = useParams()

  const [event, setEvent] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [eventRetry, setEventRetry] = useState(0)

  const [tickets, setTickets] = useState([])
  const [loadingTickets, setLoadingTickets] = useState(true)
  const [ticketError, setTicketError] = useState('')
  const [ticketRetry, setTicketRetry] = useState(0)

  useEffect(() => {
    const fetchEvent = async () => {
      try {
        setLoading(true)
        setError('')
        setEvent(null)

        const response = await getPublishedEventById(id)
        const eventData = response.data?.data ?? response.data

        if (!eventData) {
          throw new Error('Event not found')
        }

        setEvent(eventData)
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.message ||
            'Unable to load event details.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvent()
  }, [id, eventRetry])

  useEffect(() => {
    const fetchTickets = async () => {
      try {
        setLoadingTickets(true)
        setTicketError('')
        setTickets([])

        const response = await getEventTickets(id)
        const ticketData = response.data?.data ?? response.data ?? []

        if (!Array.isArray(ticketData)) {
          throw new Error('Unable to read ticket information.')
        }

        setTickets(ticketData)
      } catch (err) {
        setTicketError(
          err.response?.data?.message ||
            err.message ||
            'Unable to load ticket types.'
        )
      } finally {
        setLoadingTickets(false)
      }
    }

    fetchTickets()
  }, [id, ticketRetry])

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Not announced'

    const date = new Date(dateTime)

    if (Number.isNaN(date.getTime())) {
      return 'Not announced'
    }

    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Number(price) || 0)
  }

  const getCategoryIcon = (category) => {
    const value = category?.toLowerCase() || ''

    if (value.includes('tech')) return '💻'
    if (value.includes('music')) return '🎵'
    if (value.includes('business')) return '🚀'
    if (value.includes('sport')) return '⚽'
    if (value.includes('education')) return '🎓'
    if (value.includes('art')) return '🎨'
    if (value.includes('food')) return '🍴'

    return '🎉'
  }

  const availableTicketCount = tickets.filter(
    (ticket) =>
      ticket.active && Number(ticket.availableQuantity) > 0
  ).length

  return (
    <div
      className="flex min-h-screen flex-col overflow-x-hidden text-gray-900"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.28), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.22), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.20), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6 sm:py-12 md:py-16">
        <Link
          to="/events"
          className="group inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-sm font-semibold text-violet-800 transition hover:bg-white/60 hover:text-violet-950"
        >
          <span className="transition group-hover:-translate-x-1">
            ←
          </span>
          Back to Events
        </Link>

        {/* Event Loading */}
        {loading && (
          <div className="mt-6 animate-pulse overflow-hidden rounded-2xl border border-white/70 bg-white/85 shadow-lg shadow-violet-900/5 sm:mt-8 sm:rounded-3xl">
            <div className="h-48 bg-gradient-to-br from-violet-200 via-indigo-200 to-orange-100 sm:h-80" />

            <div className="space-y-4 p-4 sm:p-8">
              <div className="h-5 w-32 rounded-full bg-violet-100" />
              <div className="h-8 w-3/4 rounded-lg bg-gray-200" />
              <div className="h-4 w-1/2 rounded-lg bg-gray-100" />
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="h-24 rounded-2xl bg-violet-50" />
                <div className="h-24 rounded-2xl bg-orange-50" />
              </div>
            </div>
          </div>
        )}

        {/* Event Error */}
        {!loading && error && (
          <div className="mt-6 rounded-2xl border border-white/70 bg-white/90 p-5 text-center shadow-lg shadow-violet-900/5 backdrop-blur sm:mt-8 sm:rounded-3xl sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-3xl sm:h-16 sm:w-16">
              ⚠️
            </div>

            <h2 className="mt-5 text-xl font-extrabold text-gray-900 sm:text-2xl">
              Event Details Unavailable
            </h2>

            <p className="mx-auto mt-3 max-w-lg break-words text-sm leading-7 text-gray-600 sm:text-base">
              {error}
            </p>

            <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button
                type="button"
                onClick={() => setEventRetry((value) => value + 1)}
                className="min-h-12 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-6 py-3 font-semibold text-white shadow-md shadow-violet-900/20 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-900"
              >
                Try Again
              </button>

              <Link
                to="/events"
                className="inline-flex min-h-12 items-center justify-center rounded-xl border border-violet-100 bg-white/80 px-6 py-3 font-semibold text-gray-700 transition hover:bg-violet-50"
              >
                Browse Events
              </Link>
            </div>
          </div>
        )}

        {!loading && !error && event && (
          <>
            {/* Event Hero */}
            <article className="mt-6 overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-xl shadow-violet-900/10 backdrop-blur sm:mt-8 sm:rounded-3xl">
              <div className="relative overflow-hidden bg-gradient-to-br from-violet-800 via-violet-900 to-indigo-950 px-5 py-8 text-white sm:px-8 sm:py-12 md:px-12 md:py-16">
                <div className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-orange-300/25 blur-3xl" />
                <div className="pointer-events-none absolute -bottom-16 -left-10 h-56 w-56 rounded-full bg-violet-300/25 blur-3xl" />
                <div className="pointer-events-none absolute bottom-0 left-1/2 h-48 w-48 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl" />

                <div className="relative min-w-0">
                  <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                    <span className="max-w-full break-words rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-violet-100 backdrop-blur sm:px-4 sm:text-sm">
                      {event.category || 'Featured Event'}
                    </span>

                    <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-medium text-violet-100">
                      <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
                      Published Event
                    </span>
                  </div>

                  <div className="mt-6 flex min-w-0 flex-col gap-5 sm:mt-7 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
                    <div className="min-w-0 flex-1">
                      <h1 className="break-words text-3xl font-black leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                        {event.title}
                      </h1>

                      {event.organizerName && (
                        <p className="mt-4 break-words text-sm leading-6 text-violet-100 sm:mt-5 sm:text-base">
                          Organized by{' '}
                          <span className="font-semibold text-white">
                            {event.organizerName}
                          </span>
                        </p>
                      )}
                    </div>

                    <div className="flex h-20 w-20 shrink-0 items-center justify-center self-start rounded-2xl border border-white/15 bg-white/10 text-5xl shadow-inner backdrop-blur sm:h-24 sm:w-24 sm:self-auto sm:rounded-3xl sm:text-6xl md:h-28 md:w-28 md:text-7xl">
                      {getCategoryIcon(event.category)}
                    </div>
                  </div>
                </div>
              </div>

              {/* Event Information */}
              <div className="grid min-w-0 gap-6 p-4 sm:gap-8 sm:p-6 md:p-10 lg:grid-cols-[2fr_1fr]">
                <section className="min-w-0">
                  <span className="inline-flex rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold tracking-widest text-violet-700">
                    ABOUT THE EVENT
                  </span>

                  <h2 className="mt-4 text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
                    About this experience
                  </h2>

                  <p className="mt-4 break-words whitespace-pre-line text-sm leading-7 text-gray-600 sm:mt-5 sm:text-base sm:leading-8">
                    {event.description ||
                      'Event description is not available.'}
                  </p>

                  <div className="mt-6 grid grid-cols-1 gap-3 sm:mt-8 sm:grid-cols-2 sm:gap-4">
                    <div className="group min-w-0 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50 via-white to-white p-4 transition hover:shadow-md hover:shadow-violet-100 sm:p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                        📅
                      </div>

                      <p className="mt-4 text-sm font-semibold text-gray-500">
                        Event Starts
                      </p>

                      <p className="mt-2 break-words text-sm font-bold leading-6 text-gray-900 sm:text-base">
                        {formatDate(event.startDateTime)}
                      </p>
                    </div>

                    <div className="group min-w-0 rounded-2xl border border-orange-100 bg-gradient-to-br from-orange-50 via-white to-white p-4 transition hover:shadow-md hover:shadow-orange-100 sm:p-5">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                        🏁
                      </div>

                      <p className="mt-4 text-sm font-semibold text-gray-500">
                        Event Ends
                      </p>

                      <p className="mt-2 break-words text-sm font-bold leading-6 text-gray-900 sm:text-base">
                        {formatDate(event.endDateTime)}
                      </p>
                    </div>
                  </div>
                </section>

                <aside className="min-w-0 rounded-2xl border border-violet-100 bg-gradient-to-br from-violet-50/90 to-white/90 p-4 sm:p-6 md:p-7">
                  <h2 className="text-lg font-extrabold text-gray-900">
                    Event Information
                  </h2>

                  <div className="mt-5 space-y-5 sm:mt-6">
                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                        📍
                      </span>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-500">
                          Venue
                        </p>

                        <p className="mt-1 break-words font-semibold text-gray-900">
                          {event.venue || 'Venue not announced'}
                        </p>

                        {event.city && (
                          <p className="mt-1 break-words text-sm text-gray-600">
                            {event.city}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                        👥
                      </span>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-500">
                          Event Capacity
                        </p>

                        <p className="mt-1 break-words font-semibold text-gray-900">
                          {event.totalCapacity != null
                            ? `${event.totalCapacity} attendees`
                            : 'Not specified'}
                        </p>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-start gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-xl shadow-sm">
                        🎟️
                      </span>

                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-gray-500">
                          Ticket Types
                        </p>

                        <p className="mt-1 break-words font-semibold text-gray-900">
                          {loadingTickets
                            ? 'Loading...'
                            : ticketError
                              ? 'Unavailable'
                              : `${availableTicketCount} available`}
                        </p>
                      </div>
                    </div>
                  </div>

                  <a
                    href="#tickets"
                    className="mt-6 flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-5 py-3.5 text-center font-semibold text-white shadow-md shadow-violet-900/15 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-900 sm:mt-7"
                  >
                    View Tickets
                    <span>↓</span>
                  </a>
                </aside>
              </div>
            </article>

            {/* Ticket Section */}
            <section id="tickets" className="mt-10 scroll-mt-24 sm:mt-14 md:mt-16">
              <div className="flex min-w-0 flex-col items-start justify-between gap-4 sm:flex-row sm:flex-wrap sm:items-end">
                <div className="min-w-0">
                  <span className="inline-flex rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold tracking-widest text-violet-700">
                    BOOK YOUR EXPERIENCE
                  </span>

                  <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                    Available Tickets
                  </h2>

                  <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                    Choose a ticket type and reserve your place.
                  </p>
                </div>

                {!loadingTickets &&
                  !ticketError &&
                  tickets.length > 0 && (
                    <span className="max-w-full break-words rounded-full border border-violet-100 bg-white/80 px-4 py-2 text-xs font-semibold text-violet-700 shadow-sm sm:text-sm">
                      {availableTicketCount} ticket type
                      {availableTicketCount === 1 ? '' : 's'} available
                    </span>
                  )}
              </div>

              {/* Ticket Loading */}
              {loadingTickets && (
                <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
                  {[1, 2].map((item) => (
                    <div
                      key={item}
                      className="animate-pulse rounded-2xl border border-white/70 bg-white/85 p-4 shadow-lg shadow-violet-900/5 sm:p-6"
                    >
                      <div className="h-6 w-40 rounded-lg bg-gray-200" />
                      <div className="mt-4 h-4 w-3/4 rounded-lg bg-gray-100" />
                      <div className="mt-8 h-8 w-28 rounded-lg bg-violet-100" />
                    </div>
                  ))}
                </div>
              )}

              {/* Ticket Error */}
              {!loadingTickets && ticketError && (
                <div className="mt-6 rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg shadow-violet-900/5 sm:mt-7 sm:p-7">
                  <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-red-50 text-2xl">
                      ⚠️
                    </div>

                    <div className="min-w-0">
                      <h3 className="font-bold text-gray-900">
                        Unable to Load Tickets
                      </h3>

                      <p className="mt-2 break-words text-sm leading-6 text-gray-600 sm:text-base">
                        {ticketError}
                      </p>

                      <button
                        type="button"
                        onClick={() =>
                          setTicketRetry((value) => value + 1)
                        }
                        className="mt-4 min-h-12 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-5 py-3 font-semibold text-white transition hover:from-violet-800 hover:to-indigo-900"
                      >
                        Retry Loading Tickets
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {/* No Tickets */}
              {!loadingTickets &&
                !ticketError &&
                tickets.length === 0 && (
                  <div className="mt-6 rounded-2xl border border-white/70 bg-white/90 p-5 text-center shadow-lg shadow-violet-900/5 sm:mt-7 sm:p-8">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-4xl">
                      🎟️
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-gray-900 sm:text-xl">
                      No Tickets Available
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500 sm:text-base">
                      Ticket types have not been added to this event yet.
                    </p>
                  </div>
                )}

              {/* Ticket Cards */}
              {!loadingTickets &&
                !ticketError &&
                tickets.length > 0 && (
                  <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5">
                    {tickets.map((ticket) => {
                      const soldOut =
                        Number(ticket.availableQuantity) <= 0

                      const unavailable =
                        !ticket.active || soldOut

                      return (
                        <article
                          key={ticket.id}
                          className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/90 p-4 shadow-lg shadow-violet-900/5 backdrop-blur transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-900/10 sm:rounded-3xl sm:p-6 md:p-7"
                        >
                          <div className="absolute right-0 top-0 h-32 w-32 rounded-full bg-violet-100/80 opacity-70 blur-2xl transition group-hover:scale-150" />

                          <div className="relative min-w-0">
                            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                              <div className="min-w-0">
                                <h3 className="break-words text-xl font-bold text-gray-900">
                                  {ticket.name}
                                </h3>

                                <p className="mt-3 break-words text-sm leading-6 text-gray-600">
                                  {ticket.description ||
                                    'Enjoy this event with your selected ticket.'}
                                </p>
                              </div>

                              <span
                                className={`shrink-0 self-start rounded-full px-3 py-1.5 text-xs font-bold ${
                                  unavailable
                                    ? 'bg-red-50 text-red-700'
                                    : 'bg-green-50 text-green-700'
                                }`}
                              >
                                {!ticket.active
                                  ? 'Inactive'
                                  : soldOut
                                    ? 'Sold Out'
                                    : 'Available'}
                              </span>
                            </div>

                            <div className="mt-6 flex items-end justify-between gap-3 border-t border-violet-100 pt-5 sm:mt-7">
                              <div className="min-w-0">
                                <p className="break-words text-2xl font-extrabold text-violet-800">
                                  {formatPrice(ticket.price)}
                                </p>

                                <p className="mt-2 break-words text-xs text-gray-500 sm:text-sm">
                                  {Math.max(
                                    0,
                                    Number(ticket.availableQuantity) || 0
                                  )}{' '}
                                  tickets remaining
                                </p>
                              </div>

                              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-2xl transition group-hover:bg-violet-200 sm:h-12 sm:w-12">
                                🎫
                              </span>
                            </div>
                          </div>
                        </article>
                      )
                    })}
                  </div>
                )}
            </section>

            {/* Existing Booking Form */}
            {!loadingTickets &&
              !ticketError &&
              tickets.length > 0 && (
                <section className="mt-10 min-w-0 sm:mt-14 md:mt-16">
                  <div className="mb-5 sm:mb-6">
                    <span className="inline-flex rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold tracking-widest text-violet-700">
                      RESERVE YOUR TICKET
                    </span>

                    <h2 className="mt-4 text-2xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                      Book Your Tickets
                    </h2>

                    <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                      Select your ticket type and quantity to continue.
                    </p>
                  </div>

                  <div className="min-w-0 rounded-2xl border border-white/70 bg-white/80 p-3 shadow-lg shadow-violet-900/5 backdrop-blur sm:rounded-3xl sm:p-5">
                    <BookingForm tickets={tickets} />
                  </div>
                </section>
              )}
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default EventDetails
