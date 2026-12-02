
import { Link } from 'react-router-dom'

function Footer() {
  return (
    <footer className="mt-auto bg-gray-950 text-gray-400">
      <div className="mx-auto max-w-7xl px-6 py-12">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
          {/* Brand */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2.5"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-purple-500 text-lg font-extrabold text-white">
                E
              </span>

              <span className="text-2xl font-extrabold tracking-tight text-white">
                EventSphere<span className="text-orange-500">.</span>
              </span>
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-7 text-gray-400">
              Discover exciting events, connect with people, and create
              unforgettable experiences with EventSphere.
            </p>

            <p className="mt-5 text-sm font-semibold text-violet-300">
              Discover. Connect. Experience.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>

            <div className="mt-5 grid grid-cols-2 gap-x-6 gap-y-3">
              <Link
                to="/"
                className="text-sm transition hover:text-white"
              >
                Home
              </Link>

              <Link
                to="/events"
                className="text-sm transition hover:text-white"
              >
                Explore Events
              </Link>

              <Link
                to="/about"
                className="text-sm transition hover:text-white"
              >
                About Us
              </Link>

              <Link
                to="/login"
                className="text-sm transition hover:text-white"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-sm transition hover:text-white"
              >
                Create Account
              </Link>
            </div>
          </div>

          {/* Project Info */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              About EventSphere
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-400">
              A convenient platform to explore events, book tickets, and
              manage your event reservations in one place.
            </p>

            <Link
              to="/events"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-violet-300 transition hover:text-white"
            >
              Find your next event
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} EventSphere. All rights reserved.
          </p>

          <p className="text-gray-500">
            Made for unforgettable experiences.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
