'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  Building2,
  Calendar,
  IndianRupee,
  Download,
  Filter,
  ChevronDown,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { RevenueBreakdownChart, BarChart, ChartWithExport } from '@/components/analytics'

// Cohort analysis data
const cohortData = [
  { cohort: 'Jan 2025', month1: 100, month2: 85, month3: 72, month4: 68, month5: 65, month6: 62 },
  { cohort: 'Feb 2025', month1: 100, month2: 88, month3: 75, month4: 70, month5: 66, month6: 0 },
  { cohort: 'Mar 2025', month1: 100, month2: 82, month3: 70, month4: 65, month5: 0, month6: 0 },
  { cohort: 'Apr 2025', month1: 100, month2: 90, month3: 78, month4: 0, month5: 0, month6: 0 },
  { cohort: 'May 2025', month1: 100, month2: 86, month3: 0, month4: 0, month5: 0, month6: 0 },
  { cohort: 'Jun 2025', month1: 100, month2: 0, month3: 0, month4: 0, month5: 0, month6: 0 },
]

// Location comparison
const locationComparison = [
  { name: 'Koramangala', revenue: 320000, clients: 180, occupancy: 82, growth: 15 },
  { name: 'Indiranagar', revenue: 285000, clients: 165, occupancy: 78, growth: 18 },
  { name: 'HSR Layout', revenue: 180000, clients: 140, occupancy: 65, growth: 5 },
]

// Revenue attribution
const revenueAttribution = [
  { source: 'Memberships', amount: 520000, percentage: 66, color: 'bg-sage' },
  { source: 'Drop-in Classes', amount: 120000, percentage: 15, color: 'bg-terracotta' },
  { source: 'Personal Sessions', amount: 95000, percentage: 12, color: 'bg-status-info' },
  { source: 'Merchandise', amount: 50000, percentage: 7, color: 'bg-status-warning' },
]

export default function AdvancedAnalyticsPage() {
  const [dateRange, setDateRange] = useState('6months')
  const [selectedLocation, setSelectedLocation] = useState('all')

  const totalRevenue = revenueAttribution.reduce((sum, r) => sum + r.amount, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/analytics" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Advanced Analytics</h1>
          <p className="text-body text-text-secondary mt-1">
            Deep insights with cohort analysis and attribution
          </p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 bg-white border border-border rounded-button text-body"
          >
            <option value="3months">Last 3 Months</option>
            <option value="6months">Last 6 Months</option>
            <option value="12months">Last 12 Months</option>
          </select>
          <Button variant="secondary" icon={Download}>
            Export
          </Button>
        </div>
      </div>

      {/* Cohort Analysis */}
      <Card>
        <CardHeader
          title="Client Retention Cohort Analysis"
          subtitle="Track how well you retain clients over time"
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
              {cohortData.map((row) => (
                <tr key={row.cohort} className="border-t border-border">
                  <td className="py-3 text-body font-medium text-text-primary">{row.cohort}</td>
                  {[row.month1, row.month2, row.month3, row.month4, row.month5, row.month6].map((value, i) => (
                    <td key={i} className="py-3 text-center">
                      {value > 0 ? (
                        <span className={`inline-block w-12 py-1 rounded text-body-sm font-medium ${
                          value >= 80 ? 'bg-status-success/20 text-status-success' :
                          value >= 60 ? 'bg-status-warning/20 text-status-warning' :
                          value > 0 ? 'bg-status-error/20 text-status-error' : ''
                        }`}>
                          {value}%
                        </span>
                      ) : (
                        <span className="text-text-disabled">—</span>
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 pt-4 border-t border-border flex items-center gap-4 text-body-sm">
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-status-success/20" /> 80%+ retention
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-status-warning/20" /> 60-79% retention
          </span>
          <span className="flex items-center gap-2">
            <span className="w-3 h-3 rounded bg-status-error/20" /> Below 60%
          </span>
        </div>
      </Card>

      {/* Location Comparison */}
      <Card>
        <CardHeader
          title="Location Comparison"
          subtitle="Performance across all studios"
          icon={<Building2 className="h-5 w-5 text-sage-deep" />}
        />
        <div className="mt-6 overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left border-b border-border">
                <th className="pb-3 text-body-sm text-text-secondary font-medium">Location</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-right">Revenue</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-right">Clients</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-right">Occupancy</th>
                <th className="pb-3 text-body-sm text-text-secondary font-medium text-right">Growth</th>
              </tr>
            </thead>
            <tbody>
              {locationComparison.map((location, index) => (
                <tr key={location.name} className="border-b border-border last:border-0">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-white font-medium ${
                        index === 0 ? 'bg-sage' : index === 1 ? 'bg-terracotta' : 'bg-status-info'
                      }`}>
                        {index + 1}
                      </span>
                      <span className="text-body font-medium text-text-primary">{location.name}</span>
                    </div>
                  </td>
                  <td className="py-4 text-right text-body text-text-primary">
                    ₹{(location.revenue / 1000).toFixed(0)}k
                  </td>
                  <td className="py-4 text-right text-body text-text-primary">{location.clients}</td>
                  <td className="py-4 text-right">
                    <span className={`text-body font-medium ${
                      location.occupancy >= 75 ? 'text-status-success' : 'text-status-warning'
                    }`}>
                      {location.occupancy}%
                    </span>
                  </td>
                  <td className="py-4 text-right">
                    <Badge variant={location.growth >= 10 ? 'success' : 'neutral'} size="sm">
                      +{location.growth}%
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Revenue Attribution */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader
            title="Revenue Attribution"
            subtitle="Where your revenue comes from"
            icon={<PieChart className="h-5 w-5 text-sage-deep" />}
          />
          <div className="mt-6">
            {/* Simple bar visualization */}
            <div className="space-y-4">
              {revenueAttribution.map((source) => (
                <div key={source.source}>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-body text-text-primary">{source.source}</span>
                    <span className="text-body font-medium text-text-primary">
                      ₹{(source.amount / 1000).toFixed(0)}k ({source.percentage}%)
                    </span>
                  </div>
                  <div className="w-full h-3 bg-sand rounded-full overflow-hidden">
                    <div
                      className={`h-full ${source.color} rounded-full`}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-6 pt-4 border-t border-border">
              <div className="flex items-center justify-between">
                <span className="text-body font-medium text-text-primary">Total Revenue</span>
                <span className="text-h3 text-sage-deep">₹{(totalRevenue / 100000).toFixed(1)}L</span>
              </div>
            </div>
          </div>
        </Card>

        <Card>
          <CardHeader
            title="Key Insights"
            subtitle="AI-generated summary"
          />
          <div className="mt-4 space-y-4">
            <div className="p-4 bg-status-success/5 border border-status-success/20 rounded-lg">
              <div className="flex items-start gap-3">
                <TrendingUp className="h-5 w-5 text-status-success flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-text-primary">Strong Retention</p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    April cohort shows 78% 3-month retention, above industry average of 65%
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-status-warning/5 border border-status-warning/20 rounded-lg">
              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-status-warning flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-text-primary">Location Gap</p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    HSR Layout underperforming by 17% in occupancy. Consider schedule optimization.
                  </p>
                </div>
              </div>
            </div>
            <div className="p-4 bg-status-info/5 border border-status-info/20 rounded-lg">
              <div className="flex items-start gap-3">
                <IndianRupee className="h-5 w-5 text-status-info flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-text-primary">Revenue Mix</p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    Personal sessions growing 25% MoM. Consider expanding 1:1 offerings.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  )
}

