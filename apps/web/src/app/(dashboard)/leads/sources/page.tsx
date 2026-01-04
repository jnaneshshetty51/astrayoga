'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Globe,
  Users,
  Megaphone,
  UserPlus,
  Plus,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  Edit2,
  Trash2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock lead sources data
const leadSources = [
  {
    id: 1,
    name: 'Website',
    type: 'digital',
    icon: Globe,
    leads: 45,
    conversions: 18,
    conversionRate: 40,
    trend: 'up',
    trendValue: 12,
    color: 'bg-status-info',
  },
  {
    id: 2,
    name: 'Walk-ins',
    type: 'offline',
    icon: Users,
    leads: 28,
    conversions: 15,
    conversionRate: 54,
    trend: 'up',
    trendValue: 8,
    color: 'bg-sage',
  },
  {
    id: 3,
    name: 'Referrals',
    type: 'organic',
    icon: UserPlus,
    leads: 32,
    conversions: 22,
    conversionRate: 69,
    trend: 'up',
    trendValue: 15,
    color: 'bg-status-success',
  },
  {
    id: 4,
    name: 'Instagram Campaign',
    type: 'campaign',
    icon: Megaphone,
    leads: 24,
    conversions: 6,
    conversionRate: 25,
    trend: 'down',
    trendValue: -5,
    color: 'bg-terracotta',
  },
  {
    id: 5,
    name: 'Google Ads',
    type: 'campaign',
    icon: Globe,
    leads: 18,
    conversions: 4,
    conversionRate: 22,
    trend: 'stable',
    trendValue: 0,
    color: 'bg-status-warning',
  },
]

// Summary stats
const summaryStats = {
  totalLeads: 147,
  totalConversions: 65,
  avgConversionRate: 44,
  topSource: 'Referrals',
}

export default function LeadSourcesPage() {
  const [showAddSource, setShowAddSource] = useState(false)

  const totalLeads = leadSources.reduce((sum, s) => sum + s.leads, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/leads" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Lead Sources</h1>
          <p className="text-body text-text-secondary mt-1">
            Track where your leads are coming from
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setShowAddSource(true)}>
          Add Source
        </Button>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sage-tint border-0">
          <p className="text-body-sm text-text-secondary">Total Leads</p>
          <p className="text-2xl font-semibold text-sage-deep">{summaryStats.totalLeads}</p>
          <p className="text-body-sm text-text-secondary mt-1">This month</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Conversions</p>
          <p className="text-2xl font-semibold text-text-primary">{summaryStats.totalConversions}</p>
          <p className="text-body-sm text-status-success mt-1">+12% vs last month</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Avg. Conversion Rate</p>
          <p className="text-2xl font-semibold text-text-primary">{summaryStats.avgConversionRate}%</p>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <p className="text-body-sm text-text-secondary">Top Source</p>
          <p className="text-2xl font-semibold text-status-success">{summaryStats.topSource}</p>
          <p className="text-body-sm text-text-secondary mt-1">69% conversion</p>
        </Card>
      </div>

      {/* Add Source Modal */}
      {showAddSource && (
        <Card className="border-2 border-sage">
          <CardHeader
            title="Add Lead Source"
            action={
              <button onClick={() => setShowAddSource(false)} className="text-text-secondary hover:text-text-primary">
                ✕
              </button>
            }
          />
          <div className="mt-4 space-y-4">
            <div>
              <label className="block text-label text-text-secondary mb-2">Source Name</label>
              <input
                type="text"
                placeholder="e.g., Facebook Ads"
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">Type</label>
              <select className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage">
                <option value="digital">Digital</option>
                <option value="offline">Offline</option>
                <option value="organic">Organic</option>
                <option value="campaign">Campaign</option>
              </select>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowAddSource(false)}>Cancel</Button>
              <Button variant="primary">Add Source</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Source Distribution */}
      <Card>
        <CardHeader title="Lead Distribution by Source" />
        <div className="mt-4">
          <div className="flex h-8 rounded-lg overflow-hidden">
            {leadSources.map((source) => (
              <div
                key={source.id}
                className={`${source.color} relative group cursor-pointer`}
                style={{ width: `${(source.leads / totalLeads) * 100}%` }}
              >
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 bg-black/20 transition-opacity">
                  <span className="text-white text-body-sm font-medium">{source.name}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-4 mt-4">
            {leadSources.map((source) => (
              <div key={source.id} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded ${source.color}`} />
                <span className="text-body-sm text-text-secondary">
                  {source.name} ({Math.round((source.leads / totalLeads) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </Card>

      {/* Sources List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {leadSources.map((source) => {
          const Icon = source.icon
          return (
            <Card key={source.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${source.color}/10`}>
                    <Icon className={`h-5 w-5`} style={{ color: source.color.replace('bg-', '') }} />
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">{source.name}</h3>
                    <Badge variant="neutral" size="sm">{source.type}</Badge>
                  </div>
                </div>
                <div className="relative group">
                  <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                    <MoreVertical className="h-4 w-4 text-text-secondary" />
                  </button>
                  <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-border z-10">
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Edit2 className="h-4 w-4" /> Edit
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-status-error hover:bg-status-error/5">
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                  <p className="text-h3 text-text-primary">{source.leads}</p>
                  <p className="text-body-sm text-text-secondary">Leads</p>
                </div>
                <div>
                  <p className="text-h3 text-text-primary">{source.conversions}</p>
                  <p className="text-body-sm text-text-secondary">Conversions</p>
                </div>
                <div>
                  <p className={`text-h3 ${source.conversionRate >= 50 ? 'text-status-success' : source.conversionRate >= 30 ? 'text-status-warning' : 'text-status-error'}`}>
                    {source.conversionRate}%
                  </p>
                  <p className="text-body-sm text-text-secondary">Rate</p>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {source.trend === 'up' && <TrendingUp className="h-4 w-4 text-status-success" />}
                  {source.trend === 'down' && <TrendingDown className="h-4 w-4 text-status-error" />}
                  <span className={`text-body-sm ${
                    source.trend === 'up' ? 'text-status-success' :
                    source.trend === 'down' ? 'text-status-error' : 'text-text-secondary'
                  }`}>
                    {source.trendValue > 0 ? '+' : ''}{source.trendValue}% vs last month
                  </span>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Quick Link */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body font-medium text-text-primary">View Full Lead Funnel</h3>
            <p className="text-body-sm text-text-secondary">See conversion at each stage</p>
          </div>
          <Link href="/leads/funnel">
            <Button variant="primary">View Funnel</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

