
import { useCallback, useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  createEvent,
  getMyEvents,
  updateEvent,
} from '../services/eventService'

const initialForm = {
  title: '',
  description: '',
  category: '',
  venue: '',
  city: '',
  startDateTime: '',
  endDateTime: '',
  totalCapacity: '',
}

function formatDateTimeLocal(value) {
  if (!value) return ''

  // Backend LocalDateTime usually returns:
  // 2026-12-20T10:00:00
  // datetime-local needs: 2026-12-20T10:00
  return value.slice(0, 16)
}

function CreateEvent() {
  const navigate = useNavigate()
  const { eventId } = useParams()

  const isEditMode = Boolean(eventId)

  const [formData, setFormData] = useState(initialForm)
  const [loading, setLoading] = useState(false)
  const [loadingEvent, setLoadingEvent] = useState(isEditMode)
  const [error, setError] = useState('')

  const loadEvent = useCallback(async () => {
    if (!isEditMode) return

    try {
      setLoadingEvent(true)
      setError('')

      const response = await getMyEvents()
      const events = response.data?.data

      const existingEvent = Array.isArray(events)
        ? events.find(
            (event) => String(event.id) === String(eventId)
          )
        : null

      if (!existingEvent) {
        setError(
          'Event not found. Please check your event list.'
        )
        return
      }

      setFormData({
        title: existingEvent.title || '',
        description: existingEvent.description || '',
        category: existingEvent.category || '',
        venue: existingEvent.venue || '',
        city: existingEvent.city || '',
        startDateTime: formatDateTimeLocal(
          existingEvent.startDateTime
        ),
        endDateTime: formatDateTimeLocal(
          existingEvent.endDateTime
        ),
        totalCapacity: String(
          existingEvent.totalCapacity ?? ''
        ),
      })
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to load event details.'
      )
    } finally {
      setLoadingEvent(false)
    }
  }, [eventId, isEditMode])

  useEffect(() => {
    loadEvent()
  }, [loadEvent])

  const handleChange = (event) => {
    const { name, value } = event.target

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }))
  }

  const handleSubmit = async (event) => {
    event.preventDefault()
    setError('')

    if (
      new Date(formData.endDateTime) <=
      new Date(formData.startDateTime)
    ) {
      setError(
        'Event end date and time must be after the start.'
      )
      return
    }

    const eventData = {
      ...formData,
      totalCapacity: Number(formData.totalCapacity),
    }

    try {
      setLoading(true)

      if (isEditMode) {
        await updateEvent(eventId, eventData)
      } else {
        await createEvent(eventData)
      }

      navigate('/organizer/my-events')
    } catch (err) {
      setError(
        err.response?.data?.message ||
          `Unable to ${isEditMode ? 'update' : 'create'} event. Please check your details.`
      )
    } finally {
      setLoading(false)
    }
  }

  const inputClass =
    'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-800 outline-none transition placeholder:text-gray-400 focus:border-violet-400 focus:ring-4 focus:ring-violet-100'

  const labelClass =
    'mb-2 block text-sm font-semibold text-gray-700'

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-50 via-white to-orange-50">
      <Navbar />

      <main className="mx-auto w-full max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-wider text-violet-600">
            Organizer Dashboard
          </p>

          <h1 className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            {isEditMode ? 'Edit Event' : 'Create an Event'}
          </h1>

          <p className="mt-3 text-sm leading-6 text-gray-600 sm:text-base">
            {isEditMode
              ? 'Update your event details and save your changes.'
              : 'Add your event details and create an event for attendees to discover.'}
          </p>
        </div>

        {loadingEvent ? (
          <div className="rounded-2xl border border-white/70 bg-white/85 p-8 text-center shadow-sm">
            <p className="text-sm font-medium text-gray-500">
              Loading event details...
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-2xl border border-white/70 bg-white/85 p-5 shadow-sm sm:p-8"
          >
            {error && (
              <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
                {error}
              </div>
            )}

            <div>
              <label htmlFor="title" className={labelClass}>
                Event Title
              </label>
              <input
                id="title"
                name="title"
                type="text"
                maxLength={200}
                required
                value={formData.title}
                onChange={handleChange}
                placeholder="Enter event title"
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="description" className={labelClass}>
                Description
              </label>
              <textarea
                id="description"
                name="description"
                required
                rows={5}
                value={formData.description}
                onChange={handleChange}
                placeholder="Describe your event..."
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div>
                <label htmlFor="category" className={labelClass}>
                  Category
                </label>
                <input
                  id="category"
                  name="category"
                  type="text"
                  maxLength={100}
                  required
                  value={formData.category}
                  onChange={handleChange}
                  placeholder="e.g. Technology"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="totalCapacity"
                  className={labelClass}
                >
                  Total Capacity
                </label>
                <input
                  id="totalCapacity"
                  name="totalCapacity"
                  type="number"
                  min="1"
                  step="1"
                  required
                  value={formData.totalCapacity}
                  onChange={handleChange}
                  placeholder="e.g. 100"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="venue" className={labelClass}>
                  Venue
                </label>
                <input
                  id="venue"
                  name="venue"
                  type="text"
                  maxLength={200}
                  required
                  value={formData.venue}
                  onChange={handleChange}
                  placeholder="Enter venue"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="city" className={labelClass}>
                  City
                </label>
                <input
                  id="city"
                  name="city"
                  type="text"
                  maxLength={100}
                  required
                  value={formData.city}
                  onChange={handleChange}
                  placeholder="Enter city"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="startDateTime"
                  className={labelClass}
                >
                  Start Date & Time
                </label>
                <input
                  id="startDateTime"
                  name="startDateTime"
                  type="datetime-local"
                  required
                  value={formData.startDateTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="endDateTime"
                  className={labelClass}
                >
                  End Date & Time
                </label>
                <input
                  id="endDateTime"
                  name="endDateTime"
                  type="datetime-local"
                  required
                  value={formData.endDateTime}
                  onChange={handleChange}
                  className={inputClass}
                />
              </div>
            </div>

            <div className="flex flex-col-reverse gap-3 border-t border-gray-100 pt-6 sm:flex-row sm:justify-end">
              <button
                type="button"
                onClick={() => navigate('/organizer/my-events')}
                disabled={loading}
                className="rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-50 disabled:opacity-60"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={loading}
                className="rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:from-violet-700 hover:to-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading
                  ? isEditMode
                    ? 'Saving Changes...'
                    : 'Creating Event...'
                  : isEditMode
                    ? 'Save Changes'
                    : 'Create Event'}
              </button>
            </div>
          </form>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default CreateEvent
