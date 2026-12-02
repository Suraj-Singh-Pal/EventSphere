
import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  getAllAdminEvents,
  cancelAdminEvent,
} from '../services/adminService'

function AdminEvents() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [cancellingId, setCancellingId] = useState(null)

  const fetchEvents = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getAllAdminEvents()
      setEvents(response.data.data || [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to load events. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchEvents()
  }, [])

  const handleCancelEvent = async (eventId, eventTitle) => {
    const confirmed = window.confirm(
      `Are you sure you want to cancel "${eventTitle}"?`,
    )

    if (!confirmed) return

    try {
      setCancellingId(eventId)
      setError('')
      setSuccess('')

      await cancelAdminEvent(eventId)

      setSuccess('Event cancelled successfully.')
      await fetchEvents()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to cancel event. Please try again.',
      )
    } finally {
      setCancellingId(null)
    }
  }

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Not available'

    return new Date(dateTime).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'PUBLISHED':
        return 'bg-green-100 text-green-700'
      case 'CANCELLED':
        return 'bg-red-100 text-red-700'
      case 'DRAFT':
        return 'bg-yellow-100 text-yellow-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
              Administration
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Event Moderation
            </h1>

            <p className="mt-2 text-gray-600">
              View and manage all events on EventSphere.
            </p>
          </div>

          <button
            onClick={fetchEvents}
            disabled={loading}
            className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Refreshing...' : 'Refresh Events'}
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            {success}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Events</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {events.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Published Events</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {events.filter((event) => event.status === 'PUBLISHED').length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Cancelled Events</p>
            <p className="mt-2 text-3xl font-bold text-red-600">
              {events.filter((event) => event.status === 'CANCELLED').length}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Loading events...
            </div>
          ) : events.length === 0 ? (
            <div className="py-16 text-center">
              <h2 className="text-xl font-semibold text-gray-800">
                No events found
              </h2>
              <p className="mt-2 text-gray-500">
                Events created on the platform will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {events.map((event) => (
                <div
                  key={event.id}
                  className="p-5 transition hover:bg-gray-50 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-bold text-gray-900">
                          {event.title}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            event.status,
                          )}`}
                        >
                          {event.status}
                        </span>
                      </div>

                      <div className="grid grid-cols-1 gap-3 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
                        <p>
                          <span className="font-medium text-gray-800">
                            Category:
                          </span>{' '}
                          {event.category || 'Not specified'}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Venue:
                          </span>{' '}
                          {event.venue}, {event.city}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Capacity:
                          </span>{' '}
                          {event.totalCapacity}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Starts:
                          </span>{' '}
                          {formatDate(event.startDateTime)}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Ends:
                          </span>{' '}
                          {formatDate(event.endDateTime)}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Created:
                          </span>{' '}
                          {formatDate(event.createdAt)}
                        </p>
                      </div>

                      <div className="mt-4 rounded-xl bg-gray-50 p-3 text-sm">
                        <p className="font-semibold text-gray-800">
                          Organizer: {event.organizerName}
                        </p>
                        <p className="mt-1 break-all text-gray-500">
                          {event.organizerEmail}
                        </p>
                        <p className="mt-1 text-gray-500">
                          Organizer ID: {event.organizerId}
                        </p>
                      </div>
                    </div>

                    {event.status !== 'CANCELLED' && (
                      <button
                        onClick={() =>
                          handleCancelEvent(event.id, event.title)
                        }
                        disabled={cancellingId === event.id}
                        className="shrink-0 rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {cancellingId === event.id
                          ? 'Cancelling...'
                          : 'Cancel Event'}
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminEvents
