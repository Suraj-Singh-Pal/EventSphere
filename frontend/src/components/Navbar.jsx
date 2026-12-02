
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function Navbar() {
  const { isAuthenticated, user, logout } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const closeMenu = () => {
    setIsMenuOpen(false)
  }

  const handleLogout = () => {
    logout()
    closeMenu()
    navigate('/login')
  }

  const isActive = (path) => {
    if (path === '/') {
      return location.pathname === '/'
    }

    return location.pathname.startsWith(path)
  }

  const navLinkClass = (path) =>
    `rounded-lg px-3 py-2 text-sm font-semibold transition ${
      isActive(path)
        ? 'bg-violet-50 text-violet-700'
        : 'text-gray-600 hover:bg-gray-50 hover:text-violet-700'
    }`

  const mobileLinkClass = (path) =>
    `block rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive(path)
        ? 'bg-violet-50 text-violet-700'
        : 'text-gray-600 hover:bg-gray-50 hover:text-violet-700'
    }`

  return (
    <header className="sticky top-0 z-50 border-b border-gray-200/70 bg-white/95 shadow-sm backdrop-blur-md">
      <nav className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex h-20 items-center justify-between gap-4">
          {/* Brand */}
          <Link
            to="/"
            onClick={closeMenu}
            className="group flex shrink-0 items-center gap-2.5"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-violet-700 to-purple-500 text-lg font-extrabold text-white shadow-md shadow-violet-200 transition group-hover:-translate-y-0.5">
              E
            </span>

            <span className="text-xl font-extrabold tracking-tight text-gray-900 sm:text-2xl">
              EventSphere<span className="text-orange-500">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 lg:flex">
            <Link to="/" className={navLinkClass('/')}>
              Home
            </Link>

            <Link to="/events" className={navLinkClass('/events')}>
              Explore Events
            </Link>

            {isAuthenticated && (
              <>
                <Link
                  to="/dashboard"
                  className={navLinkClass('/dashboard')}
                >
                  Dashboard
                </Link>

                <Link
                  to="/my-bookings"
                  className={navLinkClass('/my-bookings')}
                >
                  My Bookings
                </Link>

                <Link
                  to="/my-refunds"
                  className={navLinkClass('/my-refunds')}
                >
                  My Refunds
                </Link>

                {user?.role === 'ORGANIZER' && (
                  <Link
                    to="/organizer/my-events"
                    className={navLinkClass('/organizer/my-events')}
                  >
                    My Events
                  </Link>
                )}

                {user?.role === 'ADMIN' && (
                  <>
                    <Link
                      to="/admin/events"
                      className={navLinkClass('/admin/events')}
                    >
                      Admin Events
                    </Link>

                    <Link
                      to="/admin/refunds"
                      className={navLinkClass('/admin/refunds')}
                    >
                      Admin Refunds
                    </Link>
                  </>
                )}
              </>
            )}

            <Link to="/about" className={navLinkClass('/about')}>
              About
            </Link>
          </div>

          {/* Desktop Auth Actions */}
          <div className="hidden items-center gap-3 sm:flex">
            {isAuthenticated ? (
              <>
                <div className="hidden items-center gap-2 rounded-full bg-gray-50 py-1.5 pl-2 pr-4 xl:flex">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-violet-100 text-sm font-bold text-violet-700">
                    {(user?.name || 'U').charAt(0).toUpperCase()}
                  </span>

                  <span className="max-w-32 truncate text-sm font-semibold text-gray-700">
                    {user?.name || 'User'}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={handleLogout}
                  className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  className="rounded-xl px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 hover:text-violet-700"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="inline-flex items-center gap-2 rounded-xl bg-violet-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-violet-200 transition hover:-translate-y-0.5 hover:bg-violet-800 hover:shadow-lg"
                >
                  Get Started
                  <span aria-hidden="true">→</span>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="rounded-xl border border-gray-200 bg-white p-2.5 text-gray-700 transition hover:border-violet-200 hover:bg-violet-50 hover:text-violet-700 sm:hidden"
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>

          {/* Tablet Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((previous) => !previous)}
            className="hidden rounded-xl border border-gray-200 bg-white p-2.5 text-gray-700 transition hover:bg-violet-50 hover:text-violet-700 sm:block lg:hidden"
            aria-label={
              isMenuOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              </svg>
            )}
          </button>
        </div>

        {/* Responsive Navigation */}
        {isMenuOpen && (
          <div className="border-t border-gray-100 py-4 lg:hidden">
            <div className="space-y-1">
              <Link
                to="/"
                onClick={closeMenu}
                className={mobileLinkClass('/')}
              >
                Home
              </Link>

              <Link
                to="/events"
                onClick={closeMenu}
                className={mobileLinkClass('/events')}
              >
                Explore Events
              </Link>

              {isAuthenticated && (
                <>
                  <Link
                    to="/dashboard"
                    onClick={closeMenu}
                    className={mobileLinkClass('/dashboard')}
                  >
                    Dashboard
                  </Link>

                  <Link
                    to="/my-bookings"
                    onClick={closeMenu}
                    className={mobileLinkClass('/my-bookings')}
                  >
                    My Bookings
                  </Link>

                  <Link
                    to="/my-refunds"
                    onClick={closeMenu}
                    className={mobileLinkClass('/my-refunds')}
                  >
                    My Refunds
                  </Link>

                  {user?.role === 'ORGANIZER' && (
                    <Link
                      to="/organizer/my-events"
                      onClick={closeMenu}
                      className={mobileLinkClass('/organizer/my-events')}
                    >
                      My Events
                    </Link>
                  )}

                  {user?.role === 'ADMIN' && (
                    <>
                      <Link
                        to="/admin/events"
                        onClick={closeMenu}
                        className={mobileLinkClass('/admin/events')}
                      >
                        Admin Events
                      </Link>

                      <Link
                        to="/admin/refunds"
                        onClick={closeMenu}
                        className={mobileLinkClass('/admin/refunds')}
                      >
                        Admin Refunds
                      </Link>
                    </>
                  )}
                </>
              )}

              <Link
                to="/about"
                onClick={closeMenu}
                className={mobileLinkClass('/about')}
              >
                About
              </Link>
            </div>

            {/* Mobile Auth Actions */}
            <div className="mt-4 border-t border-gray-100 pt-4">
              {isAuthenticated ? (
                <div className="flex items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-2">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-violet-100 font-bold text-violet-700">
                      {(user?.name || 'U').charAt(0).toUpperCase()}
                    </span>

                    <span className="truncate text-sm font-semibold text-gray-700">
                      {user?.name || 'User'}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="rounded-xl border border-red-100 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    to="/login"
                    onClick={closeMenu}
                    className="rounded-xl border border-gray-200 px-4 py-3 text-center text-sm font-semibold text-gray-700 transition hover:bg-gray-50"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    onClick={closeMenu}
                    className="rounded-xl bg-violet-700 px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-violet-800"
                  >
                    Get Started
                  </Link>
                </div>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}

export default Navbar
