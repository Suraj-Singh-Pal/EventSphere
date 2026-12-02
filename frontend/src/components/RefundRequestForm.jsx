
import { useState } from 'react'
import { requestRefund } from '../services/refundService'

function RefundRequestForm({ bookingId, onSuccess }) {
  const [isOpen, setIsOpen] = useState(false)
  const [reason, setReason] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedReason = reason.trim()

    if (!trimmedReason) {
      setError('Please enter a refund reason.')
      return
    }

    try {
      setLoading(true)
      setError('')
      setSuccess('')

      await requestRefund(bookingId, trimmedReason)

      setSuccess('Refund request submitted successfully.')
      setReason('')
      setIsOpen(false)

      if (onSuccess) {
        onSuccess()
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Unable to submit refund request. Please try again.'
      )
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mt-5 border-t border-violet-100 pt-5">
      {success && (
        <p
          role="status"
          className="mb-3 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-semibold text-emerald-700"
        >
          {success}
        </p>
      )}

      {!isOpen ? (
        <button
          type="button"
          onClick={() => {
            setError('')
            setIsOpen(true)
          }}
          className="min-h-11 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-700 transition hover:bg-orange-100"
        >
          Request Refund
        </button>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor={`refund-reason-${bookingId}`}
              className="block text-sm font-extrabold text-gray-900"
            >
              Reason for refund
            </label>

            <textarea
              id={`refund-reason-${bookingId}`}
              value={reason}
              onChange={(event) => setReason(event.target.value)}
              maxLength={500}
              rows={4}
              required
              placeholder="Please explain why you want to request a refund..."
              className="mt-2 w-full rounded-xl border border-violet-200 bg-white p-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-violet-500 focus:ring-2 focus:ring-violet-100"
            />

            <p className="mt-1 text-right text-xs text-gray-500">
              {reason.length}/500 characters
            </p>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 px-3 py-2 text-sm font-semibold text-red-700"
            >
              {error}
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            <button
              type="submit"
              disabled={loading || !reason.trim()}
              className="min-h-11 rounded-xl bg-gradient-to-r from-violet-700 to-indigo-800 px-5 py-3 text-sm font-bold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? 'Submitting...' : 'Submit Refund Request'}
            </button>

            <button
              type="button"
              onClick={() => {
                setIsOpen(false)
                setReason('')
                setError('')
              }}
              disabled={loading}
              className="min-h-11 rounded-xl border border-gray-200 bg-white px-5 py-3 text-sm font-bold text-gray-600 transition hover:bg-gray-50 disabled:opacity-60"
            >
              Cancel
            </button>
          </div>
        </form>
      )}
    </div>
  )
}

export default RefundRequestForm
