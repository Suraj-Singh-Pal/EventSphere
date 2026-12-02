
import { useEffect, useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import {
  getAllRefunds,
  approveRefund,
  rejectRefund,
  completeRefund,
} from '../services/refundService'

function AdminRefunds() {
  const [refunds, setRefunds] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [processingId, setProcessingId] = useState(null)

  const fetchRefunds = async () => {
    try {
      setLoading(true)
      setError('')

      const response = await getAllRefunds()
      setRefunds(response.data.data || [])
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to load refund requests. Please try again.',
      )
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchRefunds()
  }, [])

  const handleRefundAction = async (refund, action) => {
    let confirmed = true

    if (action === 'approve') {
      confirmed = window.confirm(
        `Are you sure you want to approve refund #${refund.id}?`,
      )
    }

    if (action === 'reject') {
      confirmed = window.confirm(
        `Are you sure you want to reject refund #${refund.id}?`,
      )
    }

    if (action === 'complete') {
      confirmed = window.confirm(
        `Are you sure you want to complete refund #${refund.id}?`,
      )
    }

    if (!confirmed) return

    try {
      setProcessingId(refund.id)
      setError('')
      setSuccess('')

      if (action === 'approve') {
        await approveRefund(refund.id)
        setSuccess(`Refund #${refund.id} approved successfully.`)
      } else if (action === 'reject') {
        await rejectRefund(refund.id)
        setSuccess(`Refund #${refund.id} rejected successfully.`)
      } else if (action === 'complete') {
        await completeRefund(refund.id)
        setSuccess(`Refund #${refund.id} completed successfully.`)
      }

      await fetchRefunds()
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Failed to update refund. Please try again.',
      )
    } finally {
      setProcessingId(null)
    }
  }

  const formatDate = (dateTime) => {
    if (!dateTime) return 'Not available'

    return new Date(dateTime).toLocaleString('en-IN', {
      dateStyle: 'medium',
      timeStyle: 'short',
    })
  }

  const formatAmount = (amount) => {
    if (amount === null || amount === undefined) {
      return 'Not available'
    }

    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 2,
    }).format(amount)
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'REQUESTED':
        return 'bg-yellow-100 text-yellow-700'
      case 'APPROVED':
        return 'bg-blue-100 text-blue-700'
      case 'REJECTED':
        return 'bg-red-100 text-red-700'
      case 'REFUNDED':
        return 'bg-green-100 text-green-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const requestedCount = refunds.filter(
    (refund) => refund.status === 'REQUESTED',
  ).length

  const approvedCount = refunds.filter(
    (refund) => refund.status === 'APPROVED',
  ).length

  const completedCount = refunds.filter(
    (refund) => refund.status === 'REFUNDED',
  ).length

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-violet-600">
              Administration
            </p>

            <h1 className="text-3xl font-bold text-gray-900">
              Refund Management
            </h1>

            <p className="mt-2 text-gray-600">
              Review and manage refund requests from attendees.
            </p>
          </div>

          <button
            type="button"
            onClick={fetchRefunds}
            disabled={loading}
            className="rounded-xl bg-violet-600 px-5 py-3 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? 'Refreshing...' : 'Refresh Refunds'}
          </button>
        </div>

        {error && (
          <div className="mb-6 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-red-700">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-green-700">
            {success}
          </div>
        )}

        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Total Requests</p>
            <p className="mt-2 text-3xl font-bold text-gray-900">
              {refunds.length}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Pending Requests</p>
            <p className="mt-2 text-3xl font-bold text-yellow-600">
              {requestedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Approved</p>
            <p className="mt-2 text-3xl font-bold text-blue-600">
              {approvedCount}
            </p>
          </div>

          <div className="rounded-2xl border border-gray-100 bg-white p-5 shadow-sm">
            <p className="text-sm text-gray-500">Completed</p>
            <p className="mt-2 text-3xl font-bold text-green-600">
              {completedCount}
            </p>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">
          {loading ? (
            <div className="py-16 text-center text-gray-500">
              Loading refund requests...
            </div>
          ) : refunds.length === 0 ? (
            <div className="py-16 text-center">
              <h2 className="text-xl font-semibold text-gray-800">
                No refund requests found
              </h2>

              <p className="mt-2 text-gray-500">
                Refund requests submitted by attendees will appear here.
              </p>
            </div>
          ) : (
            <div className="divide-y divide-gray-100">
              {refunds.map((refund) => (
                <div
                  key={refund.id}
                  className="p-5 transition hover:bg-gray-50 sm:p-6"
                >
                  <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-start">
                    <div className="min-w-0 flex-1">
                      <div className="mb-3 flex flex-wrap items-center gap-3">
                        <h2 className="text-lg font-bold text-gray-900">
                          Refund #{refund.id}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusClass(
                            refund.status,
                          )}`}
                        >
                          {refund.status}
                        </span>
                      </div>

                      <p className="mb-4 text-2xl font-bold text-violet-700">
                        {formatAmount(refund.amount)}
                      </p>

                      <div className="grid grid-cols-1 gap-3 text-sm text-gray-600 sm:grid-cols-2 lg:grid-cols-3">
                        <p>
                          <span className="font-medium text-gray-800">
                            Booking:
                          </span>{' '}
                          {refund.bookingReference ||
                            refund.bookingId ||
                            'Not available'}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Payment:
                          </span>{' '}
                          {refund.paymentReference ||
                            refund.paymentId ||
                            'Not available'}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Requested:
                          </span>{' '}
                          {formatDate(refund.createdAt)}
                        </p>

                        <p>
                          <span className="font-medium text-gray-800">
                            Processed:
                          </span>{' '}
                          {formatDate(refund.processedAt)}
                        </p>
                      </div>

                      <div className="mt-4 rounded-xl bg-gray-50 p-4">
                        <p className="font-semibold text-gray-800">
                          Attendee: {refund.userName || 'Unknown user'}
                        </p>

                        <p className="mt-1 break-all text-sm text-gray-500">
                          {refund.userEmail || 'Email not available'}
                        </p>

                        <p className="mt-1 text-sm text-gray-500">
                          User ID: {refund.userId || 'Not available'}
                        </p>
                      </div>

                      <div className="mt-4 rounded-xl border border-gray-100 p-4">
                        <p className="text-sm font-semibold text-gray-800">
                          Refund Reason
                        </p>

                        <p className="mt-2 whitespace-pre-wrap text-sm text-gray-600">
                          {refund.reason || 'No reason provided.'}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 flex-col gap-2 sm:flex-row lg:flex-col">
                      {refund.status === 'REQUESTED' && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              handleRefundAction(refund, 'approve')
                            }
                            disabled={processingId === refund.id}
                            className="rounded-xl bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            {processingId === refund.id
                              ? 'Processing...'
                              : 'Approve'}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              handleRefundAction(refund, 'reject')
                            }
                            disabled={processingId === refund.id}
                            className="rounded-xl border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-60"
                          >
                            Reject
                          </button>
                        </>
                      )}

                      {refund.status === 'APPROVED' && (
                        <button
                          type="button"
                          onClick={() =>
                            handleRefundAction(refund, 'complete')
                          }
                          disabled={processingId === refund.id}
                          className="rounded-xl bg-violet-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {processingId === refund.id
                            ? 'Processing...'
                            : 'Complete Refund'}
                        </button>
                      )}

                      {refund.status === 'REJECTED' && (
                        <span className="rounded-xl bg-red-50 px-4 py-2.5 text-center text-sm font-semibold text-red-600">
                          Request Rejected
                        </span>
                      )}

                      {refund.status === 'REFUNDED' && (
                        <span className="rounded-xl bg-green-50 px-4 py-2.5 text-center text-sm font-semibold text-green-700">
                          Refund Completed
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  )
}

export default AdminRefunds
