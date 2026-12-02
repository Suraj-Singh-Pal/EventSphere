
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  const values = [
    {
      icon: '🎯',
      title: 'Our Purpose',
      description:
        'Make finding and attending events simple and convenient.',
      accent: 'from-violet-500 to-purple-600',
      iconBg: 'bg-violet-100',
    },
    {
      icon: '🤝',
      title: 'Our Community',
      description:
        'Connect event organizers and attendees on one platform.',
      accent: 'from-indigo-500 to-blue-600',
      iconBg: 'bg-indigo-100',
    },
    {
      icon: '✨',
      title: 'Our Vision',
      description:
        'Create memorable experiences through better event discovery.',
      accent: 'from-orange-400 to-amber-500',
      iconBg: 'bg-orange-100',
    },
  ]

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.25), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.20), transparent 30%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 50%, #ffead9 100%)',
      }}
    >
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-violet-800 via-indigo-800 to-violet-950 px-4 py-16 text-center text-white sm:px-6 sm:py-20 lg:py-24">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-400/20 blur-3xl" />
        <div className="absolute -bottom-28 -left-20 h-72 w-72 rounded-full bg-violet-400/20 blur-3xl" />

        <div className="relative mx-auto max-w-4xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-widest text-orange-200 backdrop-blur-sm sm:text-sm">
            Discover. Connect. Experience.
          </span>

          <h1 className="mt-6 break-words text-3xl font-extrabold sm:text-5xl lg:text-6xl">
            About{' '}
            <span className="bg-gradient-to-r from-orange-200 via-orange-300 to-amber-200 bg-clip-text text-transparent">
              EventSphere
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-violet-100 sm:text-lg sm:leading-8">
            Making event discovery, ticket booking, and event management
            simpler for everyone.
          </p>

          <Link
            to="/events"
            className="mt-8 inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 px-6 py-3 text-sm font-extrabold text-violet-950 shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            Explore Events
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <main className="mx-auto w-full max-w-7xl min-w-0 flex-1 px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Mission */}
        <section className="mx-auto max-w-4xl">
          <div className="rounded-3xl border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-900/5 backdrop-blur-sm sm:p-10 lg:p-14">
            <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-violet-100 text-2xl">
              🌟
            </span>

            <p className="mt-5 text-xs font-bold uppercase tracking-widest text-violet-700 sm:text-sm">
              Why EventSphere
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl lg:text-4xl">
              Our Mission
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
              EventSphere is a platform designed to bring people and
              experiences together. We help users discover events, book
              tickets, and manage their event experiences from one place.
            </p>
          </div>
        </section>

        {/* Values */}
        <section className="mt-14 sm:mt-20">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-700 sm:text-sm">
              What drives us
            </p>

            <h2 className="mt-3 text-2xl font-extrabold text-gray-900 sm:text-3xl">
              Our Purpose, Community & Vision
            </h2>

            <p className="mt-4 text-sm leading-6 text-gray-600 sm:text-base sm:leading-7">
              The ideas behind creating a simpler and more connected event
              experience.
            </p>
          </div>

          <div className="mt-8 grid gap-5 sm:mt-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
            {values.map((value) => (
              <article
                key={value.title}
                className="group relative min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/80 p-6 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div
                  className={`absolute inset-x-0 top-0 h-1 bg-gradient-to-r ${value.accent}`}
                />

                <div className="flex items-center justify-between">
                  <span
                    className={`flex h-14 w-14 items-center justify-center rounded-2xl text-3xl ${value.iconBg}`}
                  >
                    {value.icon}
                  </span>

                  <span className="text-2xl text-gray-300 transition group-hover:translate-x-1 group-hover:text-violet-600">
                    →
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-extrabold text-gray-900">
                  {value.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600 sm:text-base">
                  {value.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="mt-14 sm:mt-20">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-800 via-indigo-800 to-violet-950 p-6 text-center text-white shadow-xl shadow-violet-900/15 sm:p-10 lg:p-14">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-3xl" />
            <div className="absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl" />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-widest text-orange-200 sm:text-sm">
                Your next experience awaits
              </p>

              <h2 className="mx-auto mt-4 max-w-2xl text-2xl font-extrabold sm:text-3xl lg:text-4xl">
                Make Your Next Event Memorable
              </h2>

              <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-violet-100 sm:text-base">
                Discover events, find your interests, and make plans for
                experiences worth remembering.
              </p>

              <Link
                to="/events"
                className="mt-7 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-orange-400 to-amber-400 px-6 py-3 text-sm font-extrabold text-violet-950 shadow-lg shadow-orange-500/20 transition hover:-translate-y-0.5"
              >
                Find Your Next Event
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}

export default About
