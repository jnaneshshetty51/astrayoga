'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  ArrowDown,
  Users,
  UserCheck,
  Star,
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Filter,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock funnel data
const funnelStages = [
  {
    stage: 'New Leads',
    count: 147,
    icon: Users,
    color: 'bg-status-info',
    description: 'All new inquiries this month',
  },
  {
    stage: 'Contacted',
    count: 128,
    icon: Users,
    color: 'bg-status-info/80',
    description: 'Leads we\'ve reached out to',
    dropOff: 19,
    dropOffRate: 13,
  },
  {
    stage: 'Trial Scheduled',
    count: 72,
    icon: UserCheck,
    color: 'bg-status-warning',
    description: 'Booked for trial class',
    dropOff: 56,
    dropOffRate: 44,
  },
  {
    stage: 'Trial Completed',
    count: 58,
    icon: UserCheck,
    color: 'bg-status-warning/80',
    description: 'Attended trial class',
    dropOff: 14,
    dropOffRate: 19,
  },
  {
    stage: 'Converted',
    count: 38,
    icon: Star,
    color: 'bg-status-success',
    description: 'Became paying members',
    dropOff: 20,
    dropOffRate: 34,
  },
]

// Drop-off analysis
const dropOffReasons = [
  { reason: 'No response to contact', count: 19, stage: 'Contacted' },
  { reason: 'Price concerns', count: 24, stage: 'Trial Scheduled' },
  { reason: 'Schedule conflict', count: 18, stage: 'Trial Scheduled' },
  { reason: 'No-show for trial', count: 14, stage: 'Trial Completed' },
  { reason: 'Not ready to commit', count: 12, stage: 'Converted' },
  { reason: 'Location too far', count: 8, stage: 'Converted' },
]

// Monthly comparison
const monthlyComparison = {
  current: { leads: 147, conversions: 38, rate: 26 },
  previous: { leads: 132, conversions: 32, rate: 24 },
}

