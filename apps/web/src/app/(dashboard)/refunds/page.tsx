'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Search,
  Filter,
  CheckCircle,
  XCircle,
  Clock,
  IndianRupee,
  AlertTriangle,
  Eye,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input, SkeletonCard, SkeletonTable } from '@/components/ui'
import { useRefundRequests, useProcessRefund } from '@/hooks/useRefunds'
import { toast } from '@/lib/toast'
import type { RefundRequest } from '@/lib/api/types'

type RefundStatus = 'pending' | 'approved' | 'rejected' | 'processed' | 'all'

export default function RefundsPage() {
  const [selectedStatus, setSelectedStatus] = useState<RefundStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedRefund, setSelectedRefund] = useState<RefundRequest | null>(null)
  const [showProcessModal, setShowProcessModal] = useState(false)
  const [action, setAction] = useState<'approve' | 'reject'>('approve')
  const [notes, setNotes] = useState('')
  const [rejectionReason, setRejectionReason] = useState('')

  const params = selectedStatus === 'all'
    ? undefined
    : { status: selectedStatus as RefundRequest['status'] }

  const { data: refundsData, isLoading } = useRefundRequests(params)
  const processRefundMutation = useProcessRefund()

  const refunds = Array.isArray(refundsData)
    ? refundsData
    : refundsData?.items || []

  const filteredRefunds = refunds.filter((refund) => {
    const query = searchQuery.toLowerCase()
    return (
      refund.id.toLowerCase().includes(query) ||
      refund.bookingId.toLowerCase().includes(query) ||
      refund.paymentId.toLowerCase().includes(query) ||
      refund.reason.toLowerCase().includes(query)
    )
  })

  const handleProcessRefund = (refund: RefundRequest, actionType: 'approve' | 'reject') => {
    setSelectedRefund(refund)
    setAction(actionType)
    setNotes('')
    setRejectionReason('')
    setShowProcessModal(true)
  }

  const confirmProcess = async () => {
    if (!selectedRefund) return

    if (action === 'reject' && !rejectionReason.trim()) {
      toast.error('Please provide a reason for rejection')
      return
    }

    try {
      await processRefundMutation.mutateAsync({
        id: selectedRefund.id,
        data: {
          action,
          notes: notes.trim() || undefined,
          rejectionReason: action === 'reject' ? rejectionReason.trim() : undefined,
        },
      })
      setShowProcessModal(false)
      setSelectedRefund(null)
      // Toast notification is handled in the hook
    } catch (error) {
      // Error toast is handled in the hook
    }
  }

  const getStatusBadge = (status: RefundRequest['status']) => {
    const variants = {
      pending: { variant: 'warning' as const, label: 'Pending' },
      approved: { variant: 'info' as const, label: 'Approved' },
      rejected: { variant: 'error' as const, label: 'Rejected' },
      processed: { variant: 'success' as const, label: 'Processed' },
    }
    const config = variants[status]
    return <Badge variant={config.variant} size="sm">{config.label}</Badge>
  }

  const pendingCount = refunds.filter((r) => r.status === 'pending').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/dashboard" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Refund Management</h1>
          <p className="text-body text-text-secondary mt-1">
            Review and process refund requests
          </p>
        </div>
        {pendingCount > 0 && (
          <Badge variant="warning" size="md">
            {pendingCount} Pending
          </Badge>
        )}
      </div>

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
              <Input
                placeholder="Search by ID, booking ID, or payment ID..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
          </div>
          <div className="flex gap-2">
            {(['all', 'pending', 'approved', 'rejected', 'processed'] as RefundStatus[]).map((status) => (
              <Button
                key={status}
                variant={selectedStatus === status ? 'primary' : 'secondary'}
                size="sm"
                onClick={() => setSelectedStatus(status)}
              >
                {status === 'all' ? 'All' : status.charAt(0).toUpperCase() + status.slice(1)}
              </Button>
            ))}
          </div>
        </div>
      </Card>

      {/* Refunds List */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Refund Requests" />
        </div>
        {isLoading ? (
          <div className="p-5">
            <SkeletonTable rows={5} cols={6} />
          </div>
        ) : filteredRefunds.length === 0 ? (
          <div className="p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <p className="text-body text-text-secondary">No refund requests found</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {filteredRefunds.map((refund) => (
              <div key={refund.id} className="p-5 hover:bg-sage-tint/30 transition-colors">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <h3 className="text-body font-medium text-text-primary">
                        Refund #{refund.id.slice(-8)}
                      </h3>
                      {getStatusBadge(refund.status)}
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
                      <div>
                        <p className="text-body-sm text-text-secondary">Amount</p>
                        <p className="text-body font-medium text-text-primary mt-1">
                          ₹{refund.amount.toLocaleString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-body-sm text-text-secondary">Booking ID</p>
                        <p className="text-body font-medium text-text-primary mt-1">
                          {refund.bookingId.slice(-8)}
                        </p>
                      </div>
                      <div>
                        <p className="text-body-sm text-text-secondary">Requested</p>
                        <p className="text-body font-medium text-text-primary mt-1">
                          {new Date(refund.requestedAt).toLocaleDateString('en-IN', {
                            month: 'short',
                            day: 'numeric',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit',
                          })}
                        </p>
                      </div>
                    </div>
                    <div className="mt-3">
                      <p className="text-body-sm text-text-secondary">Reason</p>
                      <p className="text-body text-text-primary mt-1">{refund.reason}</p>
                    </div>
                    {refund.processedAt && (
                      <div className="mt-2">
                        <p className="text-body-sm text-text-secondary">
                          Processed: {new Date(refund.processedAt).toLocaleDateString('en-IN')}
                          {refund.processedBy && ` by ${refund.processedBy}`}
                        </p>
                      </div>
                    )}
                  </div>
                  {refund.status === 'pending' && (
                    <div className="flex flex-col gap-2 ml-4">
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleProcessRefund(refund, 'approve')}
                        icon={CheckCircle}
                      >
                        Approve
                      </Button>
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleProcessRefund(refund, 'reject')}
                        icon={XCircle}
                      >
                        Reject
                      </Button>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Process Modal */}
      {showProcessModal && selectedRefund && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader
              title={action === 'approve' ? 'Approve Refund' : 'Reject Refund'}
              action={
                <button
                  onClick={() => setShowProcessModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              }
            />
            <div className="mt-4 space-y-4">
              <div className="p-4 bg-sand rounded-lg">
                <div className="flex justify-between items-center mb-2">
                  <p className="text-body-sm text-text-secondary">Refund Amount</p>
                  <p className="text-body font-semibold text-text-primary">
                    ₹{selectedRefund.amount.toLocaleString()}
                  </p>
                </div>
                <div className="flex justify-between items-center">
                  <p className="text-body-sm text-text-secondary">Booking ID</p>
                  <p className="text-body-sm text-text-primary">{selectedRefund.bookingId.slice(-8)}</p>
                </div>
              </div>

              {action === 'reject' && (
                <div>
                  <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                    Rejection Reason <span className="text-status-error">*</span>
                  </label>
                  <textarea
                    value={rejectionReason}
                    onChange={(e) => setRejectionReason(e.target.value)}
                    placeholder="Please provide a reason for rejection..."
                    rows={3}
                    className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                    required
                  />
                </div>
              )}

              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Notes (Optional)
                </label>
                <textarea
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Add any additional notes..."
                  rows={3}
                  className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                />
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <Button
                  variant="secondary"
                  className="flex-1"
                  onClick={() => setShowProcessModal(false)}
                >
                  Cancel
                </Button>
                <Button
                  variant={action === 'approve' ? 'primary' : 'secondary'}
                  className="flex-1"
                  onClick={confirmProcess}
                  disabled={processRefundMutation.isPending || (action === 'reject' && !rejectionReason.trim())}
                >
                  {processRefundMutation.isPending
                    ? 'Processing...'
                    : action === 'approve'
                      ? 'Approve Refund'
                      : 'Reject Refund'}
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

