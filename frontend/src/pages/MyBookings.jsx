
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getMyBookings } from '../services/bookingService'
import RefundRequestForm from '../components/RefundRequestForm'

function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [error, setError] = useState('')
  const [feedback, setFeedback] = useState('')
  const [copiedReference, setCopiedReference] = useState('')
  const [selectedStatus, setSelectedStatus] = useState('ALL')
  const [searchTerm, setSearchTerm] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchBookings = async () => {
      try {
        setError('')
        setFeedback('')

        const response = await getMyBookings()
        const bookingData = response.data?.data ?? response.data

        if (isMounted) {
          setBookings(Array.isArray(bookingData) ? bookingData : [])
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              'Unable to load your bookings. Please try again.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
          setRefreshing(false)
        }
      }
    }

    fetchBookings()

    return () => {
      isMounted = false
    }
  }, [refreshKey])

  const handleRefresh = () => {
    setRefreshing(true)
    setRefreshKey((previousKey) => previousKey + 1)
  }

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Not available'

    const date = new Date(dateTime)

    if (Number.isNaN(date.getTime())) {
      return 'Not available'
    }

    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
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

  const getStatusStyle = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED':
        return 'bg-emerald-100 text-emerald-700 ring-emerald-200'

      case 'PENDING':
        return 'bg-orange-100 text-orange-700 ring-orange-200'

      case 'CANCELLED':
      case 'EXPIRED':
      case 'FAILED':
        return 'bg-red-100 text-red-700 ring-red-200'

      default:
        return 'bg-gray-100 text-gray-700 ring-gray-200'
    }
  }

  const getStatusLabel = (status) => {
    if (!status) return 'UNKNOWN'

    return status.replaceAll('_', ' ')
  }

  const handleCopyReference = async (reference) => {
    if (!reference) {
      setFeedback('Booking reference is not available.')
      return
    }

    try {
      await navigator.clipboard.writeText(reference)
      setCopiedReference(reference)
      setFeedback('Booking reference copied successfully.')

      window.setTimeout(() => {
        setCopiedReference((current) =>
          current === reference ? '' : current
        )
      }, 2000)
    } catch {
      setFeedback(
        'Unable to copy automatically. Please select and copy the reference manually.'
      )
    }
  }

  const filterOptions = [
    { label: 'All', value: 'ALL' },
    { label: 'Confirmed', value: 'CONFIRMED' },
    { label: 'Pending', value: 'PENDING' },
    { label: 'Cancelled', value: 'CANCELLED' },
  ]

  const search = searchTerm.trim().toLowerCase()

  const filteredBookings = bookings.filter((booking) => {
    const status = booking.status?.toUpperCase()

    const matchesStatus =
      selectedStatus === 'ALL' ||
      (selectedStatus === 'CANCELLED'
        ? status === 'CANCELLED' || status === 'EXPIRED'
        : status === selectedStatus)

    const matchesSearch =
      !search ||
      booking.eventTitle?.toLowerCase().includes(search) ||
      booking.bookingReference?.toLowerCase().includes(search) ||
      booking.ticketTypeName?.toLowerCase().includes(search)

    return matchesStatus && matchesSearch
  })

  const getFilterCount = (filterValue) => {
    if (filterValue === 'ALL') {
      return bookings.length
    }

    if (filterValue === 'CANCELLED') {
      return bookings.filter((booking) => {
        const status = booking.status?.toUpperCase()

        return status === 'CANCELLED' || status === 'EXPIRED'
      }).length
    }

    return bookings.filter(
      (booking) => booking.status?.toUpperCase() === filterValue
    ).length
  }

  const clearSearch = () => {
    setSearchTerm('')
    setSelectedStatus('ALL')
  }

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.28), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.22), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.20), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      <main className="mx-auto w-full max-w-5xl min-w-0 flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {/* Page Header */}
        <div className="flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-700 sm:text-sm">
              Your activity
            </p>

            <h1 className="mt-2 break-words text-3xl font-extrabold text-gray-900 sm:text-4xl">
              My Bookings
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
              Keep track of your tickets and event booking details in one place.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!loading && !error && bookings.length > 0 && (
              <div className="rounded-xl border border-white/70 bg-white/75 px-5 py-3 shadow-sm backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Total bookings
                </p>

                <p className="mt-1 text-2xl font-extrabold text-violet-700">
                  {bookings.length}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading || refreshing}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white/80 px-4 py-3 text-sm font-bold text-violet-700 shadow-sm transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span aria-hidden="true">↻</span>
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 rounded-2xl border border-white/70 bg-white/75 p-8 text-center shadow-lg shadow-violet-900/5">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-violet-100 border-t-violet-700" />

            <p className="mt-4 text-sm font-medium text-gray-600">
              Loading your bookings...
            </p>
          </div>
        )}

        {/* Load Error */}
        {!loading && error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50/90 p-5 text-red-700 sm:p-6">
            <h2 className="font-extrabold">Could not load bookings</h2>

            <p className="mt-2 break-words text-sm leading-6">{error}</p>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="mt-5 min-h-11 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60"
            >
              {refreshing ? 'Retrying...' : 'Try Again'}
            </button>
          </div>
        )}

        {/* No Bookings */}
        {!loading && !error && bookings.length === 0 && (
          <div className="mt-10 rounded-2xl border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-900/5 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
              🎟️
            </div>

            <h2 className="mt-5 text-xl font-extrabold text-gray-900">
              No bookings yet
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-600">
              Explore upcoming events and book your first ticket. Your bookings
              will appear here.
            </p>

            <Link
              to="/events"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5"
            >
              Explore Events
            </Link>
          </div>
        )}

        {/* Booking List */}
        {!loading && !error && bookings.length > 0 && (
          <>
            {/* Search */}
            <section className="mt-8">
              <div className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-lg shadow-violet-900/5 backdrop-blur-sm sm:p-5">
                <label
                  htmlFor="booking-search"
                  className="text-sm font-extrabold text-gray-900"
                >
                  Search your bookings
                </label>

                <div className="mt-3 flex min-w-0 flex-col gap-3 sm:flex-row">
                  <div className="relative min-w-0 flex-1">
                    <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                      🔎
                    </span>

                    <input
                      id="booking-search"
                      type="text"
                      value={searchTerm}
                      onChange={(event) => setSearchTerm(event.target.value)}
                      placeholder="Search event, ticket type or reference..."
                      className="w-full min-w-0 rounded-xl border border-violet-100 bg-white/90 py-3 pl-11 pr-4 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
                    />
                  </div>

                  {searchTerm && (
                    <button
                      type="button"
                      onClick={() => setSearchTerm('')}
                      className="min-h-11 rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50"
                    >
                      Clear Search
                    </button>
                  )}
                </div>

                <p className="mt-2 text-xs leading-5 text-gray-500">
                  Search by event name, ticket type or booking reference.
                </p>
              </div>
            </section>

            {/* Status Filters */}
            <section className="mt-5">
              <div className="rounded-2xl border border-white/70 bg-white/75 p-4 shadow-lg shadow-violet-900/5 backdrop-blur-sm sm:p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-extrabold text-gray-900">
                      Filter by Status
                    </h2>

                    <p className="mt-1 text-xs text-gray-500">
                      Showing {filteredBookings.length} of {bookings.length}{' '}
                      bookings
                    </p>
                  </div>

                  {selectedStatus !== 'ALL' && (
                    <button
                      type="button"
                      onClick={() => setSelectedStatus('ALL')}
                      className="text-sm font-bold text-violet-700 transition hover:text-violet-900"
                    >
                      Clear Filter
                    </button>
                  )}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {filterOptions.map((option) => {
                    const isActive = selectedStatus === option.value
                    const count = getFilterCount(option.value)

                    return (
                      <button
                        key={option.value}
                        type="button"
                        onClick={() => setSelectedStatus(option.value)}
                        aria-pressed={isActive}
                        className={`inline-flex min-h-10 items-center gap-2 rounded-xl border px-3 py-2 text-sm font-bold transition sm:px-4 ${
                          isActive
                            ? 'border-violet-700 bg-gradient-to-r from-violet-700 to-indigo-800 text-white shadow-md shadow-violet-700/15'
                            : 'border-violet-100 bg-white/80 text-gray-600 hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700'
                        }`}
                      >
                        {option.label}

                        <span
                          className={`rounded-full px-2 py-0.5 text-xs ${
                            isActive
                              ? 'bg-white/20 text-white'
                              : 'bg-violet-50 text-violet-700'
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </section>

            {/* Copy Feedback */}
            {feedback && (
              <div
                role="status"
                className="mt-5 rounded-xl border border-violet-200 bg-violet-50/90 px-4 py-3 text-sm font-semibold text-violet-800"
              >
                {feedback}
              </div>
            )}

            {/* No Matching Results */}
            {filteredBookings.length === 0 ? (
              <div className="mt-6 rounded-2xl border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-900/5 sm:p-8">
                <div className="text-3xl">🔎</div>

                <h2 className="mt-4 text-lg font-extrabold text-gray-900">
                  No matching bookings
                </h2>

                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Try another search term or change the selected status filter.
                </p>

                <button
                  type="button"
                  onClick={clearSearch}
                  className="mt-5 min-h-11 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-5 py-3 text-sm font-bold text-white transition hover:opacity-90"
                >
                  Clear Search and Filter
                </button>
              </div>
            ) : (
              <div className="mt-6 space-y-6">
                {filteredBookings.map((booking) => (
                  <article
                    key={booking.id}
                    className="min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:shadow-xl"
                  >
                    <div className="h-1.5 bg-gradient-to-r from-violet-700 via-indigo-500 to-orange-400" />

                    <div className="p-5 sm:p-7 lg:p-8">
                      {/* Event and Status */}
                      <div className="flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-start">
                        <div className="min-w-0">
                          <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                            Event booking
                          </p>

                          <h2 className="mt-2 break-words text-xl font-extrabold text-gray-900 sm:text-2xl">
                            {booking.eventTitle || 'Event Booking'}
                          </h2>

                          <div className="mt-3 inline-flex max-w-full items-center gap-2 rounded-lg bg-violet-50 px-3 py-2 text-sm font-semibold text-violet-800">
                            <span aria-hidden="true">🎫</span>
                            <span className="break-words">
                              {booking.ticketTypeName || 'Ticket type unavailable'}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(
                            booking.status
                          )}`}
                        >
                          {getStatusLabel(booking.status)}
                        </span>
                      </div>

                      {/* Booking Reference */}
                      <div className="mt-7 rounded-xl border border-dashed border-violet-200 bg-violet-50/60 p-4">
                        <div className="flex min-w-0 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                          <div className="min-w-0">
                            <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                              Booking Reference
                            </p>

                            <p className="mt-2 break-all font-mono text-sm font-bold text-gray-800">
                              {booking.bookingReference || 'Not available'}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() =>
                              handleCopyReference(booking.bookingReference)
                            }
                            disabled={!booking.bookingReference}
                            className="min-h-10 w-fit shrink-0 rounded-lg border border-violet-200 bg-white px-4 py-2 text-sm font-bold text-violet-700 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-50"
                          >
                            {copiedReference === booking.bookingReference
                              ? 'Copied!'
                              : 'Copy Reference'}
                          </button>
                        </div>
                      </div>

                      {/* Booking Details */}
                      <div className="mt-6 grid gap-5 border-t border-violet-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Tickets
                          </p>

                          <p className="mt-2 text-base font-bold text-gray-900">
                            {booking.quantity ?? 0} ticket(s)
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Total Amount
                          </p>

                          <p className="mt-2 break-words text-xl font-extrabold text-violet-700">
                            {formatPrice(booking.totalAmount)}
                          </p>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                            Booking Date
                          </p>

                          <p className="mt-2 text-sm font-semibold leading-6 text-gray-800">
                            {formatDate(booking.createdAt)}
                          </p>
                        </div>
                      </div>

                      {/* Refund Request - confirmed bookings only */}
                      {booking.status?.toUpperCase() === 'CONFIRMED' && (
                        <RefundRequestForm
                          bookingId={booking.id}
                          onSuccess={handleRefresh}
                        />
                      )}
                    </div>
                  </article>
                ))}
              </div>
            )}
          </>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default MyBookings
