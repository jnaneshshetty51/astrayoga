'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Phone,
  Mail,
  Calendar,
  IndianRupee,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  Edit2,
  RefreshCcw,
  CreditCard,
  UserX,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar, StatCard } from '@/components/ui'

// Mock client data
const clientsData: Record<string, {
  id: string
  name: string
  phone: string
  email: string
  status: 'active' | 'inactive' | 'expired'
  joinDate: string
  membership: {
    plan: string
    startDate: string
    endDate: string
    amount: number
    status: 'active' | 'expiring' | 'expired'
  }
  payments: { id: number; date: string; amount: number; method: string; status: string }[]
  attendance: { date: string; className: string; status: 'present' | 'absent' }[]
  balance: number
}> = {
  '1': {
    id: '1',
    name: 'Arjun Reddy',
    phone: '9876500001',
    email: 'arjun.r@email.com',
    status: 'active',
    joinDate: '2025-06-15',
    membership: {
      plan: 'Monthly Unlimited',
      startDate: '2025-12-05',
      endDate: '2026-01-05',
      amount: 4500,
      status: 'expiring',
    },
    payments: [
      { id: 1, date: '2025-12-05', amount: 4500, method: 'UPI', status: 'paid' },
      { id: 2, date: '2025-11-05', amount: 4500, method: 'Cash', status: 'paid' },
    ],
    attendance: [
      { date: '2026-01-02', className: 'Morning Flow', status: 'present' },
      { date: '2026-01-01', className: 'Power Yoga', status: 'present' },
      { date: '2025-12-31', className: 'Morning Flow', status: 'absent' },
      { date: '2025-12-30', className: 'Meditation', status: 'present' },
    ],
    balance: 0,
  },
  '3': {
    id: '3',
    name: 'Vikram Joshi',
    phone: '9876500003',
    email: 'vikram.j@email.com',
    status: 'active',
    joinDate: '2025-08-20',
    membership: {
      plan: 'Monthly Unlimited',
      startDate: '2025-12-15',
      endDate: '2026-01-15',
      amount: 4500,
      status: 'active',
    },
    payments: [
      { id: 1, date: '2025-12-15', amount: 0, method: 'Pending', status: 'overdue' },
    ],
    attendance: [
      { date: '2026-01-02', className: 'Power Yoga', status: 'present' },
      { date: '2026-01-01', className: 'Morning Flow', status: 'present' },
    ],
    balance: 4500,
  },
  '7': {
    id: '7',
    name: 'Karan Mehta',
    phone: '9876500007',
    email: 'karan.m@email.com',
    status: 'active',
    joinDate: '2025-09-10',
    membership: {
      plan: 'Quarterly Plan',
      startDate: '2025-10-01',
      endDate: '2026-01-01',
      amount: 12000,
      status: 'expired',
    },
    payments: [
      { id: 1, date: '2025-10-01', amount: 9000, method: 'UPI', status: 'partial' },
    ],
    attendance: [
      { date: '2025-12-30', className: 'Gentle Stretch', status: 'present' },
      { date: '2025-12-28', className: 'Morning Flow', status: 'absent' },
    ],
    balance: 3000,
  },
  '8': {
    id: '8',
    name: 'Neha Gupta',
    phone: '9876500008',
    email: 'neha.g@email.com',
    status: 'expired',
    joinDate: '2025-07-01',
    membership: {
      plan: 'Monthly Unlimited',
      startDate: '2025-11-30',
      endDate: '2025-12-30',
      amount: 4500,
      status: 'expired',
    },
    payments: [
      { id: 1, date: '2025-11-30', amount: 4500, method: 'Card', status: 'paid' },
    ],
    attendance: [
      { date: '2025-12-28', className: 'Meditation', status: 'present' },
      { date: '2025-12-26', className: 'Morning Flow', status: 'present' },
    ],
    balance: 0,
  },
}

