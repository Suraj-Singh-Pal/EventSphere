import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function About() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <section className="bg-gradient-to-br from-violet-700 to-indigo-900 px-6 py-20 text-center text-white">
        <h1 className="text-4xl font-extrabold sm:text-5xl">
          About EventSphere
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-lg leading-8 text-violet-100">
          Making event discovery, ticket booking, and event management
          simpler for everyone.
        </p>
      </section>

      <main className="mx-auto max-w-7xl px-6 py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-gray-900">
            Our Mission
          </h2>

          <p className="mt-6 text-lg leading-8 text-gray-600">
            EventSphere is a platform designed to bring people and
            experiences together. We help users discover events, book
            tickets, and manage their event experiences from one place.
          </p>
        </div>

        <div className="mt-16 grid gap-8 md:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 p-8 text-center">
            <div className="text-4xl">🎯</div>
            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Our Purpose
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Make finding and attending events simple and convenient.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-8 text-center">
            <div className="text-4xl">🤝</div>
            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Our Community
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Connect event organizers and attendees on one platform.
            </p>
          </div>

          <div className="rounded-2xl border border-gray-200 p-8 text-center">
            <div className="text-4xl">✨</div>
            <h3 className="mt-5 text-xl font-bold text-gray-900">
              Our Vision
            </h3>
            <p className="mt-3 leading-7 text-gray-600">
              Create memorable experiences through better event discovery.
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default About