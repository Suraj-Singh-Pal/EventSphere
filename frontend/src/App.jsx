
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import Events from './pages/Events'
import EventDetails from './pages/EventDetails'
import About from './pages/About'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import MyBookings from './pages/MyBookings'
import MyRefunds from './pages/MyRefunds'
import MyEvents from './pages/MyEvents'
import CreateEvent from './pages/CreateEvent'
import AdminEvents from './pages/AdminEvents'
import AdminRefunds from './pages/AdminRefunds'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/events" element={<Events />} />
      <Route path="/events/:id" element={<EventDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* Protected User Routes */}
      <Route element={<ProtectedRoute />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/my-bookings" element={<MyBookings />} />
        <Route path="/my-refunds" element={<MyRefunds />} />
      </Route>

      {/* Organizer Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['ORGANIZER']} />
        }
      >
        <Route
          path="/organizer/my-events"
          element={<MyEvents />}
        />

        <Route
          path="/organizer/create-event"
          element={<CreateEvent />}
        />

        <Route
          path="/organizer/events/:eventId/edit"
          element={<CreateEvent />}
        />
      </Route>

      {/* Admin Routes */}
      <Route
        element={
          <ProtectedRoute allowedRoles={['ADMIN']} />
        }
      >
        <Route
          path="/admin/events"
          element={<AdminEvents />}
        />

        <Route
          path="/admin/refunds"
          element={<AdminRefunds />}
        />
      </Route>
    </Routes>
  )
}

export default App