export default function ClientDetailPage() {
  const params = useParams()
  const clientId = params.id as string
  const client = clientsData[clientId]

  if (!client) {
    return (
      <div className="space-y-6">
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Clients
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Client Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The client you're looking for doesn't exist or has been removed.
          </p>
          <Link href="/clients">
            <Button variant="primary">View All Clients</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'active':
        return <Badge variant="success">Active</Badge>
      case 'expiring':
        return <Badge variant="warning">Expiring Soon</Badge>
      case 'expired':
        return <Badge variant="error">Expired</Badge>
      case 'inactive':
        return <Badge variant="neutral">Inactive</Badge>
      default:
        return <Badge variant="neutral">{status}</Badge>
    }
  }

  const daysUntilExpiry = Math.ceil(
    (new Date(client.membership.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
  )

  const attendanceRate = Math.round(
    (client.attendance.filter((a) => a.status === 'present').length / client.attendance.length) * 100
  )

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/clients"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Clients
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={client.name} size="lg" />
          <div>
            <div className="flex items-center gap-3">
              <h1 className="text-h1 text-text-primary">{client.name}</h1>
              {getStatusBadge(client.membership.status)}
            </div>
            <p className="text-body text-text-secondary mt-1">
              Member since {new Date(client.joinDate).toLocaleDateString('en-IN', {
                month: 'short',
                year: 'numeric',
              })}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {client.balance > 0 && (
            <Link href={`/payments/new?clientId=${client.id}`}>
              <Button variant="primary" icon={CreditCard}>
                Record Payment
              </Button>
            </Link>
          )}
          {client.membership.status === 'expiring' || client.membership.status === 'expired' ? (
            <Button variant="primary" icon={RefreshCcw}>
              Renew Membership
            </Button>
          ) : null}
          <Button variant="secondary" icon={Edit2}>
            Edit
          </Button>
        </div>
      </div>

      {/* Alert Banner */}
      {client.balance > 0 && (
        <Card className="border-2 border-status-error/30 bg-status-error/5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="h-6 w-6 text-status-error" />
              <div>
                <p className="text-body font-medium text-text-primary">Outstanding Balance</p>
                <p className="text-body-sm text-text-secondary">
                  ₹{client.balance.toLocaleString()} pending payment
                </p>
              </div>
            </div>
            <Link href={`/payments/new?clientId=${client.id}&amount=${client.balance}`}>
              <Button variant="secondary" size="sm">
                Record Payment
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Membership"
          value={client.membership.plan}
          subtitle={`${daysUntilExpiry > 0 ? daysUntilExpiry : 0} days left`}
          icon={Calendar}
        />
        <StatCard
          title="Attendance Rate"
          value={`${attendanceRate}%`}
          subtitle={`${client.attendance.length} classes tracked`}
          icon={CheckCircle}
          accent
        />
        <StatCard
          title="Total Paid"
          value={`₹${client.payments.filter(p => p.status === 'paid').reduce((sum, p) => sum + p.amount, 0).toLocaleString()}`}
          subtitle="All time"
          icon={IndianRupee}
        />
        <StatCard
          title="Balance Due"
          value={`₹${client.balance.toLocaleString()}`}
          subtitle={client.balance > 0 ? 'Overdue' : 'No dues'}
          icon={CreditCard}
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Membership Details */}
          <Card>
            <CardHeader
              title="Membership Details"
              action={
                <Button variant="ghost" size="sm" icon={RefreshCcw}>
                  Renew
                </Button>
              }
            />
            <div className="mt-4 grid grid-cols-2 gap-4">
              <div className="p-3 bg-sage-tint rounded-lg">
                <p className="text-body-sm text-text-secondary">Plan</p>
                <p className="text-body font-medium text-text-primary">{client.membership.plan}</p>
              </div>
              <div className="p-3 bg-sage-tint rounded-lg">
                <p className="text-body-sm text-text-secondary">Amount</p>
                <p className="text-body font-medium text-text-primary">₹{client.membership.amount.toLocaleString()}</p>
              </div>
              <div className="p-3 bg-sage-tint rounded-lg">
                <p className="text-body-sm text-text-secondary">Start Date</p>
                <p className="text-body font-medium text-text-primary">
                  {new Date(client.membership.startDate).toLocaleDateString('en-IN')}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${client.membership.status === 'expired' ? 'bg-status-error/10' : client.membership.status === 'expiring' ? 'bg-status-warning/10' : 'bg-sage-tint'}`}>
                <p className="text-body-sm text-text-secondary">End Date</p>
                <p className={`text-body font-medium ${client.membership.status === 'expired' ? 'text-status-error' : client.membership.status === 'expiring' ? 'text-status-warning' : 'text-text-primary'}`}>
                  {new Date(client.membership.endDate).toLocaleDateString('en-IN')}
                </p>
              </div>
            </div>
          </Card>

          {/* Recent Attendance */}
          <Card>
            <CardHeader
              title="Recent Attendance"
              subtitle={`${attendanceRate}% attendance rate`}
              action={
                <Link href="/attendance">
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </Link>
              }
            />
            <div className="mt-4 space-y-2">
              {client.attendance.map((record, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg ${
                    record.status === 'present' ? 'bg-status-success/5' : 'bg-status-error/5'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    {record.status === 'present' ? (
                      <CheckCircle className="h-5 w-5 text-status-success" />
                    ) : (
                      <XCircle className="h-5 w-5 text-status-error" />
                    )}
                    <div>
                      <p className="text-body text-text-primary">{record.className}</p>
                      <p className="text-body-sm text-text-secondary">
                        {new Date(record.date).toLocaleDateString('en-IN', {
                          weekday: 'short',
                          day: 'numeric',
                          month: 'short',
                        })}
                      </p>
                    </div>
                  </div>
                  <Badge variant={record.status === 'present' ? 'success' : 'error'} size="sm">
                    {record.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>

          {/* Payment History */}
          <Card>
            <CardHeader
              title="Payment History"
              action={
                <Link href={`/payments?clientId=${client.id}`}>
                  <Button variant="ghost" size="sm">
                    View All
                  </Button>
                </Link>
              }
            />
            <div className="mt-4 space-y-2">
              {client.payments.map((payment) => (
                <div
                  key={payment.id}
                  className="flex items-center justify-between p-3 bg-sage-tint/50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${payment.status === 'paid' ? 'bg-status-success/10' : payment.status === 'overdue' ? 'bg-status-error/10' : 'bg-status-warning/10'}`}>
                      <IndianRupee className={`h-4 w-4 ${payment.status === 'paid' ? 'text-status-success' : payment.status === 'overdue' ? 'text-status-error' : 'text-status-warning'}`} />
                    </div>
                    <div>
                      <p className="text-body font-medium text-text-primary">
                        ₹{payment.amount.toLocaleString()}
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        {new Date(payment.date).toLocaleDateString('en-IN')} · {payment.method}
                      </p>
                    </div>
                  </div>
                  <Badge
                    variant={payment.status === 'paid' ? 'success' : payment.status === 'overdue' ? 'error' : 'warning'}
                    size="sm"
                  >
                    {payment.status}
                  </Badge>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Contact Info */}
          <Card>
            <CardHeader title="Contact" />
            <div className="mt-4 space-y-3">
              <a
                href={`tel:${client.phone}`}
                className="flex items-center gap-3 p-3 bg-sage-tint rounded-lg hover:bg-sage-soft transition-colors"
              >
                <Phone className="h-5 w-5 text-sage-deep" />
                <span className="text-body text-text-primary">{client.phone}</span>
              </a>
              <a
                href={`mailto:${client.email}`}
                className="flex items-center gap-3 p-3 bg-sage-tint rounded-lg hover:bg-sage-soft transition-colors"
              >
                <Mail className="h-5 w-5 text-sage-deep" />
                <span className="text-body text-text-primary">{client.email}</span>
              </a>
            </div>
          </Card>

          {/* Quick Actions */}
          <Card>
            <CardHeader title="Quick Actions" />
            <div className="mt-4 space-y-2">
              <Link href={`/payments/new?clientId=${client.id}`}>
                <Button variant="secondary" className="w-full justify-start" icon={CreditCard}>
                  Record Payment
                </Button>
              </Link>
              <Button variant="secondary" className="w-full justify-start" icon={RefreshCcw}>
                Renew Membership
              </Button>
              <Button variant="secondary" className="w-full justify-start" icon={Calendar}>
                Book Class
              </Button>
              <Link href={`/attendance/adjust?clientId=${client.id}`}>
                <Button variant="secondary" className="w-full justify-start" icon={UserX}>
                  Adjust Attendance
                </Button>
              </Link>
            </div>
          </Card>

          {/* Membership Expiry Warning */}
          {(client.membership.status === 'expiring' || client.membership.status === 'expired') && (
            <Card className={`border-2 ${client.membership.status === 'expired' ? 'border-status-error/30 bg-status-error/5' : 'border-status-warning/30 bg-status-warning/5'}`}>
              <div className="flex items-start gap-3">
                <Clock className={`h-5 w-5 flex-shrink-0 mt-0.5 ${client.membership.status === 'expired' ? 'text-status-error' : 'text-status-warning'}`} />
                <div>
                  <p className="text-body font-medium text-text-primary">
                    {client.membership.status === 'expired' ? 'Membership Expired' : 'Membership Expiring'}
                  </p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    {client.membership.status === 'expired'
                      ? `Expired on ${new Date(client.membership.endDate).toLocaleDateString('en-IN')}`
                      : `Expires in ${daysUntilExpiry} days`}
                  </p>
                  <Button variant="primary" size="sm" className="mt-3" icon={RefreshCcw}>
                    Renew Now
                  </Button>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

