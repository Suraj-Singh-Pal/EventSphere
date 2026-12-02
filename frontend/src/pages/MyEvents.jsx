
import { useCallback, useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  getMyEvents,
  publishEvent,
  cancelEvent,
} from '../services/eventService'

function MyEvents() {
  const navigate = useNavigate()

  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [actionLoading, setActionLoading] = useState(null)
  const [success, setSuccess] = useState('')

  const loadEvents = useCallback(async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getMyEvents()
      const data = response.data?.data

      setEvents(Array.isArray(data) ? data : [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load your events.'
      )
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    loadEvents()
  }, [loadEvents])

  const handlePublish = async (eventId) => {
    try {
      setActionLoading(eventId)
      setError('')
      setSuccess('')

      await publishEvent(eventId)

      setSuccess('Event published successfully.')
      await loadEvents()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to publish this event.'
      )
    } finally {
      setActionLoading(null)
    }
  }

  const handleCancel = async (eventId) => {
    const confirmed = window.confirm(
      'Are you sure you want to cancel this event?'
    )

    if (!confirmed) return

    try {
      setActionLoading(eventId)
      setError('')
      setSuccess('')

      await cancelEvent(eventId)

      setSuccess('Event cancelled successfully.')
      await loadEvents()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to cancel this event.'
      )
    } finally {
      setActionLoading(null)
    }
  }

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Date not available'

    return new Date(dateTime).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const getStatusStyle = (status) => {
    if (status === 'PUBLISHED') {
      return 'bg-emerald-100 text-emerald-700'
    }

    if (status === 'CANCELLED') {
      return 'bg-red-100 text-red-700'
    }

    return 'bg-amber-100 text-amber-700'
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-orange-50">
      <Navbar />

      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Heading */}
        <div className="mb-8 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
              Organizer Dashboard
            </p>

            <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              My Events
            </h1>

            <p className="mt-3 max-w-2xl text-sm leading-6 text-gray-600 sm:text-base">
              Manage your events, publish upcoming events, and
              keep track of their current status.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate('/organizer/create-event')}
            className="shrink-0 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-violet-700 hover:to-indigo-700"
          >
            + Create Event
          </button>
        </div>

        {/* Success Message */}
        {success && (
          <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-700">
            {success}
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
            {error}
          </div>
        )}

        {/* Events */}
        {loading ? (
          <div className="rounded-2xl border border-white/70 bg-white/80 p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Loading your events...
            </p>
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-2xl border border-white/70 bg-white/80 px-5 py-12 text-center shadow-sm">
            <h2 className="text-xl font-semibold text-gray-900">
              No events yet
            </h2>

            <p className="mt-2 text-sm text-gray-600">
              Create your first event using the button above.
            </p>

            <button
              type="button"
              onClick={() => navigate('/organizer/create-event')}
              className="mt-5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:from-violet-700 hover:to-indigo-700"
            >
              Create Your First Event
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {events.map((event) => (
              <article
                key={event.id}
                className="flex flex-col rounded-2xl border border-white/70 bg-white/85 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="flex items-start justify-between gap-3">
                  <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
                    {event.category || 'Event'}
                  </span>

                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(event.status)}`}
                  >
                    {event.status || 'UNKNOWN'}
                  </span>
                </div>

                <h2 className="mt-4 text-xl font-bold text-gray-900">
                  {event.title}
                </h2>

                <p className="mt-2 line-clamp-3 text-sm leading-6 text-gray-600">
                  {event.description || 'No description available.'}
                </p>

                <div className="mt-4 space-y-3 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold text-gray-800">
                      Venue:
                    </span>{' '}
                    {event.venue || 'Not specified'}
                  </p>

                  <p>
                    <span className="font-semibold text-gray-800">
                      City:
                    </span>{' '}
                    {event.city || 'Not specified'}
                  </p>

                  {/* Event Start and End Date */}
                  <div className="rounded-xl bg-violet-50/70 p-3">
                    <p className="text-xs font-semibold uppercase tracking-wide text-violet-600">
                      Starts
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(event.startDateTime)}
                    </p>

                    <p className="mt-3 text-xs font-semibold uppercase tracking-wide text-violet-600">
                      Ends
                    </p>

                    <p className="mt-1 text-sm font-medium text-gray-800">
                      {formatDate(event.endDateTime)}
                    </p>
                  </div>

                  <p>
                    <span className="font-semibold text-gray-800">
                      Capacity:
                    </span>{' '}
                    {event.totalCapacity ?? 'Not specified'}
                  </p>
                </div>

                {/* Event Actions */}
                <div className="mt-auto flex flex-wrap gap-3 pt-6">
                  {event.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() =>
                        navigate(
                          `/organizer/events/${event.id}/edit`
                        )
                      }
                      disabled={actionLoading !== null}
                      className="flex-1 rounded-xl border border-violet-200 bg-white px-4 py-2.5 text-sm font-semibold text-violet-700 transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Edit
                    </button>
                  )}

                  {event.status !== 'PUBLISHED' &&
                    event.status !== 'CANCELLED' && (
                      <button
                        type="button"
                        onClick={() => handlePublish(event.id)}
                        disabled={actionLoading !== null}
                        className="flex-1 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                      >
                        {actionLoading === event.id
                          ? 'Please wait...'
                          : 'Publish'}
                      </button>
                    )}

                  {event.status !== 'CANCELLED' && (
                    <button
                      type="button"
                      onClick={() => handleCancel(event.id)}
                      disabled={actionLoading !== null}
                      className="flex-1 rounded-xl border border-red-200 bg-white px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      Cancel Event
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Refresh Button */}
        {!loading && (
          <div className="mt-6 text-right">
            <button
              type="button"
              onClick={loadEvents}
              className="rounded-xl border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-50"
            >
              Refresh Events
            </button>
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default MyEvents
