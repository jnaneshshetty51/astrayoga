'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  Plus,
  Search,
  Filter,
  IndianRupee,
  Download,
  Calendar,
  CheckCircle,
  Clock,
  AlertCircle,
  AlertTriangle,
} from 'lucide-react'
import { Button, Card, Badge, Avatar, StatCard, SkeletonTable } from '@/components/ui'
import ExportModal from '@/components/ExportModal'
import { ExportColumn, formatters } from '@/utils/export'
import { usePaymentHistory } from '@/hooks/usePayments'

// Export columns configuration
const paymentExportColumns: ExportColumn[] = [
  { key: 'reference', header: 'Reference' },
  { key: 'client', header: 'Client' },
  { key: 'amount', header: 'Amount', formatter: formatters.currency },
  { key: 'mode', header: 'Payment Mode' },
  { key: 'membership', header: 'For' },
  { key: 'date', header: 'Date', formatter: formatters.date },
  { key: 'time', header: 'Time' },
  { key: 'status', header: 'Status', formatter: formatters.capitalize },
]

const filters = ['All', 'Today', 'This Week', 'This Month', 'Pending']
const modes = ['All Modes', 'UPI', 'Cash', 'Card', 'Bank Transfer']

export default function PaymentsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [activeMode, setActiveMode] = useState('All Modes')
  const [searchQuery, setSearchQuery] = useState('')
  const [showExportModal, setShowExportModal] = useState(false)

  // Fetch payments from API
  const { data: paymentsData, isLoading: paymentsLoading, error: paymentsError } = usePaymentHistory()

  // Transform API data to match UI format
  const payments = useMemo(() => {
    if (!paymentsData) return []
    
    // Handle both array and paginated response
    const paymentList = Array.isArray(paymentsData) ? paymentsData : paymentsData.items
    
    return paymentList.map((payment) => {
      const date = new Date(payment.createdAt)
      const dateStr = date.toISOString().split('T')[0]
      const timeStr = date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true })
      
      // Map paymentMethod to mode
      const modeMap: Record<string, string> = {
        'upi': 'UPI',
        'card': 'Card',
        'netbanking': 'Bank Transfer',
        'wallet': 'UPI',
        'cash': 'Cash',
      }
      const mode = modeMap[payment.paymentMethod.toLowerCase()] || payment.paymentMethod
      
      // Generate reference from transactionId or razorpayPaymentId
      const reference = payment.transactionId || payment.razorpayPaymentId || payment.id.substring(0, 8).toUpperCase()
      
      return {
        id: payment.id,
        client: `User ${payment.userId.substring(0, 8)}`, // Placeholder - API doesn't include client name
        amount: payment.amount,
        mode,
        status: payment.status,
        date: dateStr,
        time: timeStr,
        membership: payment.membershipId ? 'Membership' : 'Other', // Placeholder
        reference: `PAY-${reference}`,
      }
    })
  }, [paymentsData])

  const totalCollection = payments
    .filter((p) => p.status === 'completed')
    .reduce((sum, p) => sum + p.amount, 0)

  const pendingAmount = payments
    .filter((p) => p.status === 'pending')
    .reduce((sum, p) => sum + p.amount, 0)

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

  const getModeBadge = (mode: string) => {
    const colors: Record<string, string> = {
      UPI: 'bg-status-info/20 text-text-primary',
      Cash: 'bg-status-success/20 text-sage-deep',
      Card: 'bg-status-warning/20 text-text-primary',
      'Bank Transfer': 'bg-sage-tint text-sage-deep',
    }
    return (
      <span className={`px-2 py-0.5 rounded text-body-sm font-medium ${colors[mode]}`}>
        {mode}
      </span>
    )
  }

  const filteredPayments = payments.filter((p) =>
    p.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.reference.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="space-y-6">
      {/* Export Modal */}
      <ExportModal
        isOpen={showExportModal}
        onClose={() => setShowExportModal(false)}
        title="Export Payments"
        description="Download payment records as CSV or JSON"
        data={payments}
        columns={paymentExportColumns}
        filename="astrayoga_payments"
        showDateFilter={true}
      />

      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Payments</h1>
          <p className="text-body text-text-secondary mt-1">
            {paymentsLoading
              ? 'Loading payments...'
              : `${payments.length} total payments · ₹${totalCollection.toLocaleString()} collected`}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button 
            variant="secondary" 
            icon={Download}
            onClick={() => setShowExportModal(true)}
          >
            Export
          </Button>
          <Link href="/payments/new">
            <Button variant="primary" icon={Plus}>
              Record Payment
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Today's Collection"
          value={`₹${(16500).toLocaleString()}`}
          subtitle="2 payments"
          icon={IndianRupee}
          accent
        />
        <StatCard
          title="This Month"
          value={`₹${totalCollection.toLocaleString()}`}
          subtitle={`${payments.filter((p) => p.status === 'completed').length} payments`}
          icon={Calendar}
        />
        <StatCard
          title="Pending"
          value={`₹${pendingAmount.toLocaleString()}`}
          subtitle={`${payments.filter((p) => p.status === 'pending').length} payments`}
          icon={Clock}
        />
        <StatCard
          title="Outstanding Dues"
          value="₹13,500"
          subtitle="3 clients"
          icon={AlertCircle}
        />
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <select
            value={activeMode}
            onChange={(e) => setActiveMode(e.target.value)}
            className="px-4 py-2 bg-white border border-border rounded-button text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          >
            {modes.map((mode) => (
              <option key={mode} value={mode}>
                {mode}
              </option>
            ))}
          </select>

          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Search payments..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
            />
          </div>
        </div>
      </div>

      {/* Payments Table */}
      <Card padding="none">
        {paymentsLoading ? (
          <div className="p-6">
            <SkeletonTable rows={5} cols={7} />
          </div>
        ) : paymentsError ? (
          <div className="p-12 text-center">
            <AlertTriangle className="h-12 w-12 text-status-error mx-auto mb-4" />
            <h3 className="text-h3 text-text-primary mb-2">Error loading payments</h3>
            <p className="text-body text-text-secondary mb-6">
              {paymentsError instanceof Error ? paymentsError.message : 'Failed to load payments'}
            </p>
            <Button variant="primary" onClick={() => window.location.reload()}>
              Retry
            </Button>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="bg-sage-tint/50">
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Client
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Amount
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Mode
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    For
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Date & Time
                  </th>
                  <th className="px-5 py-3 text-left text-body-sm font-medium text-text-secondary">
                    Status
                  </th>
                  <th className="px-5 py-3 text-right text-body-sm font-medium text-text-secondary">
                    Reference
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredPayments.map((payment, index) => (
                <tr
                  key={payment.id}
                  className="hover:bg-sage-tint/30 transition-colors animate-slide-up cursor-pointer"
                  style={{ animationDelay: `${index * 50}ms` }}
                  onClick={() => window.location.href = `/payments/${payment.id}`}
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <Avatar name={payment.client} size="sm" />
                      <span className="text-body font-medium text-text-primary">
                        {payment.client}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4">
                    <span className="text-financial text-text-primary">
                      ₹{payment.amount.toLocaleString()}
                    </span>
                  </td>
                  <td className="px-5 py-4">{getModeBadge(payment.mode)}</td>
                  <td className="px-5 py-4">
                    <span className="text-body text-text-secondary">
                      {payment.membership}
                    </span>
                  </td>
                  <td className="px-5 py-4">
                    <p className="text-body text-text-primary">
                      {new Date(payment.date).toLocaleDateString('en-IN', {
                        day: 'numeric',
                        month: 'short',
                        year: 'numeric',
                      })}
                    </p>
                    <p className="text-body-sm text-text-secondary">{payment.time}</p>
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2">
                      {getStatusIcon(payment.status)}
                      <span
                        className={`text-body capitalize ${
                          payment.status === 'completed'
                            ? 'text-status-success'
                            : payment.status === 'pending'
                            ? 'text-status-warning'
                            : 'text-text-secondary'
                        }`}
                      >
                        {payment.status}
                      </span>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-right">
                    <span className="text-body-sm text-text-secondary font-mono">
                      {payment.reference}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          </div>
        )}
      </Card>
    </div>
  )
}