export default function LeadFunnelPage() {
  const [timeRange, setTimeRange] = useState<'month' | 'quarter'>('month')

  const overallConversionRate = Math.round((funnelStages[4].count / funnelStages[0].count) * 100)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/leads" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Lead Funnel</h1>
          <p className="text-body text-text-secondary mt-1">
            Track conversion from lead to member
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTimeRange('month')}
            className={`px-4 py-2 rounded-button text-body-sm font-medium transition-all ${
              timeRange === 'month' ? 'bg-sage text-white' : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            This Month
          </button>
          <button
            onClick={() => setTimeRange('quarter')}
            className={`px-4 py-2 rounded-button text-body-sm font-medium transition-all ${
              timeRange === 'quarter' ? 'bg-sage text-white' : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            Quarter
          </button>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
          <p className="text-white/80 text-body-sm">Overall Conversion Rate</p>
          <p className="text-4xl font-semibold mt-2">{overallConversionRate}%</p>
          <div className="flex items-center gap-1 mt-2">
            <TrendingUp className="h-4 w-4" />
            <span className="text-body-sm">+2% vs last month</span>
          </div>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Total Leads</p>
          <p className="text-3xl font-semibold text-text-primary">{funnelStages[0].count}</p>
          <p className="text-body-sm text-status-success mt-1">
            +{monthlyComparison.current.leads - monthlyComparison.previous.leads} vs last month
          </p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Total Conversions</p>
          <p className="text-3xl font-semibold text-text-primary">{funnelStages[4].count}</p>
          <p className="text-body-sm text-status-success mt-1">
            +{monthlyComparison.current.conversions - monthlyComparison.previous.conversions} vs last month
          </p>
        </Card>
      </div>

      {/* Visual Funnel */}
      <Card>
        <CardHeader title="Conversion Funnel" subtitle="Lead journey from inquiry to membership" />
        <div className="mt-8 max-w-2xl mx-auto">
          {funnelStages.map((stage, index) => {
            const Icon = stage.icon
            const widthPercent = 100 - (index * 15)
            
            return (
              <div key={stage.stage} className="relative">
                {/* Stage Box */}
                <div
                  className={`${stage.color} mx-auto py-4 px-6 rounded-lg mb-2 transition-all hover:scale-102 cursor-pointer`}
                  style={{ width: `${widthPercent}%` }}
                >
                  <div className="flex items-center justify-between text-white">
                    <div className="flex items-center gap-3">
                      <Icon className="h-5 w-5" />
                      <span className="font-medium">{stage.stage}</span>
                    </div>
                    <span className="text-xl font-semibold">{stage.count}</span>
                  </div>
                </div>

                {/* Drop-off indicator */}
                {stage.dropOff && index < funnelStages.length && (
                  <div className="flex items-center justify-center gap-2 py-2">
                    <ArrowDown className="h-4 w-4 text-text-disabled" />
                    <span className="text-body-sm text-status-error">
                      -{stage.dropOff} ({stage.dropOffRate}% drop-off)
                    </span>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </Card>

      {/* Stage Conversion Details */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Stage-by-Stage */}
        <Card>
          <CardHeader title="Stage Conversion Rates" />
          <div className="mt-4 space-y-4">
            {funnelStages.slice(0, -1).map((stage, index) => {
              const nextStage = funnelStages[index + 1]
              const conversionRate = Math.round((nextStage.count / stage.count) * 100)
              
              return (
                <div key={stage.stage} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="text-body-sm text-text-secondary w-32">{stage.stage}</div>
                    <ArrowDown className="h-4 w-4 text-text-disabled" />
                    <div className="text-body-sm text-text-secondary w-32">{nextStage.stage}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-24 h-2 bg-sage-tint rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          conversionRate >= 70 ? 'bg-status-success' :
                          conversionRate >= 50 ? 'bg-status-warning' : 'bg-status-error'
                        }`}
                        style={{ width: `${conversionRate}%` }}
                      />
                    </div>
                    <span className={`text-body font-medium w-12 text-right ${
                      conversionRate >= 70 ? 'text-status-success' :
                      conversionRate >= 50 ? 'text-status-warning' : 'text-status-error'
                    }`}>
                      {conversionRate}%
                    </span>
                  </div>
                </div>
              )
            })}
          </div>
        </Card>

        {/* Drop-off Reasons */}
        <Card>
          <CardHeader 
            title="Top Drop-off Reasons" 
            icon={<AlertTriangle className="h-5 w-5 text-status-warning" />}
          />
          <div className="mt-4 space-y-3">
            {dropOffReasons.slice(0, 5).map((reason, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-sand rounded-lg">
                <div>
                  <p className="text-body text-text-primary">{reason.reason}</p>
                  <Badge variant="neutral" size="sm">{reason.stage}</Badge>
                </div>
                <span className="text-body font-medium text-status-error">{reason.count}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recommendations */}
      <Card className="bg-status-info/5 border-status-info/20">
        <CardHeader title="💡 Recommendations to Improve Conversion" />
        <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="p-4 bg-white rounded-lg">
            <h4 className="text-body font-medium text-text-primary">Reduce Trial No-Shows</h4>
            <p className="text-body-sm text-text-secondary mt-1">
              Send reminder messages 24h and 2h before trial classes
            </p>
            <Link href="/communications/templates" className="text-body-sm text-sage-deep mt-2 inline-block hover:underline">
              Set up reminders →
            </Link>
          </div>
          <div className="p-4 bg-white rounded-lg">
            <h4 className="text-body font-medium text-text-primary">Address Price Concerns</h4>
            <p className="text-body-sm text-text-secondary mt-1">
              Consider trial-to-membership discount offers
            </p>
            <Link href="/campaigns" className="text-body-sm text-sage-deep mt-2 inline-block hover:underline">
              Create campaign →
            </Link>
          </div>
          <div className="p-4 bg-white rounded-lg">
            <h4 className="text-body font-medium text-text-primary">Follow Up Faster</h4>
            <p className="text-body-sm text-text-secondary mt-1">
              Contact new leads within 2 hours for best results
            </p>
            <Link href="/leads" className="text-body-sm text-sage-deep mt-2 inline-block hover:underline">
              View pending leads →
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}

