import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <header className="border-b border-gray-100">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link
          to="/"
          className="text-2xl font-extrabold tracking-tight text-violet-700"
        >
          EventSphere<span className="text-orange-500">.</span>
        </Link>

        <div className="hidden items-center gap-8 text-sm font-medium text-gray-600 md:flex">
          <Link to="/" className="text-violet-700">Home</Link>
          <Link to="/events" className="hover:text-violet-700">
            Explore Events
          </Link>
          <Link to="/about" className="hover:text-violet-700">
            About
          </Link>
        </div>

        <div className="flex items-center gap-3">
          <Link
  to="/login"
  className="hidden rounded-lg px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-100 sm:block"
>
  Login
</Link>

          <Link
  to="/register"
  className="rounded-lg bg-violet-700 px-5 py-2.5 text-sm font-semibold text-white hover:bg-violet-800"
>
  Get Started
</Link>
        </div>
      </nav>
    </header>
  )
}

export default Navbar