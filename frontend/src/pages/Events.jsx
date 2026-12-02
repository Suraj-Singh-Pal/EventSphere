
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getPublishedEvents } from '../services/eventService'

function Events() {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('ALL')
  const [retryKey, setRetryKey] = useState(0)

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true)
      setError('')

      try {
        const response = await getPublishedEvents()
        const eventData = response.data?.data ?? response.data ?? []

        if (!Array.isArray(eventData)) {
          throw new Error('Invalid events response')
        }

        setEvents(eventData)
      } catch (err) {
        setError(
          err.response?.data?.message ||
            'Unable to load events. Please try again.'
        )
      } finally {
        setLoading(false)
      }
    }

    fetchEvents()
  }, [retryKey])

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Date not announced'

    const date = new Date(dateTime)

    if (Number.isNaN(date.getTime())) {
      return 'Date not announced'
    }

    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const categories = [
    ...new Set(events.map((event) => event.category).filter(Boolean)),
  ].sort()

  const search = searchTerm.trim().toLowerCase()

  const filteredEvents = events.filter((event) => {
    const matchesCategory =
      selectedCategory === 'ALL' ||
      event.category === selectedCategory

    const searchableText = [
      event.title,
      event.description,
      event.category,
      event.venue,
      event.city,
      event.organizerName,
    ]
      .filter(Boolean)
      .join(' ')
      .toLowerCase()

    const matchesSearch =
      !search || searchableText.includes(search)

    return matchesCategory && matchesSearch
  })

  const clearFilters = () => {
    setSearchTerm('')
    setSelectedCategory('ALL')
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

  return (
    <div
      className="min-h-screen overflow-x-hidden text-gray-900"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.28), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.22), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.20), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      {/* Page Header */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-800 via-violet-900 to-indigo-950 px-4 py-14 text-center text-white sm:px-6 sm:py-20 md:py-24">
        <div className="pointer-events-none absolute -left-20 top-0 h-72 w-72 rounded-full bg-violet-400/25 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-72 w-72 rounded-full bg-orange-400/25 blur-3xl" />
        <div className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-indigo-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-3xl">
          <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs font-semibold text-violet-100 backdrop-blur sm:px-4 sm:text-sm">
            <span className="h-2 w-2 shrink-0 rounded-full bg-green-400" />
            <span>Discover. Connect. Experience.</span>
          </span>

          <h1 className="mt-6 text-3xl font-black tracking-tight sm:mt-7 sm:text-5xl lg:text-6xl">
            Explore Events
            <span className="mt-1 block bg-gradient-to-r from-orange-200 via-orange-300 to-amber-400 bg-clip-text text-transparent sm:mt-2">
              Create Memories
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-violet-100 sm:mt-6 sm:text-lg sm:leading-8">
            Discover exciting experiences, explore your interests,
            and find your next unforgettable event.
          </p>

          <div className="mt-7 flex flex-wrap justify-center gap-2.5 sm:mt-9 sm:gap-3">
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-violet-100 backdrop-blur sm:px-4 sm:text-sm">
              🎟️ Easy Booking
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-violet-100 backdrop-blur sm:px-4 sm:text-sm">
              ✨ Unique Experiences
            </span>
            <span className="rounded-full border border-white/15 bg-white/10 px-3 py-2 text-xs text-violet-100 backdrop-blur sm:px-4 sm:text-sm">
              📍 Events Near & Far
            </span>
          </div>
        </div>
      </section>

      <main className="mx-auto min-h-[500px] max-w-7xl px-4 py-8 sm:px-6 sm:py-12 md:py-16">
        {/* Search and Filters */}
        <div className="relative rounded-2xl border border-white/70 bg-white/85 p-4 shadow-xl shadow-violet-900/10 backdrop-blur-xl sm:rounded-3xl sm:p-6 md:p-8">
          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between lg:gap-8">
            <div className="min-w-0">
              <span className="inline-flex rounded-full border border-violet-100 bg-violet-50 px-3 py-1.5 text-xs font-bold tracking-widest text-violet-700">
                FIND YOUR EXPERIENCE
              </span>

              <h2 className="mt-4 text-xl font-extrabold tracking-tight text-gray-900 sm:text-3xl">
                Find Your Next Event
              </h2>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Search events by name, category, venue, or city.
              </p>
            </div>

            <div className="grid w-full min-w-0 grid-cols-1 gap-4 sm:grid-cols-2 lg:max-w-2xl">
              <div className="min-w-0">
                <label
                  htmlFor="event-search"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Search Events
                </label>

                <div className="relative">
                  <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-lg text-gray-400">
                    🔍
                  </span>

                  <input
                    id="event-search"
                    type="search"
                    value={searchTerm}
                    onChange={(event) => setSearchTerm(event.target.value)}
                    placeholder="Search events..."
                    className="min-h-12 w-full min-w-0 rounded-xl border border-gray-200 bg-white/80 py-3 pl-11 pr-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 sm:pr-4"
                  />
                </div>
              </div>

              <div className="min-w-0">
                <label
                  htmlFor="event-category"
                  className="mb-2 block text-sm font-semibold text-gray-700"
                >
                  Category
                </label>

                <select
                  id="event-category"
                  value={selectedCategory}
                  onChange={(event) =>
                    setSelectedCategory(event.target.value)
                  }
                  className="min-h-12 w-full min-w-0 cursor-pointer rounded-xl border border-gray-200 bg-white/80 px-3 py-3 text-sm outline-none transition focus:border-violet-500 focus:bg-white focus:ring-4 focus:ring-violet-100 sm:px-4"
                >
                  <option value="ALL">All Categories</option>

                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="mt-5 flex flex-col gap-3 border-t border-violet-100 pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:pt-5">
            <div className="flex min-w-0 items-center gap-2 text-sm text-gray-600">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100 text-violet-700">
                📅
              </span>

              <span>
                {loading
                  ? 'Loading events...'
                  : `${filteredEvents.length} event${filteredEvents.length === 1 ? '' : 's'} found`}
              </span>
            </div>

            {(searchTerm || selectedCategory !== 'ALL') && (
              <button
                type="button"
                onClick={clearFilters}
                className="min-h-10 self-start rounded-lg px-3 py-2 text-sm font-semibold text-violet-700 transition hover:bg-violet-100 hover:text-violet-900 sm:self-auto"
              >
                Clear Filters ✕
              </button>
            )}
          </div>
        </div>

        {/* Loading State */}
        {loading && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="animate-pulse overflow-hidden rounded-2xl border border-white/70 bg-white/85 shadow-lg shadow-violet-900/5 backdrop-blur sm:rounded-3xl"
              >
                <div className="h-40 bg-gradient-to-br from-violet-200 via-indigo-100 to-orange-100 sm:h-48" />

                <div className="p-4 sm:p-6">
                  <div className="h-4 w-24 rounded-full bg-violet-100" />
                  <div className="mt-5 h-6 w-3/4 rounded-lg bg-gray-200" />
                  <div className="mt-4 h-4 rounded-lg bg-gray-100" />
                  <div className="mt-3 h-4 w-2/3 rounded-lg bg-gray-100" />
                  <div className="mt-6 h-10 rounded-lg bg-violet-50" />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Error State */}
        {!loading && error && (
          <div className="mt-8 rounded-2xl border border-white/70 bg-white/90 p-5 text-center shadow-lg shadow-violet-900/5 backdrop-blur sm:mt-10 sm:rounded-3xl sm:p-12">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-3xl sm:h-16 sm:w-16">
              ⚠️
            </div>

            <h3 className="mt-5 text-lg font-bold text-gray-900 sm:text-xl">
              Unable to Load Events
            </h3>

            <p className="mx-auto mt-3 max-w-md break-words text-sm leading-7 text-gray-600 sm:text-base">
              {error}
            </p>

            <button
              type="button"
              onClick={() => setRetryKey((key) => key + 1)}
              className="mt-6 min-h-12 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-6 py-3 font-semibold text-white shadow-md shadow-violet-900/20 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-900"
            >
              Try Again
            </button>
          </div>
        )}

        {/* No Events */}
        {!loading && !error && events.length === 0 && (
          <div className="mt-8 rounded-2xl border border-white/70 bg-white/90 px-5 py-12 text-center shadow-lg shadow-violet-900/5 backdrop-blur sm:mt-10 sm:rounded-3xl sm:px-6 sm:py-16">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-4xl sm:h-20 sm:w-20 sm:text-5xl">
              📅
            </div>

            <h3 className="mt-5 text-xl font-extrabold text-gray-900 sm:mt-6 sm:text-2xl">
              No Published Events
            </h3>

            <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
              There are no published events available right now.
              Please check back later.
            </p>
          </div>
        )}

        {/* No Search Results */}
        {!loading &&
          !error &&
          events.length > 0 &&
          filteredEvents.length === 0 && (
            <div className="mt-8 rounded-2xl border border-white/70 bg-white/90 px-5 py-12 text-center shadow-lg shadow-violet-900/5 backdrop-blur sm:mt-10 sm:rounded-3xl sm:px-6 sm:py-16">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-4xl sm:h-20 sm:w-20 sm:text-5xl">
                🔍
              </div>

              <h3 className="mt-5 text-xl font-extrabold text-gray-900 sm:mt-6 sm:text-2xl">
                No Matching Events
              </h3>

              <p className="mx-auto mt-3 max-w-md text-sm leading-7 text-gray-500 sm:text-base">
                Try another search term or choose a different category.
              </p>

              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 min-h-12 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-6 py-3 font-semibold text-white shadow-md shadow-violet-900/20 transition hover:-translate-y-0.5 hover:from-violet-800 hover:to-indigo-900"
              >
                Clear Filters
              </button>
            </div>
          )}

        {/* Event Cards */}
        {!loading && !error && filteredEvents.length > 0 && (
          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-10 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event.id}
                className="group min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-lg shadow-violet-900/5 backdrop-blur transition duration-300 hover:-translate-y-1.5 hover:border-violet-200 hover:shadow-xl hover:shadow-violet-900/10 sm:rounded-3xl"
              >
                <Link
                  to={`/events/${event.id}`}
                  className="flex h-full min-w-0 flex-col"
                >
                  {/* Event Card Header */}
                  <div className="relative flex h-40 items-center justify-center overflow-hidden bg-gradient-to-br from-violet-200 via-indigo-100 to-orange-100 sm:h-48">
                    <div className="absolute -right-8 -top-8 h-36 w-36 rounded-full bg-orange-300/60 blur-2xl transition duration-500 group-hover:scale-150" />

                    <div className="absolute -bottom-8 -left-8 h-36 w-36 rounded-full bg-violet-400/50 blur-2xl transition duration-500 group-hover:scale-150" />

                    <span className="relative text-6xl drop-shadow-sm transition duration-300 group-hover:scale-110 sm:text-7xl">
                      {getCategoryIcon(event.category)}
                    </span>

                    <span className="absolute left-3 top-3 max-w-[70%] truncate rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-xs font-bold text-violet-700 shadow-sm backdrop-blur sm:left-5 sm:top-5 sm:max-w-[75%] sm:px-3.5">
                      {event.category || 'Event'}
                    </span>

                    <span className="absolute right-3 top-3 rounded-full border border-white/50 bg-white/80 px-3 py-1.5 text-xs font-semibold text-gray-600 backdrop-blur sm:right-5 sm:top-5">
                      Event
                    </span>
                  </div>

                  {/* Event Card Details */}
                  <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-6">
                    <h3 className="line-clamp-2 break-words text-lg font-bold leading-7 text-gray-900 transition group-hover:text-violet-700 sm:text-xl">
                      {event.title}
                    </h3>

                    <p className="mt-3 line-clamp-3 break-words text-sm leading-6 text-gray-600">
                      {event.description || 'Discover more about this event.'}
                    </p>

                    <div className="mt-5 space-y-3 text-sm text-gray-600">
                      <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-violet-100">
                          📅
                        </span>
                        <span className="min-w-0 break-words pt-1.5">
                          {formatDate(event.startDateTime)}
                        </span>
                      </div>

                      <div className="flex min-w-0 items-start gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100">
                          📍
                        </span>
                        <span className="min-w-0 break-words pt-1.5">
                          {[event.venue, event.city]
                            .filter(Boolean)
                            .join(', ') || 'Location not announced'}
                        </span>
                      </div>
                    </div>

                    {event.organizerName && (
                      <p className="mt-5 break-words border-t border-violet-100 pt-4 text-xs text-gray-500">
                        Organized by{' '}
                        <span className="font-semibold text-gray-700">
                          {event.organizerName}
                        </span>
                      </p>
                    )}

                    <div className="mt-6 flex items-center justify-between gap-3 border-t border-violet-100 pt-5">
                      <span className="text-sm font-bold text-violet-700">
                        View Details
                      </span>

                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 text-lg text-violet-700 transition duration-300 group-hover:translate-x-1 group-hover:bg-violet-700 group-hover:text-white">
                        →
                      </span>
                    </div>
                  </div>
                </Link>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default Events
