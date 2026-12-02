
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { getMyRefunds } from '../services/refundService'

function MyRefunds() {
  const [refunds, setRefunds] = useState([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [refreshKey, setRefreshKey] = useState(0)
  const [error, setError] = useState('')

  useEffect(() => {
    let isMounted = true

    const fetchRefunds = async () => {
      try {
        setError('')

        const response = await getMyRefunds()
        const refundData = response.data?.data ?? response.data

        if (isMounted) {
          setRefunds(Array.isArray(refundData) ? refundData : [])
        }
      } catch (err) {
        if (isMounted) {
          setError(
            err.response?.data?.message ||
              'Unable to load your refund requests. Please try again.'
          )
        }
      } finally {
        if (isMounted) {
          setLoading(false)
          setRefreshing(false)
        }
      }
    }

    fetchRefunds()

    return () => {
      isMounted = false
    }
  }, [refreshKey])

  const handleRefresh = () => {
    setRefreshing(true)
    setRefreshKey((previousKey) => previousKey + 1)
  }

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Not available'

    const date = new Date(dateTime)

    if (Number.isNaN(date.getTime())) {
      return 'Not available'
    }

    return date.toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
    })
  }

  const formatPrice = (price) => {
    if (price === null || price === undefined) {
      return 'Not available'
    }

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(Number(price) || 0)
  }

  const getStatusStyle = (status) => {
    switch (status?.toUpperCase()) {
      case 'REQUESTED':
        return 'bg-orange-100 text-orange-700 ring-orange-200'

      case 'APPROVED':
        return 'bg-blue-100 text-blue-700 ring-blue-200'

      case 'REJECTED':
        return 'bg-red-100 text-red-700 ring-red-200'

      case 'REFUNDED':
        return 'bg-emerald-100 text-emerald-700 ring-emerald-200'

      default:
        return 'bg-gray-100 text-gray-700 ring-gray-200'
    }
  }

  const getStatusLabel = (status) => {
    if (!status) return 'UNKNOWN'

    return status.replaceAll('_', ' ')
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

      <main className="mx-auto w-full max-w-5xl min-w-0 flex-1 px-4 py-8 sm:px-6 sm:py-12">
        {/* Page Header */}
        <div className="flex min-w-0 flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div className="min-w-0">
            <p className="text-xs font-bold uppercase tracking-widest text-violet-700 sm:text-sm">
              Your activity
            </p>

            <h1 className="mt-2 break-words text-3xl font-extrabold text-gray-900 sm:text-4xl">
              My Refunds
            </h1>

            <p className="mt-3 max-w-xl text-sm leading-6 text-gray-600 sm:text-base">
              Track your refund requests and check their latest status.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {!loading && !error && refunds.length > 0 && (
              <div className="rounded-xl border border-white/70 bg-white/75 px-5 py-3 shadow-sm backdrop-blur-sm">
                <p className="text-xs font-bold uppercase tracking-wide text-gray-500">
                  Total requests
                </p>

                <p className="mt-1 text-2xl font-extrabold text-violet-700">
                  {refunds.length}
                </p>
              </div>
            )}

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading || refreshing}
              className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border border-violet-200 bg-white/80 px-4 py-3 text-sm font-bold text-violet-700 shadow-sm transition hover:bg-violet-50 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <span aria-hidden="true">↻</span>
              {refreshing ? 'Refreshing...' : 'Refresh'}
            </button>
          </div>
        </div>

        {/* Loading */}
        {loading && (
          <div className="mt-10 rounded-2xl border border-white/70 bg-white/75 p-8 text-center shadow-lg shadow-violet-900/5">
            <div className="mx-auto h-8 w-8 animate-spin rounded-full border-4 border-violet-100 border-t-violet-700" />

            <p className="mt-4 text-sm font-medium text-gray-600">
              Loading your refund requests...
            </p>
          </div>
        )}

        {/* Error */}
        {!loading && error && (
          <div className="mt-8 rounded-2xl border border-red-200 bg-red-50/90 p-5 text-red-700 sm:p-6">
            <h2 className="font-extrabold">
              Could not load refund requests
            </h2>

            <p className="mt-2 break-words text-sm leading-6">{error}</p>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={refreshing}
              className="mt-5 min-h-11 rounded-xl bg-red-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-red-800 disabled:opacity-60"
            >
              {refreshing ? 'Retrying...' : 'Try Again'}
            </button>
          </div>
        )}

        {/* Empty State */}
        {!loading && !error && refunds.length === 0 && (
          <div className="mt-10 rounded-2xl border border-white/70 bg-white/75 p-6 text-center shadow-lg shadow-violet-900/5 sm:p-10">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-violet-100 text-3xl">
              💸
            </div>

            <h2 className="mt-5 text-xl font-extrabold text-gray-900">
              No refund requests yet
            </h2>

            <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-gray-600">
              If you request a refund for a confirmed booking, your refund
              details and status will appear here.
            </p>

            <Link
              to="/my-bookings"
              className="mt-6 inline-flex min-h-12 items-center justify-center rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-6 py-3 text-sm font-bold text-white shadow-lg shadow-violet-700/20 transition hover:-translate-y-0.5"
            >
              View My Bookings
            </Link>
          </div>
        )}

        {/* Refund List */}
        {!loading && !error && refunds.length > 0 && (
          <div className="mt-8 space-y-5">
            {refunds.map((refund) => (
              <article
                key={refund.id}
                className="min-w-0 overflow-hidden rounded-2xl border border-white/70 bg-white/80 shadow-lg shadow-violet-900/5 backdrop-blur-sm transition hover:shadow-xl"
              >
                <div className="h-1.5 bg-gradient-to-r from-violet-700 via-indigo-500 to-orange-400" />

                <div className="p-5 sm:p-7">
                  {/* Refund Header */}
                  <div className="flex min-w-0 flex-col justify-between gap-4 sm:flex-row sm:items-start">
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-violet-700">
                        Refund Request
                      </p>

                      <h2 className="mt-2 break-words text-xl font-extrabold text-gray-900">
                        Refund #{refund.id}
                      </h2>

                      {(refund.bookingReference ||
                        refund.booking?.bookingReference) && (
                        <p className="mt-2 break-all text-sm font-semibold text-gray-600">
                          Booking Reference:{' '}
                          {refund.bookingReference ||
                            refund.booking?.bookingReference}
                        </p>
                      )}
                    </div>

                    <span
                      className={`w-fit shrink-0 rounded-full px-3 py-1.5 text-xs font-bold ring-1 ring-inset ${getStatusStyle(
                        refund.status
                      )}`}
                    >
                      {getStatusLabel(refund.status)}
                    </span>
                  </div>

                  {/* Refund Details */}
                  <div className="mt-6 grid gap-5 border-t border-violet-100 pt-5 sm:grid-cols-2 lg:grid-cols-3">
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Refund Amount
                      </p>

                      <p className="mt-2 break-words text-xl font-extrabold text-violet-700">
                        {formatPrice(
                          refund.amount ??
                            refund.refundAmount ??
                            refund.booking?.totalAmount
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Requested On
                      </p>

                      <p className="mt-2 text-sm font-semibold leading-6 text-gray-800">
                        {formatDate(
                          refund.requestedAt ??
                            refund.createdAt
                        )}
                      </p>
                    </div>

                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Processed On
                      </p>

                      <p className="mt-2 text-sm font-semibold leading-6 text-gray-800">
                        {formatDate(refund.processedAt)}
                      </p>
                    </div>
                  </div>

                  {/* Refund Reason */}
                  {refund.reason && (
                    <div className="mt-5 rounded-xl border border-violet-100 bg-violet-50/60 p-4">
                      <p className="text-xs font-bold uppercase tracking-wider text-gray-500">
                        Refund Reason
                      </p>

                      <p className="mt-2 break-words text-sm leading-6 text-gray-800">
                        {refund.reason}
                      </p>
                    </div>
                  )}

                  {/* Rejection Reason */}
                  {refund.status?.toUpperCase() === 'REJECTED' &&
                    refund.rejectionReason && (
                      <div className="mt-4 rounded-xl border border-red-200 bg-red-50 p-4">
                        <p className="text-xs font-bold uppercase tracking-wider text-red-700">
                          Rejection Reason
                        </p>

                        <p className="mt-2 break-words text-sm leading-6 text-red-800">
                          {refund.rejectionReason}
                        </p>
                      </div>
                    )}
                </div>
              </article>
            ))}
          </div>
        )}
      </main>

      <Footer />
    </div>
  )
}

export default MyRefunds
