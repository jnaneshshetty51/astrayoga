'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  TrendingUp,
  TrendingDown,
  Users,
  UserPlus,
  RefreshCcw,
  Target,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  BarChart3,
  PieChart,
  Activity,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, StatCard } from '@/components/ui'

// Mock growth data
const monthlyMetrics = {
  newClients: { current: 24, previous: 18, target: 30 },
  returningClients: { current: 156, previous: 148 },
  renewalRate: { current: 78, previous: 72, target: 85 },
  avgOccupancy: { current: 72, previous: 68, target: 80 },
  revenue: { current: 245000, previous: 218000, target: 280000 },
  churnRate: { current: 8, previous: 12 },
}

// Client acquisition trend
const acquisitionTrend = [
  { month: 'Aug', new: 15, returning: 120 },
  { month: 'Sep', new: 18, returning: 132 },
  { month: 'Oct', new: 22, returning: 140 },
  { month: 'Nov', new: 18, returning: 148 },
  { month: 'Dec', new: 24, returning: 156 },
  { month: 'Jan', new: 12, returning: 160 },
]

// Class occupancy by type
const occupancyByType = [
  { type: 'Morning Flow', occupancy: 92, trend: 'up' },
  { type: 'Power Yoga', occupancy: 78, trend: 'up' },
  { type: 'Meditation', occupancy: 65, trend: 'stable' },
  { type: 'Gentle Stretch', occupancy: 88, trend: 'up' },
  { type: 'Restorative', occupancy: 54, trend: 'down' },
]

// Lead conversion funnel
const funnelData = {
  leads: 45,
  trials: 28,
  converted: 18,
  leadToTrial: 62,
  trialToMember: 64,
}

// Top performing periods
const peakTimes = [
  { time: '6:00 AM', day: 'Mon-Fri', avgOccupancy: 94 },
  { time: '8:00 AM', day: 'Sat', avgOccupancy: 92 },
  { time: '5:30 PM', day: 'Mon-Wed', avgOccupancy: 88 },
]

