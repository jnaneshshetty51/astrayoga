'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  IndianRupee,
  TrendingUp,
  TrendingDown,
  ArrowRight,
  Download,
  Calendar,
  Minus,
} from 'lucide-react'
import { Button, Card, CardHeader, StatCard } from '@/components/ui'

// Monthly Profit Data
const monthlyData = {
  month: 'December 2025',
  revenue: {
    memberships: 145000,
    classPacks: 32500,
    dropIns: 10000,
    total: 187500,
  },
  expenses: {
    instructorPayouts: 53400,
    rent: 25000,
    utilities: 5000,
    supplies: 3500,
    marketing: 2000,
    other: 1500,
    total: 90400,
  },
  netProfit: 97100,
  profitMargin: 51.8,
  comparison: {
    revenue: 12,
    expenses: 5,
    profit: 18,
  },
}

// Revenue breakdown for chart
const revenueBreakdown = [
  { label: 'Memberships', amount: 145000, percentage: 77, color: 'bg-sage' },
  { label: 'Class Packs', amount: 32500, percentage: 17, color: 'bg-status-info' },
  { label: 'Drop-ins', amount: 10000, percentage: 6, color: 'bg-status-warning' },
]

// Expense breakdown
const expenseBreakdown = [
  { label: 'Instructor Payouts', amount: 53400, percentage: 59, color: 'bg-terracotta' },
  { label: 'Rent', amount: 25000, percentage: 28, color: 'bg-text-secondary' },
  { label: 'Utilities', amount: 5000, percentage: 5, color: 'bg-status-info' },
  { label: 'Other', amount: 7000, percentage: 8, color: 'bg-sage-soft' },
]

// Monthly trend
const monthlyTrend = [
  { month: 'Jul', revenue: 120000, expenses: 72000, profit: 48000 },
  { month: 'Aug', revenue: 135000, expenses: 78000, profit: 57000 },
  { month: 'Sep', revenue: 142000, expenses: 80000, profit: 62000 },
  { month: 'Oct', revenue: 158000, expenses: 82000, profit: 76000 },
  { month: 'Nov', revenue: 167000, expenses: 86000, profit: 81000 },
  { month: 'Dec', revenue: 187500, expenses: 90400, profit: 97100 },
]

