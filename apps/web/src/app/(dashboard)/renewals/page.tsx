'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  RefreshCcw,
  Calendar,
  Users,
  AlertCircle,
  CheckCircle,
  Clock,
  Phone,
  ArrowRight,
  Filter,
  Search,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar, StatCard } from '@/components/ui'

type Tab = 'upcoming' | 'overdue' | 'renewed'

// Mock data
const renewals = {
  upcoming: [
    {
      id: 1,
      name: 'Arjun Reddy',
      phone: '+91 98765 43210',
      plan: 'Monthly Unlimited',
      expiresOn: 'Jan 5, 2026',
      daysLeft: 3,
      amount: 4500,
      lastContacted: null,
      attendanceRate: 85,
    },
    {
      id: 2,
      name: 'Neha Kapoor',
      phone: '+91 65432 10987',
      plan: '10-Class Pack',
      expiresOn: 'Jan 7, 2026',
      daysLeft: 5,
      amount: 3000,
      lastContacted: 'Jan 1',
      attendanceRate: 92,
    },
    {
      id: 3,
      name: 'Meera Singh',
      phone: '+91 87654 32109',
      plan: 'Quarterly Pack',
      expiresOn: 'Jan 14, 2026',
      daysLeft: 12,
      amount: 12000,
      lastContacted: null,
      attendanceRate: 78,
    },
    {
      id: 4,
      name: 'Vikram Joshi',
      phone: '+91 76543 21098',
      plan: 'Monthly Unlimited',
      expiresOn: 'Jan 24, 2026',
      daysLeft: 22,
      amount: 4500,
      lastContacted: null,
      attendanceRate: 65,
    },
    {
      id: 5,
      name: 'Riya Sharma',
      phone: '+91 54321 09876',
      plan: 'Monthly Unlimited',
      expiresOn: 'Jan 30, 2026',
      daysLeft: 28,
      amount: 4500,
      lastContacted: null,
      attendanceRate: 88,
    },
  ],
  overdue: [
    {
      id: 6,
      name: 'Karan Mehta',
      phone: '+91 43210 98765',
      plan: 'Monthly Unlimited',
      expiredOn: 'Dec 28, 2025',
      daysOverdue: 5,
      amount: 4500,
      lastContacted: 'Dec 30',
      attendanceRate: 45,
    },
    {
      id: 7,
      name: 'Pooja Gupta',
      phone: '+91 32109 87654',
      plan: '10-Class Pack',
      expiredOn: 'Dec 31, 2025',
      daysOverdue: 2,
      amount: 3000,
      lastContacted: null,
      attendanceRate: 72,
    },
  ],
  renewed: [
    {
      id: 8,
      name: 'Aditya Kumar',
      phone: '+91 21098 76543',
      plan: 'Annual',
      renewedOn: 'Jan 1, 2026',
      amount: 40000,
      previousPlan: 'Quarterly',
    },
    {
      id: 9,
      name: 'Priti Sharma',
      phone: '+91 10987 65432',
      plan: 'Monthly Unlimited',
      renewedOn: 'Dec 30, 2025',
      amount: 4500,
      previousPlan: 'Monthly Unlimited',
    },
  ],
}

