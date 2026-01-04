'use client'

import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  IndianRupee,
  Calendar,
  User,
  CreditCard,
  Receipt,
  CheckCircle,
  AlertCircle,
  Download,
  Printer,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock payment data
const paymentsData: Record<string, {
  id: string
  client: { id: string; name: string; phone: string; email: string }
  amount: number
  date: string
  method: 'UPI' | 'Cash' | 'Card' | 'Bank Transfer'
  status: 'paid' | 'partial' | 'pending' | 'refunded'
  reference: string
  membership: string
  notes?: string
  receivedBy: string
}> = {
  '45': {
    id: '45',
    client: { id: '2', name: 'Meera Singh', phone: '9876500002', email: 'meera.s@email.com' },
    amount: 4500,
    date: '2026-01-02',
    method: 'UPI',
    status: 'paid',
    reference: 'UPI-202601021045',
    membership: 'Monthly Unlimited',
    notes: 'January 2026 membership renewal',
    receivedBy: 'Priya Sharma',
  },
  '44': {
    id: '44',
    client: { id: '1', name: 'Arjun Reddy', phone: '9876500001', email: 'arjun.r@email.com' },
    amount: 4500,
    date: '2025-12-05',
    method: 'Cash',
    status: 'paid',
    reference: 'CASH-202512051530',
    membership: 'Monthly Unlimited',
    receivedBy: 'Priya Sharma',
  },
  '43': {
    id: '43',
    client: { id: '5', name: 'Riya Sharma', phone: '9876500005', email: 'riya.s@email.com' },
    amount: 2000,
    date: '2026-01-01',
    method: 'UPI',
    status: 'partial',
    reference: 'UPI-202601011200',
    membership: 'Monthly Unlimited',
    notes: 'Partial payment - ₹2,500 pending',
    receivedBy: 'Priya Sharma',
  },
}

export default function PaymentDetailPage() {
  const params = useParams()
  const paymentId = params.id as string
  const payment = paymentsData[paymentId]

  if (!payment) {
    return (
      <div className="space-y-6">
        <Link
          href="/payments"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Payments
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Payment Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The payment record you're looking for doesn't exist.
          </p>
          <Link href="/payments">
            <Button variant="primary">View All Payments</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <Badge variant="success">Paid</Badge>
      case 'partial':
        return <Badge variant="warning">Partial</Badge>
      case 'pending':
        return <Badge variant="error">Pending</Badge>
      case 'refunded':
        return <Badge variant="info">Refunded</Badge>
      default:
        return <Badge variant="neutral">{status}</Badge>
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'UPI':
        return '📱'
      case 'Cash':
        return '💵'
      case 'Card':
        return '💳'
      case 'Bank Transfer':
        return '🏦'
      default:
        return '💰'
    }
  }

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/payments"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Payments
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-status-success/10 flex items-center justify-center">
            <Receipt className="h-8 w-8 text-status-success" />
          </div>
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-h1 text-text-primary">Payment #{payment.id}</h1>
              {getStatusBadge(payment.status)}
            </div>
            <p className="text-body text-text-secondary mt-1">
              {new Date(payment.date).toLocaleDateString('en-IN', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={Printer}>
            Print
          </Button>
          <Button variant="secondary" icon={Download}>
            Download
          </Button>
        </div>
      </div>

      {/* Receipt Card */}
      <Card className="max-w-2xl mx-auto">
        {/* Receipt Header */}
        <div className="text-center pb-6 border-b border-border">
          <div className="w-12 h-12 rounded-xl bg-sage mx-auto flex items-center justify-center mb-3">
            <span className="text-white font-bold text-xl">A</span>
          </div>
          <h2 className="text-h2 text-text-primary">AstraYoga Studio</h2>
          <p className="text-body-sm text-text-secondary">Payment Receipt</p>
        </div>

        {/* Amount */}
        <div className="text-center py-6 border-b border-border">
          <p className="text-body-sm text-text-secondary mb-1">Amount Received</p>
          <p className="text-4xl font-semibold text-sage-deep">
            ₹{payment.amount.toLocaleString()}
          </p>
          {payment.status === 'partial' && (
            <p className="text-body-sm text-status-warning mt-2">Partial Payment</p>
          )}
        </div>

        {/* Details */}
        <div className="py-6 space-y-4">
          {/* Client */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">Client</span>
            <Link
              href={`/clients/${payment.client.id}`}
              className="flex items-center gap-2 text-body font-medium text-sage-deep hover:underline"
            >
              <Avatar name={payment.client.name} size="sm" />
              {payment.client.name}
            </Link>
          </div>

          {/* Membership */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">For</span>
            <span className="text-body font-medium text-text-primary">{payment.membership}</span>
          </div>

          {/* Date */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">Date</span>
            <span className="text-body font-medium text-text-primary">
              {new Date(payment.date).toLocaleDateString('en-IN')}
            </span>
          </div>

          {/* Method */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">Method</span>
            <span className="text-body font-medium text-text-primary">
              {getMethodIcon(payment.method)} {payment.method}
            </span>
          </div>

          {/* Reference */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">Reference</span>
            <span className="text-body font-mono text-text-primary">{payment.reference}</span>
          </div>

          {/* Received By */}
          <div className="flex items-center justify-between">
            <span className="text-body text-text-secondary">Received By</span>
            <span className="text-body font-medium text-text-primary">{payment.receivedBy}</span>
          </div>

          {/* Notes */}
          {payment.notes && (
            <div className="pt-4 border-t border-border">
              <p className="text-body-sm text-text-secondary mb-1">Notes</p>
              <p className="text-body text-text-primary">{payment.notes}</p>
            </div>
          )}
        </div>

        {/* Status Banner */}
        <div className={`p-4 rounded-lg flex items-center gap-3 ${
          payment.status === 'paid'
            ? 'bg-status-success/10'
            : payment.status === 'partial'
            ? 'bg-status-warning/10'
            : 'bg-status-error/10'
        }`}>
          {payment.status === 'paid' ? (
            <CheckCircle className="h-6 w-6 text-status-success" />
          ) : (
            <AlertCircle className={`h-6 w-6 ${payment.status === 'partial' ? 'text-status-warning' : 'text-status-error'}`} />
          )}
          <div>
            <p className={`text-body font-medium ${
              payment.status === 'paid'
                ? 'text-status-success'
                : payment.status === 'partial'
                ? 'text-status-warning'
                : 'text-status-error'
            }`}>
              {payment.status === 'paid'
                ? 'Payment Completed'
                : payment.status === 'partial'
                ? 'Partial Payment Received'
                : 'Payment Pending'}
            </p>
            <p className="text-body-sm text-text-secondary">
              {payment.status === 'paid'
                ? 'Thank you for your payment'
                : payment.status === 'partial'
                ? 'Balance amount pending'
                : 'Payment awaiting confirmation'}
            </p>
          </div>
        </div>
      </Card>

      {/* Actions */}
      {payment.status === 'partial' && (
        <div className="max-w-2xl mx-auto">
          <Card className="bg-status-warning/5 border-status-warning/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-text-primary">Balance Pending</p>
                <p className="text-body-sm text-text-secondary">Record the remaining payment</p>
              </div>
              <Link href={`/payments/new?clientId=${payment.client.id}`}>
                <Button variant="primary" icon={CreditCard}>
                  Record Balance
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

