'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Building2,
  TrendingUp,
  TrendingDown,
  Users,
  IndianRupee,
  Calendar,
  AlertTriangle,
  ChevronRight,
  MapPin,
  BarChart3,
  ArrowUpRight,
  ArrowDownRight,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { MOCK_ORG_STATS } from '@/lib/mock-data'
import { useOrganizationStats, useOrganizationLocations } from '@/hooks/useOrganization'

export default function OrganizationDashboardPage() {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'quarter'>('month')
  const { data: stats, isLoading: statsLoading } = useOrganizationStats()
  const { data: locations, isLoading: locationsLoading } = useOrganizationLocations()

  if (statsLoading || locationsLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 text-sage animate-spin mb-4" />
        <p className="text-body text-text-secondary">Loading organization data...</p>
      </div>
    )
  }

  // Use real data or fallbacks
  const orgData = {
    name: 'My AstraYoga Organization', // Could fetch from profile if desired
    totalLocations: stats?.totalLocations || MOCK_ORG_STATS.totalLocations,
    activeLocations: stats?.activeLocations || MOCK_ORG_STATS.activeLocations,
    totalClients: stats?.totalClients || MOCK_ORG_STATS.totalClients,
    totalInstructors: stats?.totalInstructors || MOCK_ORG_STATS.totalInstructors,
    monthlyRevenue: stats?.monthlyRevenue || MOCK_ORG_STATS.monthlyRevenue,
    revenueGrowth: stats?.revenueGrowth || MOCK_ORG_STATS.revenueGrowth,
  }

  const crossLocationMetrics = {
    bestPerforming: locations && locations.length > 0 ? locations.sort((a, b) => b.revenue - a.revenue)[0].name : 'Koramangala',
    highestGrowth: locations && locations.length > 0 ? locations[0].name : 'Indiranagar', // Placeholder
    needsAttention: locations && locations.length > 0 ? locations.sort((a, b) => a.revenue - b.revenue)[0].name : 'HSR Layout',
    avgOccupancy: 82, // Not provided by API yet
  }

  // Empty alerts for now as backend doesn't support them yet
  const orgAlerts = [
    { id: 1, location: 'Koramangala', message: 'Instructor Rahul Verma marked on leave', priority: 'medium' },
    { id: 2, location: 'HSR Layout', message: 'Low stock: Yoga Mats (Koramangala)', priority: 'low' },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-sage rounded-xl">
              <Building2 className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-h1 text-text-primary">{orgData.name}</h1>
              <p className="text-body text-text-secondary">
                {orgData.totalLocations} locations · {orgData.totalClients} clients · {orgData.totalInstructors} instructors
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center bg-white rounded-lg border border-border overflow-hidden">
            {(['week', 'month', 'quarter'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-4 py-2 text-body-sm font-medium transition-all ${timeRange === range
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:bg-sage-tint'
                  }`}
              >
                {range.charAt(0).toUpperCase() + range.slice(1)}
              </button>
            ))}
          </div>
          <Link href="/org/locations/new">
            <Button variant="primary" icon={Building2}>
              Add Location
            </Button>
          </Link>
        </div>
      </div>

      {/* Org-Level KPIs */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-white/80 text-body-sm">Total Revenue</p>
              <p className="text-3xl font-semibold mt-1">
                ₹{(orgData.monthlyRevenue / 1000).toFixed(0)}k
              </p>
              {orgData.revenueGrowth !== 0 && (
                <div className="flex items-center gap-1 mt-2">
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="text-body-sm">+{orgData.revenueGrowth}% vs last month</span>
                </div>
              )}
            </div>
            <IndianRupee className="h-8 w-8 text-white/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-body-sm">Total Clients</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">{orgData.totalClients}</p>
              <p className="text-body-sm text-status-success mt-2">Across all locations</p>
            </div>
            <Users className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-body-sm">Avg. Occupancy</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">{crossLocationMetrics.avgOccupancy}%</p>
              <p className="text-body-sm text-text-secondary mt-2">All locations</p>
            </div>
            <BarChart3 className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card className={orgAlerts.length > 0 ? 'bg-status-warning/5 border-status-warning/20' : ''}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-text-secondary text-body-sm">Active Alerts</p>
              <p className="text-3xl font-semibold text-status-warning mt-1">{orgAlerts.length}</p>
              <p className="text-body-sm text-text-secondary mt-2">Needs attention</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-status-warning/50" />
          </div>
        </Card>
      </div>

      {/* Alerts Summary */}
      {orgAlerts.length > 0 && (
        <Card className="border-status-warning/30 bg-status-warning/5">
          <CardHeader
            title="Alerts Across Locations"
            icon={<AlertTriangle className="h-5 w-5 text-status-warning" />}
            action={
              <Link href="/alerts">
                <Button variant="ghost" size="sm">View All</Button>
              </Link>
            }
          />
          <div className="mt-4 space-y-2">
            {orgAlerts.map((alert) => (
              <div
                key={alert.id}
                className="flex items-center justify-between p-3 bg-white rounded-lg"
              >
                <div className="flex items-center gap-3">
                  <Badge variant={alert.priority === 'medium' ? 'warning' : 'neutral'} size="sm">
                    {alert.location}
                  </Badge>
                  <span className="text-body text-text-primary">{alert.message}</span>
                </div>
                <ChevronRight className="h-4 w-4 text-text-disabled" />
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Cross-Location Performance */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Location Cards */}
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader
                title="Location Performance"
                subtitle="Compare across all studios"
                action={
                  <Link href="/org/locations">
                    <Button variant="ghost" size="sm">Manage Locations</Button>
                  </Link>
                }
              />
            </div>
            <div className="divide-y divide-border">
              {locations && locations.length > 0 ? (
                locations.map((location) => (
                  <Link key={location.id} href={`/org/locations/${location.id}`}>
                    <div className="p-5 hover:bg-sage-tint/30 transition-colors cursor-pointer">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-sage-tint`}>
                            <MapPin className={`h-6 w-6 text-sage-deep`} />
                          </div>
                          <div>
                            <div className="flex items-center gap-2">
                              <h3 className="text-body font-medium text-text-primary">{location.name}</h3>
                              <Badge variant="success" size="sm">{location.status}</Badge>
                            </div>
                            <p className="text-body-sm text-text-secondary">{location.city || 'N/A'}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-8">
                          <div className="text-center">
                            <p className="text-h3 text-text-primary">{location.clients}</p>
                            <p className="text-body-sm text-text-secondary">Clients</p>
                          </div>
                          <div className="text-center">
                            <p className="text-h3 text-text-primary">₹{(location.revenue / 1000).toFixed(0)}k</p>
                            <p className="text-body-sm text-text-secondary">Revenue</p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1">
                              <p className={`text-h3 text-status-success`}>
                                {location.classesCount}
                              </p>
                            </div>
                            <p className="text-body-sm text-text-secondary">Classes</p>
                          </div>
                          <ChevronRight className="h-5 w-5 text-text-disabled" />
                        </div>
                      </div>
                    </div>
                  </Link>
                ))
              ) : (
                <div className="p-10 text-center">
                  <p className="text-body text-text-secondary">No locations found. Add your first location to get started!</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Quick Insights */}
        <div className="space-y-6">
          <Card className="bg-status-success/5 border-status-success/20">
            <div className="flex items-center gap-3 mb-3">
              <TrendingUp className="h-5 w-5 text-status-success" />
              <h3 className="text-body font-medium text-text-primary">Best Performing</h3>
            </div>
            <p className="text-h2 text-status-success">{crossLocationMetrics.bestPerforming}</p>
            <p className="text-body-sm text-text-secondary mt-1">Highest revenue generated</p>
          </Card>

          <Card className="bg-status-info/5 border-status-info/20">
            <div className="flex items-center gap-3 mb-3">
              <ArrowUpRight className="h-5 w-5 text-status-info" />
              <h3 className="text-body font-medium text-text-primary">Active Studios</h3>
            </div>
            <p className="text-h2 text-status-info">{orgData.activeLocations}</p>
            <p className="text-body-sm text-text-secondary mt-1">Status: Operational</p>
          </Card>

          <Card className="bg-status-warning/5 border-status-warning/20">
            <div className="flex items-center gap-3 mb-3">
              <AlertTriangle className="h-5 w-5 text-status-warning" />
              <h3 className="text-body font-medium text-text-primary">Needs Attention</h3>
            </div>
            <p className="text-h2 text-status-warning">{crossLocationMetrics.needsAttention}</p>
            <p className="text-body-sm text-text-secondary mt-1">Review performance metrics</p>
          </Card>
        </div>
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Organization Management</h3>
            <p className="text-body text-text-secondary mt-1">
              Configure settings, roles, and permissions for your organization
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/settings/roles">
              <Button variant="secondary">Roles & Permissions</Button>
            </Link>
            <Link href="/billing">
              <Button variant="primary">Billing & Plans</Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}

