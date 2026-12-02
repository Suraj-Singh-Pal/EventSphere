import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
function Home() {
  const events = [
    {
      category: 'Technology',
      title: 'Tech Innovation Summit 2026',
      date: 'December 15, 2026',
      location: 'New Delhi, India',
      price: 'Free',
      icon: '💻',
    },
    {
      category: 'Music',
      title: 'Live Music Festival',
      date: 'December 20, 2026',
      location: 'Agra, India',
      price: '₹499',
      icon: '🎵',
    },
    {
      category: 'Business',
      title: 'Startup Networking Meet',
      date: 'December 25, 2026',
      location: 'Noida, India',
      price: '₹299',
      icon: '🚀',
    },
  ]

  return (
    <div className="min-h-screen bg-white text-gray-900">
      <Navbar />

      <main>
        <section className="bg-gradient-to-br from-violet-50 via-white to-orange-50">
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
            <div>
              <span className="inline-block rounded-full bg-violet-100 px-4 py-2 text-sm font-semibold text-violet-700">
                Discover. Connect. Experience.
              </span>

              <h1 className="mt-7 text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                Find Events.
                <span className="block text-violet-700">Create Memories.</span>
              </h1>

              <p className="mt-6 max-w-xl text-lg leading-8 text-gray-600">
                Discover amazing events, book your tickets, and connect
                with people who share your interests — all in one place.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#events" className="rounded-xl bg-violet-700 px-7 py-3.5 font-semibold text-white shadow-lg shadow-violet-200 transition hover:-translate-y-1 hover:bg-violet-800">
                  Explore Events →
                </a>
                <a href="#about" className="rounded-xl border border-gray-300 bg-white px-7 py-3.5 font-semibold text-gray-700 hover:bg-gray-50">
                  Learn More
                </a>
              </div>

              <div className="mt-12 flex gap-10">
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">Easy</p>
                  <p className="mt-1 text-sm text-gray-500">Online Booking</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">Secure</p>
                  <p className="mt-1 text-sm text-gray-500">Digital Tickets</p>
                </div>
                <div>
                  <p className="text-3xl font-extrabold text-gray-900">Smart</p>
                  <p className="mt-1 text-sm text-gray-500">Event Discovery</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="rounded-3xl bg-violet-700 p-8 text-white shadow-2xl shadow-violet-200 sm:p-12">
                <div className="text-7xl">🎉</div>
                <p className="mt-8 text-sm font-semibold uppercase tracking-widest text-violet-200">
                  Your next experience
                </p>
                <h2 className="mt-3 text-3xl font-bold">
                  Something Amazing Awaits!
                </h2>
                <p className="mt-4 leading-7 text-violet-100">
                  From technology conferences to music festivals,
                  find experiences worth remembering.
                </p>
                <a href="#events" className="mt-8 inline-block rounded-lg bg-white px-6 py-3 font-semibold text-violet-700 hover:bg-violet-50">
                  Find Your Event
                </a>
              </div>
              <div className="absolute -bottom-5 -left-4 -z-0 h-24 w-24 rounded-full bg-orange-200 blur-2xl" />
            </div>
          </div>
        </section>

        <section id="events" className="mx-auto max-w-7xl px-6 py-20">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-semibold text-violet-700">DISCOVER EXPERIENCES</p>
              <h2 className="mt-3 text-3xl font-extrabold sm:text-4xl">
                Featured Events
              </h2>
              <p className="mt-3 text-gray-500">
                Explore events you might love.
              </p>
            </div>
            <span className="text-sm font-medium text-gray-400">
              Sample preview events
            </span>
          </div>

          <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article key={event.title} className="overflow-hidden rounded-2xl border border-gray-200 bg-white transition hover:-translate-y-1 hover:shadow-xl">
                <div className="flex h-44 items-center justify-center bg-gradient-to-br from-violet-100 to-orange-100 text-7xl">
                  {event.icon}
                </div>

                <div className="p-6">
                  <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700">
                    {event.category}
                  </span>
                  <h3 className="mt-4 text-xl font-bold">{event.title}</h3>
                  <p className="mt-3 text-sm text-gray-500">📅 {event.date}</p>
                  <p className="mt-2 text-sm text-gray-500">📍 {event.location}</p>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="font-bold text-violet-700">{event.price}</span>
                    <span className="text-sm font-semibold text-gray-400">
                      Preview only
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="about" className="bg-gray-50 px-6 py-16 text-center">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold">Welcome to EventSphere</h2>
            <p className="mt-5 leading-8 text-gray-600">
              One platform for discovering events, managing bookings,
              and creating unforgettable experiences.
            </p>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default Home
