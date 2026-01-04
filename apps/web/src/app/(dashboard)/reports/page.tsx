'use client'

import { useState } from 'react'
import {
  Download,
  Calendar,
  IndianRupee,
  Users,
  TrendingUp,
  TrendingDown,
  ArrowRight,
} from 'lucide-react'
import { Button, Card, CardHeader, StatCard } from '@/components/ui'

const dailySummary = {
  date: 'January 2, 2026',
  classes: 4,
  attendance: 38,
  collection: 16500,
  newClients: 2,
}

const monthlySummary = {
  month: 'January 2026',
  classes: 48,
  totalAttendance: 456,
  collection: 187500,
  expenses: 52000,
  netRevenue: 135500,
  newClients: 12,
  renewals: 28,
  churn: 3,
}

const outstandingDues = [
  { client: 'Vikram Joshi', amount: 4500, daysOverdue: 4, membership: 'Monthly Unlimited' },
  { client: 'Meera Singh', amount: 3000, daysOverdue: 2, membership: '10-Class Pack' },
  { client: 'Rajesh Kumar', amount: 6000, daysOverdue: 8, membership: 'Quarterly Pack' },
]

const topClasses = [
  { name: 'Morning Flow', sessions: 24, attendance: 288, revenue: 45000 },
  { name: 'Power Yoga', sessions: 20, attendance: 180, revenue: 32000 },
  { name: 'Evening Meditation', sessions: 24, attendance: 168, revenue: 28000 },
]

export default function ReportsPage() {
  const [reportPeriod, setReportPeriod] = useState<'daily' | 'monthly'>('daily')

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Reports</h1>
          <p className="text-body text-text-secondary mt-1">
            Financial summaries and business insights
          </p>
        </div>
        <Button variant="secondary" icon={Download}>
          Export Report
        </Button>
      </div>

      {/* Period Toggle */}
      <div className="flex bg-white rounded-card p-1 w-fit shadow-card">
        <button
          onClick={() => setReportPeriod('daily')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            reportPeriod === 'daily'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Daily Summary
        </button>
        <button
          onClick={() => setReportPeriod('monthly')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            reportPeriod === 'monthly'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Monthly Summary
        </button>
      </div>

      {reportPeriod === 'daily' ? (
        <>
          {/* Daily Summary */}
          <Card className="bg-sage-tint border-0">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-sage-deep" />
              <h2 className="text-h2 text-text-primary">{dailySummary.date}</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div>
                <p className="text-3xl font-semibold text-text-primary">
                  {dailySummary.classes}
                </p>
                <p className="text-body text-text-secondary">Classes conducted</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-text-primary">
                  {dailySummary.attendance}
                </p>
                <p className="text-body text-text-secondary">Total attendance</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-terracotta">
                  ₹{dailySummary.collection.toLocaleString()}
                </p>
                <p className="text-body text-text-secondary">Collection</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-sage-deep">
                  +{dailySummary.newClients}
                </p>
                <p className="text-body text-text-secondary">New clients</p>
              </div>
            </div>
          </Card>
        </>
      ) : (
        <>
          {/* Monthly Summary */}
          <Card className="bg-sage-tint border-0">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-5 w-5 text-sage-deep" />
              <h2 className="text-h2 text-text-primary">{monthlySummary.month}</h2>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-6">
              <div>
                <p className="text-3xl font-semibold text-text-primary">
                  {monthlySummary.classes}
                </p>
                <p className="text-body text-text-secondary">Classes</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-text-primary">
                  {monthlySummary.totalAttendance}
                </p>
                <p className="text-body text-text-secondary">Attendance</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-terracotta">
                  ₹{(monthlySummary.collection / 1000).toFixed(0)}K
                </p>
                <p className="text-body text-text-secondary">Collection</p>
              </div>
              <div>
                <p className="text-3xl font-semibold text-sage-deep">
                  ₹{(monthlySummary.netRevenue / 1000).toFixed(0)}K
                </p>
                <p className="text-body text-text-secondary">Net Revenue</p>
              </div>
            </div>
            
            {/* Client Metrics */}
            <div className="pt-6 border-t border-sage-soft">
              <h3 className="text-body font-medium text-text-primary mb-4">Client Metrics</h3>
              <div className="grid grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 text-sage-deep">
                    <TrendingUp className="h-4 w-4" />
                    <span className="text-h3">+{monthlySummary.newClients}</span>
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">New Clients</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 text-status-info">
                    <Users className="h-4 w-4" />
                    <span className="text-h3">{monthlySummary.renewals}</span>
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">Renewals</p>
                </div>
                <div className="bg-white rounded-lg p-4">
                  <div className="flex items-center gap-2 text-status-error">
                    <TrendingDown className="h-4 w-4" />
                    <span className="text-h3">{monthlySummary.churn}</span>
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">Churn</p>
                </div>
              </div>
            </div>
          </Card>
        </>
      )}

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Outstanding Dues */}
        <Card>
          <CardHeader
            title="Outstanding Dues"
            subtitle={`₹${outstandingDues.reduce((s, d) => s + d.amount, 0).toLocaleString()} total`}
            action={
              <Button variant="ghost" size="sm" icon={ArrowRight} iconPosition="right">
                View all
              </Button>
            }
          />
          <div className="space-y-4">
            {outstandingDues.map((due, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div>
                  <p className="text-body font-medium text-text-primary">{due.client}</p>
                  <p className="text-body-sm text-text-secondary">{due.membership}</p>
                </div>
                <div className="text-right">
                  <p className="text-financial text-terracotta">
                    ₹{due.amount.toLocaleString()}
                  </p>
                  <p className="text-body-sm text-status-error">
                    {due.daysOverdue} days overdue
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Top Classes */}
        <Card>
          <CardHeader
            title="Top Performing Classes"
            subtitle="This month"
          />
          <div className="space-y-4">
            {topClasses.map((cls, index) => (
              <div
                key={index}
                className="flex items-center justify-between py-3 border-b border-border last:border-0"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-sage-tint flex items-center justify-center text-sage-deep font-medium">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-body font-medium text-text-primary">{cls.name}</p>
                    <p className="text-body-sm text-text-secondary">
                      {cls.sessions} sessions · {cls.attendance} attendees
                    </p>
                  </div>
                </div>
                <p className="text-financial text-sage-deep">
                  ₹{cls.revenue.toLocaleString()}
                </p>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Revenue Breakdown */}
      <Card>
        <CardHeader title="Revenue Breakdown" subtitle="This month" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="p-4 bg-sage-tint/50 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-sage" />
              <span className="text-body-sm text-text-secondary">Memberships</span>
            </div>
            <p className="text-2xl font-semibold text-text-primary">₹1,45,000</p>
            <p className="text-body-sm text-text-secondary mt-1">78% of total</p>
          </div>
          <div className="p-4 bg-status-info/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-status-info" />
              <span className="text-body-sm text-text-secondary">Class Packs</span>
            </div>
            <p className="text-2xl font-semibold text-text-primary">₹32,500</p>
            <p className="text-body-sm text-text-secondary mt-1">17% of total</p>
          </div>
          <div className="p-4 bg-status-warning/10 rounded-lg">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 rounded-full bg-status-warning" />
              <span className="text-body-sm text-text-secondary">Drop-ins</span>
            </div>
            <p className="text-2xl font-semibold text-text-primary">₹10,000</p>
            <p className="text-body-sm text-text-secondary mt-1">5% of total</p>
          </div>
        </div>
      </Card>
    </div>
  )
}