export default function GrowthDashboardPage() {
  const [timeRange, setTimeRange] = useState<'month' | 'quarter' | 'year'>('month')

  const getChangePercent = (current: number, previous: number) => {
    return Math.round(((current - previous) / previous) * 100)
  }

  const maxAcquisition = Math.max(...acquisitionTrend.map((d) => d.new + d.returning))

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Growth Dashboard</h1>
          <p className="text-body text-text-secondary mt-1">
            Strategic overview of studio growth and performance
          </p>
        </div>
        <div className="flex items-center gap-2">
          {(['month', 'quarter', 'year'] as const).map((range) => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-button text-body-sm font-medium transition-all ${
                timeRange === range
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {range === 'month' ? 'This Month' : range === 'quarter' ? 'Quarter' : 'Year'}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics - Clickable for drill-down */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/leads/funnel">
          <Card className="bg-gradient-to-br from-sage to-sage-deep text-white cursor-pointer hover:shadow-lg transition-shadow">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/80 text-body-sm">New Clients</p>
                <p className="text-3xl font-semibold mt-1">{monthlyMetrics.newClients.current}</p>
                <div className="flex items-center gap-1 mt-2">
                  {getChangePercent(monthlyMetrics.newClients.current, monthlyMetrics.newClients.previous) > 0 ? (
                    <ArrowUpRight className="h-4 w-4" />
                  ) : (
                    <ArrowDownRight className="h-4 w-4" />
                  )}
                  <span className="text-body-sm">
                    {Math.abs(getChangePercent(monthlyMetrics.newClients.current, monthlyMetrics.newClients.previous))}% vs last month
                  </span>
                </div>
              </div>
              <div className="p-2 bg-white/20 rounded-lg">
                <UserPlus className="h-6 w-6" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-white/20">
              <div className="flex justify-between text-body-sm">
                <span className="text-white/70">Target</span>
                <span>{monthlyMetrics.newClients.target}</span>
              </div>
              <div className="w-full h-2 bg-white/20 rounded-full mt-2">
                <div
                  className="h-full bg-white rounded-full"
                  style={{ width: `${(monthlyMetrics.newClients.current / monthlyMetrics.newClients.target) * 100}%` }}
                />
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/renewals">
          <Card className="cursor-pointer hover:shadow-card-hover transition-shadow h-full">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Renewal Rate</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {monthlyMetrics.renewalRate.current}%
                </p>
                <div className="flex items-center gap-1 mt-2 text-status-success">
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="text-body-sm">
                    +{monthlyMetrics.renewalRate.current - monthlyMetrics.renewalRate.previous}% vs last month
                  </span>
                </div>
              </div>
              <div className="p-2 bg-sage-tint rounded-lg">
                <RefreshCcw className="h-6 w-6 text-sage-deep" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex justify-between text-body-sm">
                <span className="text-text-secondary">Target</span>
                <span className="text-text-primary">{monthlyMetrics.renewalRate.target}%</span>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/classes/performance">
          <Card className="cursor-pointer hover:shadow-card-hover transition-shadow h-full">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Avg. Occupancy</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {monthlyMetrics.avgOccupancy.current}%
                </p>
                <div className="flex items-center gap-1 mt-2 text-status-success">
                  <ArrowUpRight className="h-4 w-4" />
                  <span className="text-body-sm">
                    +{monthlyMetrics.avgOccupancy.current - monthlyMetrics.avgOccupancy.previous}% vs last month
                  </span>
                </div>
              </div>
              <div className="p-2 bg-sage-tint rounded-lg">
                <BarChart3 className="h-6 w-6 text-sage-deep" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex justify-between text-body-sm">
                <span className="text-text-secondary">Target</span>
                <span className="text-text-primary">{monthlyMetrics.avgOccupancy.target}%</span>
              </div>
            </div>
          </Card>
        </Link>

        <Link href="/clients/insights">
          <Card className="cursor-pointer hover:shadow-card-hover transition-shadow h-full">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-text-secondary text-body-sm">Churn Rate</p>
                <p className="text-3xl font-semibold text-text-primary mt-1">
                  {monthlyMetrics.churnRate.current}%
                </p>
                <div className="flex items-center gap-1 mt-2 text-status-success">
                  <ArrowDownRight className="h-4 w-4" />
                  <span className="text-body-sm">
                    -{monthlyMetrics.churnRate.previous - monthlyMetrics.churnRate.current}% vs last month
                  </span>
                </div>
              </div>
              <div className="p-2 bg-status-success/10 rounded-lg">
                <Activity className="h-6 w-6 text-status-success" />
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-body-sm text-text-secondary">
                Lower is better · Click for at-risk clients
              </p>
            </div>
          </Card>
        </Link>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Client Acquisition Trend */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader
              title="Client Acquisition Trend"
              subtitle="New vs returning clients"
              action={
                <Link href="/analytics">
                  <Button variant="ghost" size="sm">
                    View Details
                  </Button>
                </Link>
              }
            />
            <div className="mt-6">
              <div className="flex items-end justify-between gap-4 h-48">
                {acquisitionTrend.map((data, index) => (
                  <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-sage-tint rounded-t"
                        style={{ height: `${(data.returning / maxAcquisition) * 120}px` }}
                      />
                      <div
                        className="w-full bg-terracotta rounded-t -mt-1"
                        style={{ height: `${(data.new / maxAcquisition) * 120}px` }}
                      />
                    </div>
                    <span className="text-xs text-text-secondary">{data.month}</span>
                  </div>
                ))}
              </div>
              <div className="flex items-center justify-center gap-6 mt-4 pt-4 border-t border-border">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-terracotta" />
                  <span className="text-body-sm text-text-secondary">New Clients</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded bg-sage-tint" />
                  <span className="text-body-sm text-text-secondary">Returning</span>
                </div>
              </div>
            </div>
          </Card>
        </div>

        {/* Lead Conversion Funnel */}
        <Card>
          <CardHeader
            title="Lead Funnel"
            subtitle="This month"
            action={
              <Link href="/leads/funnel">
                <Button variant="ghost" size="sm">
                  Details
                </Button>
              </Link>
            }
          />
          <div className="mt-6 space-y-4">
            <div className="text-center">
              <div className="w-full py-4 bg-status-info/10 rounded-lg">
                <p className="text-2xl font-semibold text-status-info">{funnelData.leads}</p>
                <p className="text-body-sm text-text-secondary">Leads</p>
              </div>
              <div className="flex justify-center my-2">
                <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-status-info/30" />
              </div>
              <p className="text-body-sm text-text-secondary mb-2">{funnelData.leadToTrial}% conversion</p>
            </div>

            <div className="text-center">
              <div className="w-4/5 mx-auto py-4 bg-status-warning/10 rounded-lg">
                <p className="text-2xl font-semibold text-status-warning">{funnelData.trials}</p>
                <p className="text-body-sm text-text-secondary">Trials</p>
              </div>
              <div className="flex justify-center my-2">
                <div className="w-0 h-0 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-status-warning/30" />
              </div>
              <p className="text-body-sm text-text-secondary mb-2">{funnelData.trialToMember}% conversion</p>
            </div>

            <div className="text-center">
              <div className="w-3/5 mx-auto py-4 bg-status-success/10 rounded-lg">
                <p className="text-2xl font-semibold text-status-success">{funnelData.converted}</p>
                <p className="text-body-sm text-text-secondary">Members</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Second Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Class Occupancy */}
        <Card>
          <CardHeader
            title="Class Occupancy"
            subtitle="By class type"
            action={
              <Link href="/classes/performance">
                <Button variant="ghost" size="sm">
                  View All
                </Button>
              </Link>
            }
          />
          <div className="mt-4 space-y-3">
            {occupancyByType.map((cls) => (
              <div key={cls.type} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-body text-text-primary">{cls.type}</span>
                    <div className="flex items-center gap-2">
                      <span className="text-body font-medium text-text-primary">{cls.occupancy}%</span>
                      {cls.trend === 'up' && <TrendingUp className="h-4 w-4 text-status-success" />}
                      {cls.trend === 'down' && <TrendingDown className="h-4 w-4 text-status-error" />}
                    </div>
                  </div>
                  <div className="w-full h-2 bg-sage-tint rounded-full">
                    <div
                      className={`h-full rounded-full ${
                        cls.occupancy >= 80 ? 'bg-status-success' : cls.occupancy >= 60 ? 'bg-sage' : 'bg-status-warning'
                      }`}
                      style={{ width: `${cls.occupancy}%` }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Peak Times */}
        <Card>
          <CardHeader
            title="Peak Times"
            subtitle="Highest occupancy periods"
          />
          <div className="mt-4 space-y-3">
            {peakTimes.map((peak, index) => (
              <div
                key={index}
                className={`flex items-center justify-between p-4 rounded-lg ${
                  index === 0 ? 'bg-terracotta/10' : 'bg-sage-tint/50'
                }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                    index === 0 ? 'bg-terracotta text-white' : 'bg-sage-tint text-sage-deep'
                  }`}>
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-body font-medium text-text-primary">{peak.time}</p>
                    <p className="text-body-sm text-text-secondary">{peak.day}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className={`text-xl font-semibold ${index === 0 ? 'text-terracotta' : 'text-sage-deep'}`}>
                    {peak.avgOccupancy}%
                  </p>
                  <p className="text-body-sm text-text-secondary">avg occupancy</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <Link href="/classes/performance">
              <Button variant="secondary" className="w-full">
                Optimize Schedule
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Ready to grow?</h3>
            <p className="text-body text-text-secondary mt-1">
              Explore analytics, campaigns, and client insights
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/analytics">
              <Button variant="secondary">Analytics Hub</Button>
            </Link>
            <Link href="/campaigns">
              <Button variant="primary">Create Campaign</Button>
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}

