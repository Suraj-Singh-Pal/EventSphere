
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Home() {
  const features = [
    {
      icon: '🔎',
      title: 'Discover Events',
      description:
        'Explore technology, music, business, and other exciting events in one place.',
    },
    {
      icon: '🎟️',
      title: 'Easy Ticket Booking',
      description:
        'Choose your ticket type and book your event tickets through a simple process.',
    },
    {
      icon: '📋',
      title: 'Manage Bookings',
      description:
        'View your booking details, ticket quantity, payment status, and booking reference.',
    },
  ]

  const categories = [
    {
      icon: '💻',
      title: 'Technology',
      description: 'Conferences, workshops, and tech meetups.',
      color: 'from-blue-500/20 to-cyan-500/20',
    },
    {
      icon: '🎵',
      title: 'Music & Entertainment',
      description: 'Concerts, festivals, and live experiences.',
      color: 'from-pink-500/20 to-orange-500/20',
    },
    {
      icon: '🚀',
      title: 'Business & Startups',
      description: 'Networking events and startup gatherings.',
      color: 'from-violet-500/20 to-indigo-500/20',
    },
  ]

  return (
    <div
      className="min-h-screen overflow-hidden text-gray-900"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.34), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.25), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.24), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      <main>
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-gradient-to-br from-violet-200/80 via-indigo-100/75 to-orange-200/70">
          <div className="pointer-events-none absolute -left-32 top-20 h-80 w-80 rounded-full bg-violet-500/35 blur-3xl" />

          <div className="pointer-events-none absolute -right-32 bottom-0 h-96 w-96 rounded-full bg-orange-400/35 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-14 md:py-20 lg:gap-20 lg:py-28">
            <div className="min-w-0">
              <span className="inline-flex max-w-full items-center gap-2 rounded-full border border-violet-200 bg-white/85 px-3 py-2 text-xs font-semibold text-violet-700 shadow-md backdrop-blur sm:px-4 sm:text-sm">
                <span className="h-2 w-2 shrink-0 animate-pulse rounded-full bg-green-500" />
                <span>Your events, all in one place</span>
              </span>

              <h1 className="mt-6 text-3xl font-black leading-tight tracking-tight sm:mt-7 sm:text-5xl lg:text-6xl">
                Find Events.
                <span className="mt-1 block bg-gradient-to-r from-violet-800 to-indigo-700 bg-clip-text text-transparent sm:mt-2">
                  Create Memories.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-7 text-gray-700 sm:mt-6 sm:text-lg sm:leading-8">
                Discover exciting events, book your tickets, and manage
                your bookings with EventSphere — your event management
                platform.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:flex-wrap sm:gap-4">
                <Link
                  to="/events"
                  className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-violet-800 px-6 py-3.5 text-center font-semibold text-white shadow-lg shadow-violet-400/40 transition duration-300 hover:-translate-y-1 hover:bg-violet-900 hover:shadow-xl sm:w-auto sm:px-7"
                >
                  Explore Events
                  <span className="transition group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <a
                  href="#how-it-works"
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white/85 px-6 py-3.5 text-center font-semibold text-gray-800 transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:bg-white sm:w-auto sm:px-7"
                >
                  How It Works
                  <span className="text-violet-800">↓</span>
                </a>
              </div>

              <div className="mt-9 grid grid-cols-3 gap-2 border-t border-violet-300/70 pt-6 sm:mt-12 sm:gap-4 sm:pt-8">
                <div className="min-w-0">
                  <p className="text-base font-extrabold text-gray-900 sm:text-2xl">
                    Simple
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                    Event Discovery
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-base font-extrabold text-gray-900 sm:text-2xl">
                    Easy
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                    Ticket Booking
                  </p>
                </div>

                <div className="min-w-0">
                  <p className="text-base font-extrabold text-gray-900 sm:text-2xl">
                    Organized
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                    Booking Management
                  </p>
                </div>
              </div>
            </div>

            {/* Hero Illustration */}
            <div className="relative mx-auto w-full min-w-0 max-w-lg">
              <div className="absolute -right-4 -top-4 h-32 w-32 rounded-full bg-orange-300/70 blur-3xl sm:-right-8 sm:-top-8 sm:h-40 sm:w-40" />

              <div className="absolute -bottom-4 -left-4 h-32 w-32 rounded-full bg-violet-400/70 blur-3xl sm:-bottom-8 sm:-left-8 sm:h-40 sm:w-40" />

              <div className="relative rounded-2xl border border-white/80 bg-white/85 p-2.5 shadow-2xl shadow-violet-400/40 backdrop-blur sm:rounded-3xl sm:p-4 md:p-6">
                <div className="overflow-hidden rounded-xl bg-gradient-to-br from-violet-700 via-violet-800 to-indigo-950 p-5 text-white sm:rounded-2xl sm:p-8 md:p-10">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-bold tracking-[0.15em] text-violet-200 sm:text-sm sm:tracking-[0.2em]">
                      EVENTSPHERE
                    </span>

                    <span className="shrink-0 rounded-full border border-white/10 bg-white/15 px-3 py-1 text-xs font-medium">
                      Discover
                    </span>
                  </div>

                  <div className="py-7 text-center sm:py-10">
                    <div className="inline-flex h-20 w-20 items-center justify-center rounded-full bg-white/10 text-5xl shadow-inner ring-1 ring-white/10 sm:h-28 sm:w-28 sm:text-7xl md:h-32 md:w-32 md:text-8xl">
                      🎉
                    </div>

                    <h2 className="mt-5 text-2xl font-extrabold sm:mt-6 sm:text-4xl">
                      Your Next
                      <span className="mt-1 block text-orange-300">
                        Experience
                      </span>
                    </h2>

                    <p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-violet-100 sm:mt-4">
                      Find something exciting. Book your ticket.
                      Make memories.
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-2 border-t border-white/20 pt-4 sm:pt-5">
                    <span className="text-xs text-violet-200 sm:text-sm">
                      Discover something new
                    </span>
                    <span className="shrink-0 text-xl">✨</span>
                  </div>
                </div>

                <div className="mt-3 flex items-center gap-3 rounded-xl border border-violet-100 bg-white p-3 shadow-sm sm:mt-4 sm:gap-4 sm:rounded-2xl sm:p-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-xl sm:h-12 sm:w-12 sm:text-2xl">
                    🎟️
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-bold text-gray-900 sm:text-base">
                      Your ticket, your experience
                    </p>
                    <p className="mt-1 text-xs leading-5 text-gray-600 sm:text-sm">
                      Book and manage in one place
                    </p>
                  </div>

                  <span className="shrink-0 text-lg text-green-500 sm:text-xl">
                    ✓
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categories Section */}
        <section className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 md:py-24">
          <div className="text-center">
            <span className="inline-flex rounded-full border border-violet-200 bg-white/80 px-3 py-2 text-xs font-bold tracking-widest text-violet-800 shadow-sm sm:px-4">
              EXPLORE YOUR INTERESTS
            </span>

            <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:mt-5 sm:text-4xl">
              Discover Experiences
            </h2>

            <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-700 sm:mt-4 sm:text-base">
              Whether you love technology, music, or business,
              find events that match your interests.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
            {categories.map((category) => (
              <Link
                key={category.title}
                to="/events"
                className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/80 bg-white/80 p-5 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-2 hover:border-violet-300 hover:bg-white/95 hover:shadow-xl hover:shadow-violet-300/40 sm:p-7"
              >
                <div
                  className={`absolute right-0 top-0 h-32 w-32 rounded-full bg-gradient-to-br ${category.color} opacity-80 blur-2xl transition group-hover:scale-150`}
                />

                <div className="relative">
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-3xl transition duration-300 group-hover:scale-110 group-hover:bg-violet-200 sm:h-16 sm:w-16">
                    {category.icon}
                  </div>

                  <h3 className="mt-5 text-lg font-bold tracking-tight sm:mt-6 sm:text-xl">
                    {category.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                    {category.description}
                  </p>

                  <span className="mt-6 inline-flex items-center gap-2 font-semibold text-violet-800 sm:mt-7">
                    Explore Events
                    <span className="transition duration-300 group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="relative bg-gradient-to-b from-indigo-200/70 via-violet-100/80 to-violet-50/70 px-4 py-14 sm:px-6 sm:py-20 md:py-24"
        >
          <div className="mx-auto max-w-7xl">
            <div className="text-center">
              <span className="inline-flex rounded-full border border-violet-200 bg-white/80 px-3 py-2 text-xs font-bold tracking-widest text-violet-800 shadow-sm sm:px-4">
                SIMPLE & CONVENIENT
              </span>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:mt-5 sm:text-4xl">
                How EventSphere Works
              </h2>

              <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-gray-700 sm:mt-4 sm:text-base">
                A simple process to discover events and manage
                your bookings.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-4 sm:mt-12 sm:gap-6 md:grid-cols-3">
              {features.map((feature, index) => (
                <div
                  key={feature.title}
                  className="group min-w-0 rounded-2xl border border-white/80 bg-white/85 p-5 shadow-md backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:border-violet-200 hover:shadow-lg hover:shadow-violet-300/40 sm:p-7"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-violet-100 text-3xl transition group-hover:scale-110 group-hover:bg-violet-200 sm:h-14 sm:w-14">
                      {feature.icon}
                    </div>

                    <span className="text-3xl font-black text-violet-200 transition group-hover:text-violet-300">
                      0{index + 1}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold sm:mt-6 sm:text-xl">
                    {feature.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About / CTA Section */}
        <section id="about" className="px-4 py-14 sm:px-6 sm:py-20 md:py-24">
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-2xl bg-gradient-to-br from-violet-800 via-violet-900 to-indigo-950 px-5 py-10 text-center text-white shadow-xl shadow-violet-400/40 sm:rounded-3xl sm:px-14 sm:py-16">
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-400/25 blur-3xl" />

            <div className="pointer-events-none absolute -bottom-24 -left-20 h-64 w-64 rounded-full bg-indigo-400/25 blur-3xl" />

            <div className="relative">
              <p className="text-xs font-semibold tracking-widest text-violet-200 sm:text-sm">
                WELCOME TO EVENTSPHERE
              </p>

              <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-4xl">
                Every Event Has a Story
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-violet-100 sm:mt-5 sm:text-base sm:leading-8">
                EventSphere brings event discovery, ticket booking,
                and booking management together in one convenient
                platform.
              </p>

              <Link
                to="/events"
                className="group mt-7 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-center font-bold text-violet-800 shadow-lg transition duration-300 hover:-translate-y-1 hover:bg-violet-50 sm:mt-8 sm:w-auto sm:px-7"
              >
                Start Exploring
                <span className="transition group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
