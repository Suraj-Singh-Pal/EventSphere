
import { useCallback, useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'
import { getMyBookings } from '../services/bookingService'

function Dashboard() {
  const { user } = useAuth()

  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const fetchBookings = useCallback(async (isRefresh = false) => {
    try {
      if (isRefresh) {
        setRefreshing(true)
      } else {
        setLoading(true)
      }

      setError('')

      const response = await getMyBookings()
      const bookingData = response.data?.data ?? response.data

      setBookings(Array.isArray(bookingData) ? bookingData : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load your booking summary.'
      )
    } finally {
      setLoading(false)
      setRefreshing(false)
    }
  }, [])

  useEffect(() => {
    fetchBookings()
  }, [fetchBookings])

  const totalBookings = bookings.length

  const confirmedBookings = bookings.filter(
    (booking) => booking.status?.toUpperCase() === 'CONFIRMED'
  ).length

  const pendingBookings = bookings.filter(
    (booking) => booking.status?.toUpperCase() === 'PENDING'
  ).length

  const totalAmount = bookings.reduce((total, booking) => {
    return total + Number(booking.totalAmount || 0)
  }, 0)

  const recentBookings = [...bookings]
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 3)

  const summaryCards = [
    {
      title: 'Total Bookings',
      value: totalBookings,
      icon: '🎟️',
      color: 'bg-violet-100 text-violet-700',
      accent: 'border-violet-100',
    },
    {
      title: 'Confirmed Bookings',
      value: confirmedBookings,
      icon: '✅',
      color: 'bg-emerald-100 text-emerald-700',
      accent: 'border-emerald-100',
    },
    {
      title: 'Pending Bookings',
      value: pendingBookings,
      icon: '⏳',
      color: 'bg-orange-100 text-orange-700',
      accent: 'border-orange-100',
    },
    {
      title: 'Total Amount Booked',
      value: `₹${totalAmount.toLocaleString('en-IN')}`,
      icon: '💰',
      color: 'bg-indigo-100 text-indigo-700',
      accent: 'border-indigo-100',
    },
  ]

  const formatDate = (dateValue) => {
    if (!dateValue) return 'Date unavailable'

    const date = new Date(dateValue)

    if (Number.isNaN(date.getTime())) {
      return 'Date unavailable'
    }

    return date.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    })
  }

  const formatAmount = (amount) => {
    return `₹${Number(amount || 0).toLocaleString('en-IN')}`
  }

  const getStatusStyle = (status) => {
    switch (status?.toUpperCase()) {
      case 'CONFIRMED':
        return 'bg-emerald-100 text-emerald-700'
      case 'PENDING':
        return 'bg-orange-100 text-orange-700'
      case 'CANCELLED':
        return 'bg-red-100 text-red-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const accountName = user?.name || 'User'
  const accountEmail = user?.email || 'Email not available'
  const accountRole = user?.role

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.28), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.22), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.20), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      <main className="mx-auto w-full max-w-7xl min-w-0 flex-1 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Welcome section */}
        <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-indigo-800 to-violet-950 p-6 text-white shadow-xl shadow-violet-900/15 sm:p-8 lg:p-10">
          <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-2xl" />
          <div className="absolute -bottom-24 right-32 h-48 w-48 rounded-full bg-violet-400/20 blur-2xl" />
          <div className="absolute right-1/3 top-1/2 h-40 w-40 rounded-full bg-indigo-400/20 blur-3xl" />

          <div className="relative flex min-w-0 flex-wrap items-center justify-between gap-6">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-200 sm:text-sm">
                EventSphere Dashboard
              </p>

              <h1 className="mt-3 break-words text-2xl font-extrabold sm:text-3xl lg:text-4xl">
                Welcome, {accountName}!
              </h1>

              <p className="mt-3 max-w-xl text-sm leading-6 text-violet-100 sm:text-base">
                Manage your bookings, track your tickets, and discover
                your next unforgettable event.
              </p>
            </div>

            <button
              type="button"
              onClick={() => fetchBookings(true)}
              disabled={loading || refreshing}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-white/20 bg-white/10 px-5 py-3 text-sm font-bold text-white shadow-md backdrop-blur-sm transition hover:bg-white/20 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span className={refreshing ? 'animate-spin' : ''}>
                ↻
              </span>
              {refreshing ? 'Refreshing...' : 'Refresh Dashboard'}
            </button>
          </div>
        </section>

        {/* Booking Summary */}
        <section className="mt-8 sm:mt-10">
          <div>
            <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
              Booking Summary
            </h2>

            <p className="mt-2 text-sm leading-6 text-gray-600">
              A quick overview of your event bookings.
            </p>
          </div>

          {loading ? (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {[1, 2, 3, 4].map((item) => (
                <div
                  key={item}
                  className="animate-pulse rounded-2xl border border-white/70 bg-white/70 p-6 shadow-sm"
                >
                  <div className="h-12 w-12 rounded-xl bg-violet-100" />
                  <div className="mt-5 h-4 w-28 rounded bg-violet-100" />
                  <div className="mt-3 h-8 w-20 rounded bg-violet-100" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/90 p-5 sm:p-6">
              <p className="font-bold text-red-700">
                Could not load your booking summary.
              </p>

              <p className="mt-2 break-words text-sm leading-6 text-red-600">
                {error}
              </p>

              <button
                type="button"
                onClick={() => fetchBookings(true)}
                disabled={refreshing}
                className="mt-4 min-h-11 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-red-700 disabled:opacity-60"
              >
                {refreshing ? 'Trying again...' : 'Try Again'}
              </button>
            </div>
          ) : (
            <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {summaryCards.map((card) => (
                <div
                  key={card.title}
                  className={`min-w-0 rounded-2xl border ${card.accent} bg-white/75 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-6`}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className={`flex h-12 w-12 items-center justify-center rounded-xl text-2xl ${card.color}`}
                    >
                      {card.icon}
                    </span>
                  </div>

                  <p className="mt-5 text-sm font-semibold text-gray-600">
                    {card.title}
                  </p>

                  <p className="mt-2 break-words text-2xl font-extrabold text-gray-900">
                    {card.value}
                  </p>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Recent Bookings */}
        <section className="mt-10 sm:mt-12">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
                Recent Bookings
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Your three most recent bookings.
              </p>
            </div>

            <Link
              to="/my-bookings"
              className="inline-flex min-h-11 items-center gap-2 rounded-xl border border-violet-200 bg-white/70 px-4 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-100"
            >
              View All Bookings
              <span>→</span>
            </Link>
          </div>

          {loading ? (
            <div className="mt-6 rounded-2xl border border-white/70 bg-white/70 p-6 shadow-sm">
              <div className="animate-pulse space-y-4">
                <div className="h-5 w-48 rounded bg-violet-100" />
                <div className="h-4 w-32 rounded bg-violet-100" />
                <div className="h-16 rounded bg-violet-50" />
              </div>
            </div>
          ) : error ? (
            <div className="mt-6 rounded-2xl border border-red-200 bg-red-50/90 p-5">
              <p className="text-sm leading-6 text-red-700">
                Recent bookings could not be loaded. Please refresh the
                dashboard and try again.
              </p>
            </div>
          ) : recentBookings.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-900/5 sm:p-10">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
                🎟️
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-gray-900">
                No bookings yet
              </h3>

              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-600">
                Your bookings will appear here once you reserve tickets
                for an event.
              </p>

              <Link
                to="/events"
                className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5"
              >
                Explore Events
              </Link>
            </div>
          ) : (
            <div className="mt-6 space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="min-w-0 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:shadow-xl sm:p-6"
                >
                  <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <h3 className="break-words text-lg font-extrabold text-gray-900">
                        {booking.eventTitle || 'Event Booking'}
                      </h3>

                      <p className="mt-2 text-xs font-semibold text-gray-500">
                        Booking Reference
                      </p>

                      <p className="mt-1 break-all font-mono text-sm font-bold text-violet-700">
                        {booking.bookingReference || 'Not available'}
                      </p>
                    </div>

                    <span
                      className={`w-fit rounded-full px-3 py-1.5 text-xs font-bold ${getStatusStyle(
                        booking.status
                      )}`}
                    >
                      {booking.status || 'UNKNOWN'}
                    </span>
                  </div>

                  <div className="mt-5 grid gap-4 border-t border-violet-100 pt-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs font-semibold text-gray-500">
                        Booking Date
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {formatDate(booking.createdAt)}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-gray-500">
                        Tickets
                      </p>

                      <p className="mt-1 text-sm font-bold text-gray-800">
                        {booking.quantity ?? 0}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-semibold text-gray-500">
                        Total Amount
                      </p>

                      <p className="mt-1 text-sm font-extrabold text-gray-900">
                        {formatAmount(booking.totalAmount)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Quick Actions */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
            Quick Actions
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Quickly access the most important sections.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              to="/events"
              className="group min-w-0 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-violet-200 hover:shadow-xl sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-violet-100 text-2xl">
                  🎫
                </span>

                <span className="text-xl text-gray-400 transition group-hover:translate-x-1 group-hover:text-violet-700">
                  →
                </span>
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-gray-900">
                Explore Events
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                Discover upcoming events and book your tickets.
              </p>
            </Link>

            <Link
              to="/my-bookings"
              className="group min-w-0 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-xl sm:p-6"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-100 text-2xl">
                  📋
                </span>

                <span className="text-xl text-gray-400 transition group-hover:translate-x-1 group-hover:text-orange-700">
                  →
                </span>
              </div>

              <h3 className="mt-5 text-lg font-extrabold text-gray-900">
                My Bookings
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-600">
                View your booking details and ticket status.
              </p>
            </Link>
          </div>
        </section>

        {/* Account Overview */}
        <section className="mt-10 sm:mt-12">
          <h2 className="text-xl font-extrabold text-gray-900 sm:text-2xl">
            Account Overview
          </h2>

          <p className="mt-2 text-sm leading-6 text-gray-600">
            Your EventSphere account information.
          </p>

          <div className="mt-6 rounded-2xl border border-white/70 bg-white/75 p-5 shadow-lg shadow-violet-900/5 backdrop-blur-sm sm:p-8">
            <div className="flex min-w-0 flex-col gap-5 sm:flex-row sm:items-center">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-violet-700 to-indigo-800 text-2xl font-extrabold text-white shadow-lg shadow-violet-700/20">
                {accountName.charAt(0).toUpperCase()}
              </div>

              <div className="min-w-0 flex-1">
                <h3 className="break-words text-lg font-extrabold text-gray-900">
                  {accountName}
                </h3>

                <p className="mt-1 break-all text-sm text-gray-600">
                  {accountEmail}
                </p>

                {accountRole && (
                  <span className="mt-3 inline-flex rounded-full bg-violet-100 px-3 py-1 text-xs font-bold text-violet-700">
                    {accountRole}
                  </span>
                )}
              </div>

              <Link
                to="/my-bookings"
                className="inline-flex min-h-11 w-fit items-center justify-center rounded-xl border border-violet-200 bg-white/80 px-4 py-2.5 text-sm font-bold text-violet-700 transition hover:bg-violet-50"
              >
                View My Bookings
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Dashboard