export default function ProfitSummaryPage() {
  const [selectedPeriod, setSelectedPeriod] = useState<'monthly' | 'quarterly'>('monthly')
  const maxValue = Math.max(...monthlyTrend.map((m) => m.revenue))

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Profit Summary</h1>
          <p className="text-body text-text-secondary mt-1">
            Financial overview for {monthlyData.month}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex bg-white rounded-button p-1 shadow-card">
            <button
              onClick={() => setSelectedPeriod('monthly')}
              className={`px-4 py-2 rounded text-body-sm font-medium transition-all ${
                selectedPeriod === 'monthly'
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setSelectedPeriod('quarterly')}
              className={`px-4 py-2 rounded text-body-sm font-medium transition-all ${
                selectedPeriod === 'quarterly'
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              Quarterly
            </button>
          </div>
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Revenue</p>
              <p className="text-3xl font-semibold text-sage-deep mt-1">
                ₹{monthlyData.revenue.total.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-sage" />
                <span className="text-body-sm text-sage-deep font-medium">
                  +{monthlyData.comparison.revenue}%
                </span>
                <span className="text-body-sm text-text-secondary">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <IndianRupee className="h-6 w-6 text-sage-deep" />
            </div>
          </div>
        </Card>

        <Card className="bg-status-error/5 border-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Expenses</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                ₹{monthlyData.expenses.total.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-status-error" />
                <span className="text-body-sm text-status-error font-medium">
                  +{monthlyData.comparison.expenses}%
                </span>
                <span className="text-body-sm text-text-secondary">vs last month</span>
              </div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <Minus className="h-6 w-6 text-status-error" />
            </div>
          </div>
        </Card>

        <Card className="bg-terracotta/10 border-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Net Profit</p>
              <p className="text-3xl font-semibold text-terracotta mt-1">
                ₹{monthlyData.netProfit.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2">
                <TrendingUp className="h-4 w-4 text-terracotta" />
                <span className="text-body-sm text-terracotta font-medium">
                  +{monthlyData.comparison.profit}%
                </span>
                <span className="text-body-sm text-text-secondary">
                  ({monthlyData.profitMargin}% margin)
                </span>
              </div>
            </div>
            <div className="p-3 bg-white rounded-lg">
              <TrendingUp className="h-6 w-6 text-terracotta" />
            </div>
          </div>
        </Card>
      </div>

      {/* Trend Chart */}
      <Card>
        <CardHeader
          title="6-Month Trend"
          subtitle="Revenue, Expenses, and Profit"
        />
        <div className="mt-6">
          <div className="flex items-end justify-between gap-4 h-48">
            {monthlyTrend.map((month, index) => (
              <div key={month.month} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full space-y-1">
                  {/* Revenue Bar */}
                  <div
                    className="w-full bg-sage rounded-t transition-all hover:opacity-80"
                    style={{ height: `${(month.revenue / maxValue) * 120}px` }}
                    title={`Revenue: ₹${month.revenue.toLocaleString()}`}
                  />
                </div>
                <span className={`text-body-sm ${
                  index === monthlyTrend.length - 1
                    ? 'text-sage-deep font-medium'
                    : 'text-text-secondary'
                }`}>
                  {month.month}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded bg-sage" />
              <span className="text-body-sm text-text-secondary">Revenue</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Breakdown Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Revenue Breakdown */}
        <Card>
          <CardHeader
            title="Revenue Breakdown"
            subtitle={`₹${monthlyData.revenue.total.toLocaleString()} total`}
          />
          <div className="mt-4 space-y-4">
            {/* Visual Bar */}
            <div className="flex h-4 rounded-full overflow-hidden">
              {revenueBreakdown.map((item, index) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all hover:opacity-80`}
                  style={{ width: `${item.percentage}%` }}
                  title={`${item.label}: ${item.percentage}%`}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="space-y-3 pt-2">
              {revenueBreakdown.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded ${item.color}`} />
                    <span className="text-body text-text-primary">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-body-sm text-text-secondary">
                      {item.percentage}%
                    </span>
                    <span className="text-financial text-text-primary w-24 text-right">
                      ₹{item.amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Expense Breakdown */}
        <Card>
          <CardHeader
            title="Expense Breakdown"
            subtitle={`₹${monthlyData.expenses.total.toLocaleString()} total`}
          />
          <div className="mt-4 space-y-4">
            {/* Visual Bar */}
            <div className="flex h-4 rounded-full overflow-hidden">
              {expenseBreakdown.map((item) => (
                <div
                  key={item.label}
                  className={`${item.color} transition-all hover:opacity-80`}
                  style={{ width: `${item.percentage}%` }}
                  title={`${item.label}: ${item.percentage}%`}
                />
              ))}
            </div>

            {/* Legend */}
            <div className="space-y-3 pt-2">
              {expenseBreakdown.map((item) => (
                <div key={item.label} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded ${item.color}`} />
                    <span className="text-body text-text-primary">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className="text-body-sm text-text-secondary">
                      {item.percentage}%
                    </span>
                    <span className="text-financial text-text-primary w-24 text-right">
                      ₹{item.amount.toLocaleString()}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/reports">
          <Card className="hover:shadow-card-hover transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-text-primary">Detailed Reports</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  Daily & monthly breakdowns
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-text-secondary group-hover:text-sage-deep transition-colors" />
            </div>
          </Card>
        </Link>
        <Link href="/payouts">
          <Card className="hover:shadow-card-hover transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-text-primary">Instructor Payouts</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  View & manage payouts
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-text-secondary group-hover:text-sage-deep transition-colors" />
            </div>
          </Card>
        </Link>
        <Link href="/payments">
          <Card className="hover:shadow-card-hover transition-shadow cursor-pointer group">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-text-primary">Payment History</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  All transactions
                </p>
              </div>
              <ArrowRight className="h-5 w-5 text-text-secondary group-hover:text-sage-deep transition-colors" />
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