export default function RenewalsPage() {
  const [activeTab, setActiveTab] = useState<Tab>('upcoming')
  const [searchQuery, setSearchQuery] = useState('')

  const upcomingValue = renewals.upcoming.reduce((sum, r) => sum + r.amount, 0)
  const overdueValue = renewals.overdue.reduce((sum, r) => sum + r.amount, 0)
  const renewedValue = renewals.renewed.reduce((sum, r) => sum + r.amount, 0)

  const urgentCount = renewals.upcoming.filter((r) => r.daysLeft <= 7).length

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Renewals</h1>
          <p className="text-body text-text-secondary mt-1">
            Track and manage membership renewals
          </p>
        </div>
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search clients..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Upcoming (30 days)"
          value={renewals.upcoming.length}
          subtitle={`₹${upcomingValue.toLocaleString()} potential`}
          icon={Calendar}
        />
        <StatCard
          title="Urgent (7 days)"
          value={urgentCount}
          subtitle="Needs attention"
          icon={AlertCircle}
          accent
        />
        <StatCard
          title="Overdue"
          value={renewals.overdue.length}
          subtitle={`₹${overdueValue.toLocaleString()} at risk`}
          icon={Clock}
        />
        <StatCard
          title="Renewed This Month"
          value={renewals.renewed.length}
          subtitle={`₹${renewedValue.toLocaleString()}`}
          icon={CheckCircle}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-card p-1 shadow-card w-fit">
        <button
          onClick={() => setActiveTab('upcoming')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'upcoming'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Upcoming ({renewals.upcoming.length})
        </button>
        <button
          onClick={() => setActiveTab('overdue')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'overdue'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Overdue ({renewals.overdue.length})
        </button>
        <button
          onClick={() => setActiveTab('renewed')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'renewed'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Recently Renewed ({renewals.renewed.length})
        </button>
      </div>

      {/* Upcoming Tab */}
      {activeTab === 'upcoming' && (
        <div className="space-y-4">
          {renewals.upcoming.map((renewal, index) => (
            <Card
              key={renewal.id}
              className={`animate-slide-up ${
                renewal.daysLeft <= 7 ? 'border-l-4 border-status-error' : ''
              }`}
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={renewal.name} size="lg" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-h3 text-text-primary">{renewal.name}</h3>
                      {renewal.daysLeft <= 3 && (
                        <Badge variant="error">Urgent</Badge>
                      )}
                      {renewal.daysLeft > 3 && renewal.daysLeft <= 7 && (
                        <Badge variant="warning">Expiring Soon</Badge>
                      )}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {renewal.plan} · Expires {renewal.expiresOn}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-body-sm text-text-secondary">
                        Attendance: {renewal.attendanceRate}%
                      </span>
                      {renewal.lastContacted && (
                        <span className="text-body-sm text-text-secondary">
                          Last contacted: {renewal.lastContacted}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className={`text-2xl font-semibold ${
                      renewal.daysLeft <= 7 ? 'text-terracotta' : 'text-text-primary'
                    }`}>
                      {renewal.daysLeft} days
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      ₹{renewal.amount.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link href={`/clients/${renewal.id}`}>
                      <Button variant="primary" size="sm" icon={RefreshCcw}>
                        Renew
                      </Button>
                    </Link>
                    <a href={`tel:${renewal.phone}`}>
                      <Button variant="ghost" size="sm" icon={Phone}>
                        Call
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Overdue Tab */}
      {activeTab === 'overdue' && (
        <div className="space-y-4">
          {renewals.overdue.map((renewal, index) => (
            <Card
              key={renewal.id}
              className="border-l-4 border-status-error bg-status-error/5 animate-slide-up"
              style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={renewal.name} size="lg" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-h3 text-text-primary">{renewal.name}</h3>
                      <Badge variant="error">{renewal.daysOverdue} days overdue</Badge>
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {renewal.plan} · Expired {renewal.expiredOn}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-body-sm text-text-secondary">
                        Attendance: {renewal.attendanceRate}%
                      </span>
                      {renewal.lastContacted && (
                        <span className="text-body-sm text-text-secondary">
                          Last contacted: {renewal.lastContacted}
                        </span>
                      )}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-2xl font-semibold text-status-error">
                      Expired
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      ₹{renewal.amount.toLocaleString()} at risk
                    </p>
                  </div>
                  <div className="flex flex-col gap-2">
                    <Link href={`/clients/${renewal.id}`}>
                      <Button variant="primary" size="sm" icon={RefreshCcw}>
                        Renew Now
                      </Button>
                    </Link>
                    <a href={`tel:${renewal.phone}`}>
                      <Button variant="ghost" size="sm" icon={Phone}>
                        Call
                      </Button>
                    </a>
                  </div>
                </div>
              </div>
            </Card>
          ))}

          {renewals.overdue.length === 0 && (
            <Card className="text-center py-12">
              <CheckCircle className="h-12 w-12 text-sage mx-auto mb-4" />
              <h3 className="text-h3 text-text-primary mb-2">No overdue renewals</h3>
              <p className="text-body text-text-secondary">Great job staying on top of renewals!</p>
            </Card>
          )}
        </div>
      )}

      {/* Renewed Tab */}
      {activeTab === 'renewed' && (
        <Card padding="none">
          <div className="divide-y divide-border">
            {renewals.renewed.map((renewal, index) => (
              <div
                key={renewal.id}
                className="p-5 flex items-center justify-between hover:bg-sage-tint/30 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-status-success/20 flex items-center justify-center">
                    <CheckCircle className="h-5 w-5 text-status-success" />
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">
                      {renewal.name}
                    </h3>
                    <p className="text-body-sm text-text-secondary">
                      {renewal.previousPlan} → {renewal.plan}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-6">
                  <div className="text-right">
                    <p className="text-financial text-sage-deep">
                      ₹{renewal.amount.toLocaleString()}
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      {renewal.renewedOn}
                    </p>
                  </div>
                  <Link href={`/clients/${renewal.id}`}>
                    <Button variant="ghost" size="sm">
                      View
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

