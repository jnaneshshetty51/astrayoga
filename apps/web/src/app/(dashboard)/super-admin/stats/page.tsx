'use client'

import { useState } from 'react'
import {
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Building2,
  IndianRupee,
  Calendar,
  Activity,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
  AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, StatCard, SkeletonCard, SkeletonTable } from '@/components/ui'
import { usePlatformStats, useSuperAdminOrganizations } from '@/hooks/useSuperAdmin'

const timeRanges = ['7d', '30d', '90d', '1y'] as const
type TimeRange = typeof timeRanges[number]

export default function PlatformStatsPage() {
  const [timeRange, setTimeRange] = useState<TimeRange>('30d')
  const { data: stats, isLoading: statsLoading, error: statsError } = usePlatformStats(timeRange)
  const { data: organizations } = useSuperAdminOrganizations()

  // Transform organizations data for display
  const topOrganizations = organizations?.items?.slice(0, 5).map((org: any, index: number) => ({
    id: org.id,
    name: org.name,
    clients: org._count?.users || 0,
    revenue: 0, // Would need additional API call to get revenue per org
    growth: 0, // Would need historical data
  })) || []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Platform Statistics</h1>
          <p className="text-body text-text-secondary mt-1">
            Comprehensive analytics and insights across the entire AstraYoga platform
          </p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white rounded-lg border border-border overflow-hidden">
            {timeRanges.map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 text-body-sm font-medium transition-all ${timeRange === range
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:bg-sage-tint'
                  }`}
              >
                {range.toUpperCase()}
              </button>
            ))}
          </div>
          <Button variant="secondary">Export Report</Button>
        </div>
      </div>

      {/* Error State */}
      {statsError && (
        <Card className="border-status-error/20 bg-status-error/5">
          <div className="flex items-center gap-3 p-4">
            <AlertTriangle className="h-5 w-5 text-status-error" />
            <div>
              <p className="text-body font-medium text-status-error">Failed to load platform statistics</p>
              <p className="text-body-sm text-text-secondary">
                {statsError instanceof Error ? statsError.message : 'Please try again later'}
              </p>
            </div>
          </div>
        </Card>
      )}

      {/* Key Metrics */}
      {statsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : stats ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/80 text-body-sm">Total Revenue</p>
                <p className="text-3xl font-semibold mt-1">
                  ₹{(stats.totalRevenue / 100000).toFixed(1)}L
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="text-body-sm">
                    This period: ₹{(stats.revenueThisPeriod / 100000).toFixed(1)}L
                  </span>
                </div>
              </div>
              <IndianRupee className="h-8 w-8 text-white/50" />
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Total Organizations</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {stats.totalOrganizations}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-4 w-4 text-status-success" />
                  <span className="text-body-sm text-status-success">
                    {stats.activeOrganizations} active • +{stats.newSignupsThisMonth} this month
                  </span>
                </div>
              </div>
              <Building2 className="h-8 w-8 text-sage/50" />
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Total Clients</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {stats.totalClients.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-4 w-4 text-status-success" />
                  <span className="text-body-sm text-text-secondary">
                    Avg: {Math.round(stats.avgClientsPerOrg)} per org
                  </span>
                </div>
              </div>
              <Users className="h-8 w-8 text-sage/50" />
            </div>
          </Card>

          <Card>
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Total Bookings</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {stats.totalBookings.toLocaleString()}
                </p>
                <div className="flex items-center gap-1 mt-2">
                  <Calendar className="h-4 w-4 text-text-disabled" />
                  <span className="text-body-sm text-text-secondary">Across platform</span>
                </div>
              </div>
              <Calendar className="h-8 w-8 text-sage/50" />
            </div>
          </Card>
        </div>
      ) : null}

      {stats && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Revenue Overview */}
          <Card className="lg:col-span-2">
            <CardHeader title="Revenue Overview" subtitle={`Period: ${timeRange}`} />
            <div className="mt-6 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-body-sm font-medium text-text-primary">Total Revenue (All Time)</span>
                  <span className="text-body font-semibold text-text-primary">
                    ₹{(stats.totalRevenue / 100000).toFixed(1)}L
                  </span>
                </div>
                <div className="h-2 bg-sand rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sage to-sage-deep transition-all duration-500" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-body-sm font-medium text-text-primary">Revenue This Period</span>
                  <span className="text-body font-semibold text-text-primary">
                    ₹{(stats.revenueThisPeriod / 100000).toFixed(1)}L
                  </span>
                </div>
                <div className="h-2 bg-sand rounded-full overflow-hidden">
                  <div
                    className="h-full bg-sage transition-all duration-500"
                    style={{
                      width: stats.totalRevenue > 0
                        ? `${(stats.revenueThisPeriod / stats.totalRevenue) * 100}%`
                        : '0%',
                    }}
                  />
                </div>
              </div>
            </div>
          </Card>

          {/* Organizations by Plan - Simplified (would need subscription data) */}
          <Card>
            <CardHeader title="Organizations Overview" />
            {statsLoading ? (
              <div className="mt-6 space-y-4">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="h-12 bg-sand rounded-lg" />
                  </div>
                ))}
              </div>
            ) : stats ? (
              <div className="mt-6 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm font-medium text-text-primary">Active Organizations</span>
                    <span className="text-body font-semibold text-text-primary">{stats.activeOrganizations}</span>
                  </div>
                  <div className="h-2 bg-sand rounded-full overflow-hidden">
                    <div
                      className="h-full bg-sage transition-all duration-500"
                      style={{ width: `${(stats.activeOrganizations / stats.totalOrganizations) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm font-medium text-text-primary">Total Organizations</span>
                    <span className="text-body font-semibold text-text-primary">{stats.totalOrganizations}</span>
                  </div>
                  <div className="h-2 bg-sand rounded-full overflow-hidden">
                    <div className="h-full bg-sage-deep transition-all duration-500" style={{ width: '100%' }} />
                  </div>
                </div>
              </div>
            ) : null}
          </Card>
        </div>
      )}

      {/* Top Performing Organizations */}
      <Card>
        <CardHeader
          title="Top Organizations"
          subtitle="By client count"
        />
        {statsLoading ? (
          <div className="mt-6">
            <SkeletonTable rows={5} cols={5} />
          </div>
        ) : topOrganizations.length > 0 ? (
          <div className="mt-6">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-3 px-4 text-body-sm font-medium text-text-secondary">Rank</th>
                    <th className="text-left py-3 px-4 text-body-sm font-medium text-text-secondary">Organization</th>
                    <th className="text-right py-3 px-4 text-body-sm font-medium text-text-secondary">Clients</th>
                    <th className="text-right py-3 px-4 text-body-sm font-medium text-text-secondary">Locations</th>
                  </tr>
                </thead>
                <tbody>
                  {topOrganizations.map((org: any, index: number) => {
                    const orgData = organizations?.items?.find((o: any) => o.id === org.id)
                    return (
                      <tr key={org.id} className="border-b border-border hover:bg-sage-tint/30 transition-colors">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-body font-semibold text-text-primary">#{index + 1}</span>
                            {index < 3 && (
                              <Badge variant="success" size="sm">
                                Top
                              </Badge>
                            )}
                          </div>
                        </td>
                        <td className="py-3 px-4">
                          <span className="text-body font-medium text-text-primary">{org.name}</span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-body text-text-primary">{org.clients.toLocaleString()}</span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <span className="text-body text-text-primary">
                            {orgData?._count?.locations || 0}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="mt-6 p-12 text-center text-text-secondary">
            No organizations found
          </div>
        )}
      </Card>

      {/* Average Metrics */}
      {stats && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <div className="text-center">
              <p className="text-body-sm text-text-secondary mb-2">Avg Revenue per Organization</p>
              <p className="text-2xl font-semibold text-text-primary">
                ₹{stats.avgRevenuePerOrg > 0 ? (stats.avgRevenuePerOrg / 1000).toFixed(0) : 0}k
              </p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-body-sm text-text-secondary mb-2">Avg Clients per Organization</p>
              <p className="text-2xl font-semibold text-text-primary">{Math.round(stats.avgClientsPerOrg)}</p>
            </div>
          </Card>
          <Card>
            <div className="text-center">
              <p className="text-body-sm text-text-secondary mb-2">New Signups This Month</p>
              <p className="text-2xl font-semibold text-status-success">+{stats.newSignupsThisMonth}</p>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

