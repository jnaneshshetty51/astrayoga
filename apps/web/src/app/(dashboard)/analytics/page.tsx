'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  TrendingUp,
  TrendingDown,
  Users,
  DollarSign,
  Calendar,
  BarChart3,
  PieChart,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Download,
  Filter,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { RevenueChart, RevenueBreakdownChart, ChartWithExport } from '@/components/analytics'

// Mock revenue trend data
const revenueTrend = [
  { month: 'Jul', revenue: 180000, clients: 125 },
  { month: 'Aug', revenue: 195000, clients: 132 },
  { month: 'Sep', revenue: 210000, clients: 140 },
  { month: 'Oct', revenue: 225000, clients: 148 },
  { month: 'Nov', revenue: 218000, clients: 145 },
  { month: 'Dec', revenue: 245000, clients: 156 },
]

// Retention cohorts
const retentionCohorts = [
  { cohort: 'Jan 2025', month1: 100, month2: 85, month3: 78, month4: 72, month5: 68, month6: 65 },
  { cohort: 'Feb 2025', month1: 100, month2: 88, month3: 80, month4: 75, month5: 70, month6: 68 },
  { cohort: 'Mar 2025', month1: 100, month2: 82, month3: 75, month4: 70, month5: 66, month6: 0 },
  { cohort: 'Apr 2025', month1: 100, month2: 86, month3: 78, month4: 72, month5: 0, month6: 0 },
  { cohort: 'May 2025', month1: 100, month2: 84, month3: 76, month4: 0, month5: 0, month6: 0 },
  { cohort: 'Jun 2025', month1: 100, month2: 87, month3: 0, month4: 0, month5: 0, month6: 0 },
]

// Growth metrics
const growthMetrics = {
  revenue: { current: 245000, previous: 218000, change: 12 },
  clients: { current: 156, previous: 145, change: 8 },
  avgRevPerClient: { current: 1571, previous: 1503, change: 5 },
  churnRate: { current: 8, previous: 12, change: -33 },
}

// Revenue breakdown
const revenueBreakdown = [
  { category: 'Memberships', amount: 185000, percent: 76 },
  { category: 'Drop-in Classes', amount: 32000, percent: 13 },
  { category: 'Workshops', amount: 18000, percent: 7 },
  { category: 'Merchandise', amount: 10000, percent: 4 },
]

export default function AnalyticsHubPage() {
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month')

  const maxRevenue = Math.max(...revenueTrend.map((d) => d.revenue))

  const getRetentionColor = (value: number) => {
    if (value === 0) return 'bg-gray-100 text-gray-400'
    if (value >= 80) return 'bg-status-success/20 text-status-success'
    if (value >= 60) return 'bg-status-warning/20 text-status-warning'
    return 'bg-status-error/20 text-status-error'
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Analytics Hub</h1>
          <p className="text-body text-text-secondary mt-1">
            Deep insights into revenue, retention, and growth
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white rounded-lg border border-border overflow-hidden">
            {(['month', 'quarter', 'year'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 text-body-sm font-medium transition-all ${
                  timeRange === range
                    ? 'bg-sage text-white'
                    : 'text-text-secondary hover:bg-sage-tint'
                }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
          <Link href="/reports/custom">
            <Button variant="secondary" icon={Download}>
              Custom Report
            </Button>
          </Link>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/80 text-body-sm">Monthly Revenue</p>
              <p className="text-3xl font-semibold mt-1">
                ₹{(growthMetrics.revenue.current / 1000).toFixed(0)}k
              </p>
              <div className="flex items-center gap-1 mt-2">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-body-sm">+{growthMetrics.revenue.change}%</span>
              </div>
            </div>
            <DollarSign className="h-8 w-8 text-white/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active Clients</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                {growthMetrics.clients.current}
              </p>
              <div className="flex items-center gap-1 mt-2 text-status-success">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-body-sm">+{growthMetrics.clients.change}%</span>
              </div>
            </div>
            <Users className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Avg. Rev/Client</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                ₹{growthMetrics.avgRevPerClient.current.toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2 text-status-success">
                <ArrowUpRight className="h-4 w-4" />
                <span className="text-body-sm">+{growthMetrics.avgRevPerClient.change}%</span>
              </div>
            </div>
            <Activity className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card className={growthMetrics.churnRate.change < 0 ? 'bg-status-success/5 border-status-success/20' : ''}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Churn Rate</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                {growthMetrics.churnRate.current}%
              </p>
              <div className="flex items-center gap-1 mt-2 text-status-success">
                <ArrowDownRight className="h-4 w-4" />
                <span className="text-body-sm">{growthMetrics.churnRate.change}%</span>
              </div>
            </div>
            <TrendingDown className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Revenue Trend */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Revenue Trend"
              subtitle="Monthly revenue over time"
            />
            <div className="mt-6">
              <RevenueChart data={revenueTrend} height={300} />
            </div>
          </Card>
        </div>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader title="Revenue Breakdown" subtitle="By category" />
          <div className="mt-6">
            <RevenueBreakdownChart data={revenueBreakdown} height={300} />
          </div>
        </Card>
      </div>

      {/* Retention Cohorts */}
      <Card>
        <CardHeader
          title="Retention Cohorts"
          subtitle="Client retention over time by signup month"
        />
        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left">
                <th className="pb-3 text-body-sm text-text-secondary font-medium">Cohort</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 1</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 2</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 3</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 4</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 5</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-center">Month 6</th>
              </tr>
            </thead>
            <tbody>
              {retentionCohorts.map((cohort) => (
                <tr key={cohort.cohort}>
                  <td className="py-2 text-body text-text-primary">{cohort.cohort}</td>
                  {[cohort.month1, cohort.month2, cohort.month3, cohort.month4, cohort.month5, cohort.month6].map(
                    (value, index) => (
                      <td key={index} className="py-2 text-center">
                        <span
                          className={`inline-block w-12 py-1 rounded text-body-sm font-medium ${getRetentionColor(value)}`}
                        >
                          {value > 0 ? `${value}%` : '-'}
                        </span>
                      </td>
                    )
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
          <div className="flex items-center gap-4 text-body-sm">
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-status-success/20 rounded" />
              <span className="text-text-secondary">80%+</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-status-warning/20 rounded" />
              <span className="text-text-secondary">60-79%</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-4 h-4 bg-status-error/20 rounded" />
              <span className="text-text-secondary">&lt;60%</span>
            </div>
          </div>
          <span className="text-body-sm text-text-secondary">
            Average 6-month retention: 66%
          </span>
        </div>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/growth">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <TrendingUp className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">Growth Dashboard</h3>
                <p className="text-body-sm text-text-secondary">Strategic growth metrics</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/clients/insights">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <Users className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">Client Insights</h3>
                <p className="text-body-sm text-text-secondary">Risk analysis & LTV</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/reports/custom">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <BarChart3 className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">Custom Reports</h3>
                <p className="text-body-sm text-text-secondary">Build your own reports</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

