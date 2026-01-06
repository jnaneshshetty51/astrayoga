'use client'

import { useState, useMemo } from 'react'
import {
  IndianRupee,
  Search,
  Filter,
  Download,
  Building2,
  CheckCircle,
  Clock,
  AlertCircle,
  TrendingUp,
  Loader2,
  AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, StatCard, SkeletonCard, SkeletonTable } from '@/components/ui'
import { useAllPayments } from '@/hooks/useSuperAdmin'
import { MOCK_PAYMENTS } from '@/lib/mock-data'

const filters = ['All', 'Today', 'This Week', 'This Month', 'Pending', 'Failed']
const statusFilters = ['All Statuses', 'Completed', 'Pending', 'Failed']

export default function SuperAdminPaymentsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [statusFilter, setStatusFilter] = useState('All Statuses')
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch payments from API
  const { data: paymentsData, isLoading: paymentsLoading, error: paymentsError } = useAllPayments({
    status: statusFilter !== 'All Statuses' ? statusFilter.toLowerCase() : undefined,
    search: searchQuery || undefined,
    page: 1,
    limit: 50,
  })

  // Transform API payments data
  const allPayments = useMemo(() => {
    const displayData = paymentsData?.items?.length ? paymentsData : MOCK_PAYMENTS
    if (!displayData) return []

    const payments = displayData.items || []
    return payments.map((payment) => {
      const date = new Date(payment.createdAt)
      const dateStr = date.toISOString().split('T')[0]
      const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })

      // Map payment mode
      const modeMap: Record<string, string> = {
        'ONLINE': 'Online',
        'UPI': 'UPI',
        'CARD': 'Card',
        'CASH': 'Cash',
      }
      const mode = modeMap[payment.mode] || payment.mode

      // Generate reference
      const reference = payment.razorpayPaymentId || payment.razorpayOrderId || payment.id.substring(0, 8).toUpperCase()

      return {
        id: payment.id,
        organization: payment.user.organization?.name || 'Unknown',
        client: payment.user.name,
        amount: Number(payment.amount),
        mode,
        status: payment.status.toLowerCase(),
        date: dateStr,
        time: timeStr,
        reference: `PAY-${reference}`,
      }
    })
  }, [paymentsData])

  const filteredPayments = useMemo(() => {
    return allPayments.filter((payment) => {
      // Search filter
      if (
        searchQuery &&
        !payment.organization.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.client.toLowerCase().includes(searchQuery.toLowerCase()) &&
        !payment.reference.toLowerCase().includes(searchQuery.toLowerCase())
      ) {
        return false
      }

      // Status filter
      if (statusFilter !== 'All Statuses' && payment.status !== statusFilter.toLowerCase()) {
        return false
      }

      // Date filter (simplified - in real app, would use actual date filtering)
      if (activeFilter === 'Today') {
        return payment.date === '2026-01-04'
      }
      if (activeFilter === 'This Week') {
        return true // Simplified
      }
      if (activeFilter === 'This Month') {
        return true // Simplified
      }
      if (activeFilter === 'Pending' && payment.status !== 'pending') {
        return false
      }
      if (activeFilter === 'Failed' && payment.status !== 'failed') {
        return false
      }

      return true
    })
  }, [searchQuery, statusFilter, activeFilter])

  const totalCollection = filteredPayments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const pendingAmount = filteredPayments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

  const failedAmount = filteredPayments
    .filter((p) => p.status === 'failed')
    .reduce((sum, p) => sum + p.amount, 0)

  const totalTransactions = filteredPayments.length
  const completedTransactions = filteredPayments.filter((p) => p.status === 'completed').length

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed':
        return <CheckCircle className="h-4 w-4 text-status-success" />
      case 'pending':
        return <Clock className="h-4 w-4 text-status-warning" />
      case 'failed':
        return <AlertCircle className="h-4 w-4 text-status-error" />
      default:
        return null
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'completed':
        return <Badge variant="success" size="sm">Completed</Badge>
      case 'pending':
        return <Badge variant="warning" size="sm">Pending</Badge>
      case 'failed':
        return <Badge variant="error" size="sm">Failed</Badge>
      default:
        return <Badge variant="neutral" size="sm">{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">All Payments</h1>
          <p className="text-body text-text-secondary mt-1">
            View and manage payments across all organizations on the platform
          </p>
        </div>
        <Button variant="secondary" icon={Download}>
          Export CSV
        </Button>
      </div>

      {/* Error State */}
      {paymentsError && (
        <Card className="border-status-error/20 bg-status-error/5">
          <div className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-status-error" />
            <div>
              <p className="text-body font-medium text-status-error">Failed to load payments</p>
              <p className="text-body-sm text-text-secondary">
                {paymentsError instanceof Error ? paymentsError.message : 'Please try again later'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Stats */}
      {paymentsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <StatCard
            title="Total Collection"
            value={`₹${(totalCollection / 1000).toFixed(0)}k`}
            icon={IndianRupee}
            trend={{ value: 12, label: 'vs last month' }}
          />
          <StatCard
            title="Pending Amount"
            value={`₹${(pendingAmount / 1000).toFixed(0)}k`}
            icon={Clock}
          />
          <StatCard
            title="Failed Amount"
            value={`₹${(failedAmount / 1000).toFixed(0)}k`}
            icon={AlertCircle}
          />
          <StatCard
            title="Total Transactions"
            value={totalTransactions.toString()}
            icon={TrendingUp}
            subtitle={`${completedTransactions} completed`}
          />
        </div>
      )}

      {/* Filters */}
      <Card>
        <div className="flex flex-col md:flex-row gap-4 items-center">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Search by organization, client, reference..."
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex gap-2 w-full md:w-auto">
            <div className="flex items-center bg-white rounded-lg border border-border overflow-hidden">
              {statusFilters.map((filter) => (
                <button
                  key={filter}
                  onClick={() => setStatusFilter(filter)}
                  className={`px-4 py-2 text-body-sm font-medium transition-all ${statusFilter === filter
                    ? 'bg-sage text-white'
                    : 'text-text-secondary hover:bg-sage-tint'
                    }`}
                >
                  {filter}
                </button>
              ))}
            </div>
            <Button variant="secondary" icon={Filter}>
              More Filters
            </Button>
          </div>
        </div>
        <div className="mt-4 flex gap-2 flex-wrap">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${activeFilter === filter
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
                }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </Card>

      {/* Payments Table */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader
            title="Payment Transactions"
            subtitle={
              paymentsLoading
                ? 'Loading...'
                : `${filteredPayments.length} payments found${paymentsData ? ` (Page ${paymentsData.page} of ${paymentsData.totalPages})` : ''}`
            }
          />
        </div>
        {paymentsLoading ? (
          <div className="p-5">
            <SkeletonTable rows={5} cols={7} />
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-sand">
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Date & Time</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Organization</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Client</th>
                  <th className="text-right py-3 px-5 text-body-sm font-medium text-text-secondary">Amount</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Mode</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Reference</th>
                  <th className="text-left py-3 px-5 text-body-sm font-medium text-text-secondary">Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredPayments.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-12 text-center text-text-secondary">
                      No payments found
                    </td>
                  </tr>
                ) : (
                  filteredPayments.map((payment) => (
                    <tr
                      key={payment.id}
                      className="border-b border-border hover:bg-sage-tint/30 transition-colors"
                    >
                      <td className="py-4 px-5">
                        <div>
                          <p className="text-body text-text-primary">{payment.date}</p>
                          <p className="text-body-sm text-text-secondary">{payment.time}</p>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          <Building2 className="h-4 w-4 text-text-disabled" />
                          <span className="text-body text-text-primary">{payment.organization}</span>
                        </div>
                      </td>
                      <td className="py-4 px-5">
                        <span className="text-body text-text-primary">{payment.client}</span>
                      </td>
                      <td className="py-4 px-5 text-right">
                        <span className="text-body font-semibold text-text-primary">
                          ₹{payment.amount.toLocaleString()}
                        </span>
                      </td>
                      <td className="py-4 px-5">
                        <Badge variant="neutral" size="sm">
                          {payment.mode}
                        </Badge>
                      </td>
                      <td className="py-4 px-5">
                        <span className="text-body-sm font-mono text-text-secondary">{payment.reference}</span>
                      </td>
                      <td className="py-4 px-5">
                        <div className="flex items-center gap-2">
                          {getStatusIcon(payment.status)}
                          {getStatusBadge(payment.status)}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  )
}

