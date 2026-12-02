import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

function Events() {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <section className="bg-violet-700 px-6 py-16 text-center text-white">
        <h1 className="text-4xl font-extrabold">
          Explore Events
        </h1>

        <p className="mt-4 text-violet-100">
          Discover experiences, find your interests, and make memories.
        </p>
      </section>

      <main className="mx-auto min-h-[400px] max-w-7xl px-6 py-16">
        <h2 className="text-2xl font-bold text-gray-900">
          Find Your Next Experience
        </h2>

        <p className="mt-3 text-gray-600">
          Events will appear here once we connect the backend API.
        </p>
      </main>

      <Footer />
    </div>
  )
}

export default Events