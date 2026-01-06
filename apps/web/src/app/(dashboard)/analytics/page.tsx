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
  Loader2,
  Building2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { RevenueChart, RevenueBreakdownChart, RetentionCohortChart } from '@/components/analytics'
import { MOCK_PLATFORM_STATS, MOCK_ORG_STATS } from '@/lib/mock-data'
import { usePlatformStats } from '@/hooks/useSuperAdmin'

export default function AnalyticsHubPage() {
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d')
  const { data: stats, isLoading, error } = usePlatformStats(timeRange)

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 text-sage animate-spin mb-4" />
        <p className="text-body text-text-secondary">Loading analytics data...</p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-8 bg-status-error/5 border border-status-error/20 rounded-xl text-center">
        <p className="text-status-error font-medium">Error loading analytics</p>
        <p className="text-body-sm text-text-secondary mt-1">Please try again later or check your permissions.</p>
      </div>
    )
  }

  // Use real stats from API, fallback to mock data
  const growthMetrics = {
    revenue: {
      current: stats?.totalRevenue || MOCK_PLATFORM_STATS.totalRevenue,
      previous: (stats?.totalRevenue || MOCK_PLATFORM_STATS.totalRevenue) - (stats?.revenueThisPeriod || 50000),
      change: stats?.revenueThisPeriod ? Math.round((stats.revenueThisPeriod / ((stats.totalRevenue || 1) - stats.revenueThisPeriod)) * 100) : 12
    },
    clients: {
      current: stats?.totalClients || MOCK_ORG_STATS.totalClients,
      previous: 0, // Not provided by API yet
      change: 0,
    },
    avgRevPerClient: {
      current: stats?.avgRevenuePerOrg || 45000,
      previous: 0,
      change: 0,
    },
    churnRate: {
      current: 2.4, // Not provided by API yet
      previous: 0,
      change: 0,
    },
  }

  // Placeholder arrays for trend/breakdown/retention until backend supports them
  const revenueTrend: any[] = []
  const revenueBreakdown: any[] = []
  const retentionCohorts: any[] = []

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
            {(['7d', '30d', '90d', '1y'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 text-body-sm font-medium transition-all ${timeRange === range
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:bg-sage-tint'
                  }`}
              >
                {range}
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
              <p className="text-white/80 text-body-sm">Total Revenue</p>
              <p className="text-3xl font-semibold mt-1">
                ₹{(growthMetrics.revenue.current / 1000).toFixed(0)}k
              </p>
              {growthMetrics.revenue.change !== 0 && (
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="text-body-sm">+{growthMetrics.revenue.change}%</span>
                </div>
              )}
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
                <span className="text-body-sm">Total platform-wide</span>
              </div>
            </div>
            <Users className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Avg. Rev/Org</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                ₹{Math.round(growthMetrics.avgRevPerClient.current).toLocaleString()}
              </p>
              <div className="flex items-center gap-1 mt-2 text-status-success">
                <span className="text-body-sm text-text-secondary">Platform average</span>
              </div>
            </div>
            <Activity className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Organizations</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                {stats?.totalOrganizations || 0}
              </p>
              <div className="flex items-center gap-1 mt-2 text-status-success">
                <span className="text-body-sm text-status-success">+{stats?.newSignupsThisMonth || 0} this month</span>
              </div>
            </div>
            <Building2 className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Retention Cohorts */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Organization Retention"
              subtitle="Cohort-based platform stickiness"
            />
            <div className="mt-6">
              <RetentionCohortChart
                data={stats?.retentionCohorts || []}
              />
            </div>
          </Card>
        </div>

        {/* Revenue Breakdown */}
        <Card>
          <CardHeader title="Revenue Breakdown" subtitle="By category" />
          <div className="mt-6 flex flex-col items-center justify-center min-h-[300px] border-2 border-dashed border-border rounded-lg">
            <PieChart className="h-12 w-12 text-text-disabled mb-2" />
            <p className="text-body-sm text-text-secondary text-center px-4">
              Category analysis will be available <br /> after payment classification update.
            </p>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link href="/super-admin/stats">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <TrendingUp className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">Platform Stats</h3>
                <p className="text-body-sm text-text-secondary">Detailed platform metrics</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/super-admin/organizations">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <Building2 className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">Organizations</h3>
                <p className="text-body-sm text-text-secondary">Manage tenant data</p>
              </div>
            </div>
          </Card>
        </Link>
        <Link href="/super-admin/payments">
          <Card className="hover:shadow-card-hover transition-all cursor-pointer h-full">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-sage-tint rounded-xl">
                <DollarSign className="h-6 w-6 text-sage-deep" />
              </div>
              <div>
                <h3 className="text-body font-medium text-text-primary">All Payments</h3>
                <p className="text-body-sm text-text-secondary">Real-time payment logs</p>
              </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

