
import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useAuth } from '../context/AuthContext'

function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()

  const successMessage = location.state?.message

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')

    const trimmedEmail = email.trim()

    if (!trimmedEmail || !password) {
      setError('Please enter your email and password.')
      return
    }

    try {
      setLoading(true)

      await login({
        email: trimmedEmail,
        password,
      })

      const redirectTo = location.state?.from?.pathname || '/'
      navigate(redirectTo, { replace: true })
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Login failed. Please check your email and password.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="flex min-h-screen flex-col"
      style={{
        background:
          'radial-gradient(ellipse at 8% 12%, rgba(139, 92, 246, 0.28), transparent 32%), radial-gradient(ellipse at 92% 30%, rgba(251, 146, 60, 0.22), transparent 30%), radial-gradient(ellipse at 50% 85%, rgba(99, 102, 241, 0.20), transparent 38%), linear-gradient(135deg, #eee8ff 0%, #f8f6ff 48%, #ffead9 100%)',
      }}
    >
      <Navbar />

      <main className="flex flex-1 items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
        <div className="grid w-full max-w-5xl min-w-0 overflow-hidden rounded-3xl border border-white/70 bg-white/75 shadow-2xl shadow-violet-900/10 backdrop-blur-xl md:grid-cols-2">
          {/* Login information panel */}
          <section className="relative hidden min-w-0 flex-col justify-between overflow-hidden bg-gradient-to-br from-violet-800 via-indigo-800 to-violet-950 p-8 text-white md:flex lg:p-10">
            <div className="absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-400/20 blur-2xl" />
            <div className="absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-violet-400/20 blur-2xl" />
            <div className="absolute right-10 top-1/2 h-40 w-40 rounded-full bg-indigo-400/20 blur-3xl" />

            <div className="relative">
              <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-3xl shadow-lg backdrop-blur-sm">
                🎟️
              </div>

              <p className="mb-4 text-sm font-bold uppercase tracking-widest text-orange-300">
                Welcome to EventSphere
              </p>

              <h2 className="text-3xl font-extrabold leading-tight lg:text-4xl">
                Your next
                <br />
                experience
                <br />
                starts here.
              </h2>

              <p className="mt-5 max-w-sm text-sm leading-7 text-violet-100 lg:text-base">
                Discover exciting events, book your tickets, and make
                unforgettable memories with EventSphere.
              </p>

              <div className="mt-8 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    ✓
                  </span>
                  <p className="text-sm text-violet-100">
                    Discover events you love
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    ✓
                  </span>
                  <p className="text-sm text-violet-100">
                    Book tickets with ease
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10 text-orange-300">
                    ✓
                  </span>
                  <p className="text-sm text-violet-100">
                    Keep track of your bookings
                  </p>
                </div>
              </div>
            </div>

            <div className="relative mt-10 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
              <p className="text-sm leading-6 text-violet-100">
                “Find your event. Book your place. Be part of the experience.”
              </p>
              <p className="mt-3 text-xs font-bold uppercase tracking-wider text-orange-200">
                EventSphere
              </p>
            </div>
          </section>

          {/* Login form */}
          <section className="min-w-0 p-5 sm:p-8 lg:p-12">
            <div className="mx-auto max-w-md">
              <div className="mb-7 sm:mb-8">
                <div className="mb-4 inline-flex items-center rounded-full bg-violet-100 px-3 py-1.5 text-xs font-bold text-violet-700">
                  MEMBER LOGIN
                </div>

                <p className="text-sm font-bold uppercase tracking-widest text-violet-700">
                  Welcome back
                </p>

                <h1 className="mt-2 break-words text-2xl font-extrabold text-gray-900 sm:text-3xl">
                  Login to your account
                </h1>

                <p className="mt-3 text-sm leading-6 text-gray-500">
                  Enter your credentials to continue exploring events.
                </p>
              </div>

              {successMessage && (
                <div
                  role="status"
                  className="mb-5 break-words rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-sm leading-6 text-emerald-700"
                >
                  {successMessage}
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="min-w-0">
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-bold text-gray-800"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    disabled={loading}
                    className="min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white/90 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 disabled:bg-gray-100"
                  />
                </div>

                <div className="min-w-0">
                  <label
                    htmlFor="password"
                    className="mb-2 block text-sm font-bold text-gray-800"
                  >
                    Password
                  </label>

                  <input
                    id="password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    autoComplete="current-password"
                    required
                    disabled={loading}
                    className="min-h-12 w-full min-w-0 rounded-xl border border-violet-200 bg-white/90 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-4 focus:ring-violet-100 disabled:bg-gray-100"
                  />
                </div>

                {error && (
                  <div
                    role="alert"
                    className="break-words rounded-xl border border-red-200 bg-red-50 p-3.5 text-sm leading-6 text-red-700"
                  >
                    {error}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-12 w-full items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 via-indigo-700 to-violet-800 px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0"
                >
                  {loading ? 'Logging in...' : 'Login to EventSphere'}
                </button>
              </form>

              <div className="my-7 flex items-center gap-4">
                <div className="h-px flex-1 bg-violet-100" />
                <span className="text-center text-xs font-bold text-gray-400">
                  NEW TO EVENTSPHERE?
                </span>
                <div className="h-px flex-1 bg-violet-100" />
              </div>

              <p className="text-center text-sm leading-6 text-gray-600">
                Don&apos;t have an account?{' '}
                <Link
                  to="/register"
                  className="font-extrabold text-violet-700 transition hover:text-orange-600 hover:underline"
                >
                  Create an account
                </Link>
              </p>

              <p className="mt-6 text-center text-xs leading-5 text-gray-400">
                By logging in, you can access your bookings and manage your
                event experience.
              </p>
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default Login
