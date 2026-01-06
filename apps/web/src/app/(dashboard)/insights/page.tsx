'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Brain,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Users,
  Calendar,
  IndianRupee,
  Lightbulb,
  ChevronRight,
  Sparkles,
  BarChart3,
  Clock,
  Target,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'
import {
  MOCK_CHURN_RISK,
  MOCK_CAPACITY_SUGGESTIONS,
  MOCK_REVENUE_FORECAST,
  MOCK_INSIGHTS_SUMMARY,
} from '@/lib/mock-data'


export default function InsightsHubPage() {
  const [selectedTab, setSelectedTab] = useState<'churn' | 'capacity' | 'revenue'>('churn')

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-status-info to-status-info/70 rounded-xl">
              <Brain className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-h1 text-text-primary">Insights Hub</h1>
              <p className="text-body text-text-secondary">
                AI-powered predictions and recommendations
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-status-info/10 rounded-lg">
          <Sparkles className="h-4 w-4 text-status-info" />
          <span className="text-body-sm text-status-info font-medium">AI Advisory Mode</span>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-status-error">At-Risk Clients</p>
              <p className="text-3xl font-semibold text-status-error mt-1">
                {MOCK_INSIGHTS_SUMMARY.atRiskClients}
              </p>
              <p className="text-body-sm text-text-secondary mt-1">
                ₹{(MOCK_INSIGHTS_SUMMARY.atRiskRevenue / 1000).toFixed(0)}k at risk
              </p>
            </div>
            <AlertTriangle className="h-8 w-8 text-status-error/50" />
          </div>
        </Card>

        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-status-success">Revenue Forecast</p>
              <p className="text-3xl font-semibold text-status-success mt-1">
                +{MOCK_REVENUE_FORECAST.growth}%
              </p>
              <p className="text-body-sm text-text-secondary mt-1">Next month</p>
            </div>
            <TrendingUp className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Optimization Opportunities</p>
              <p className="text-3xl font-semibold text-text-primary mt-1">
                {MOCK_INSIGHTS_SUMMARY.optimizationOpportunities}
              </p>
              <p className="text-body-sm text-text-secondary mt-1">Capacity suggestions</p>
            </div>
            <Target className="h-8 w-8 text-sage/50" />
          </div>
        </Card>

        <Card className="bg-sage-tint border-0">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-sage-deep">Estimated Gain</p>
              <p className="text-3xl font-semibold text-sage-deep mt-1">
                ₹{(MOCK_INSIGHTS_SUMMARY.estimatedGain / 1000).toFixed(0)}k
              </p>
              <p className="text-body-sm text-text-secondary mt-1">If all suggestions applied</p>
            </div>
            <IndianRupee className="h-8 w-8 text-sage" />
          </div>
        </Card>
      </div>

      {/* Tab Navigation */}
      <div className="flex gap-2 border-b border-border pb-2">
        {[
          { id: 'churn', label: 'Churn Risk', icon: AlertTriangle },
          { id: 'capacity', label: 'Capacity Optimization', icon: BarChart3 },
          { id: 'revenue', label: 'Revenue Forecast', icon: TrendingUp },
        ].map((tab) => {
          const Icon = tab.icon
          return (
            <button
              key={tab.id}
              onClick={() => setSelectedTab(tab.id as any)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body-sm font-medium transition-all ${selectedTab === tab.id
                ? 'bg-sage text-white'
                : 'text-text-secondary hover:bg-sage-tint'
                }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          )
        })}
      </div>

      {/* Tab Content */}
      {selectedTab === 'churn' && (
        <div className="space-y-4">
          <Card className="bg-status-warning/5 border-status-warning/20">
            <div className="flex items-start gap-3">
              <Lightbulb className="h-5 w-5 text-status-warning flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-body font-medium text-text-primary">AI Advisory Note</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  These predictions are based on attendance patterns, payment history, and engagement metrics.
                  Take action within 7 days for best results. All suggestions are advisory only.
                </p>
              </div>
            </div>
          </Card>

          {MOCK_CHURN_RISK.map((client: any) => (
            <Card key={client.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={client.name} size="lg" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{client.name}</h3>
                      <Badge
                        variant={client.risk >= 80 ? 'error' : client.risk >= 60 ? 'warning' : 'info'}
                        size="sm"
                      >
                        {client.risk}% risk
                      </Badge>
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">{client.reason}</p>
                    <p className="text-body-sm text-text-disabled mt-1">
                      Last class: {client.lastClass} · LTV: ₹{client.ltv.toLocaleString()}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-24">
                    <div className="flex justify-between text-body-sm mb-1">
                      <span className="text-text-secondary">Risk</span>
                      <span className={client.risk >= 80 ? 'text-status-error' : 'text-status-warning'}>
                        {client.risk}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-sage-tint rounded-full">
                      <div
                        className={`h-full rounded-full ${client.risk >= 80 ? 'bg-status-error' : 'bg-status-warning'
                          }`}
                        style={{ width: `${client.risk}%` }}
                      />
                    </div>
                  </div>
                  <Link href={`/clients/${client.id}`}>
                    <Button variant="primary" size="sm">
                      Take Action
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}

          <Link href="/insights/recommendations">
            <Card className="bg-gradient-to-r from-sage-tint to-sand cursor-pointer hover:shadow-card-hover transition-all">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-body font-medium text-text-primary">View All Recommendations</h3>
                  <p className="text-body-sm text-text-secondary">
                    See suggested actions for each at-risk client
                  </p>
                </div>
                <ChevronRight className="h-5 w-5 text-text-secondary" />
              </div>
            </Card>
          </Link>
        </div>
      )}

      {selectedTab === 'capacity' && (
        <div className="space-y-4">
          {MOCK_CAPACITY_SUGGESTIONS.map((suggestion: any) => (
            <Card key={suggestion.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${suggestion.type === 'expand' ? 'bg-status-success/10' :
                    suggestion.type === 'optimize' ? 'bg-status-info/10' : 'bg-status-warning/10'
                    }`}>
                    {suggestion.type === 'expand' ? (
                      <TrendingUp className="h-6 w-6 text-status-success" />
                    ) : suggestion.type === 'optimize' ? (
                      <Clock className="h-6 w-6 text-status-info" />
                    ) : (
                      <TrendingDown className="h-6 w-6 text-status-warning" />
                    )}
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{suggestion.title}</h3>
                      <Badge
                        variant={suggestion.confidence >= 80 ? 'success' : suggestion.confidence >= 60 ? 'info' : 'neutral'}
                        size="sm"
                      >
                        {suggestion.confidence}% confidence
                      </Badge>
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">{suggestion.reason}</p>
                    <p className="text-body-sm text-sage-deep mt-2 font-medium">
                      💡 {suggestion.impact}
                    </p>
                  </div>
                </div>
                <Button variant="secondary" size="sm">
                  Review
                </Button>
              </div>
            </Card>
          ))}
        </div>
      )}

      {selectedTab === 'revenue' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader title="Revenue Projection" subtitle="Next 30 days" />
              <div className="mt-6 text-center">
                <p className="text-body-sm text-text-secondary">Current Monthly</p>
                <p className="text-2xl font-semibold text-text-primary">
                  ₹{(MOCK_REVENUE_FORECAST.current / 1000).toFixed(0)}k
                </p>
                <div className="flex items-center justify-center gap-2 mt-4">
                  <TrendingUp className="h-6 w-6 text-status-success" />
                  <span className="text-h2 text-status-success">+{MOCK_REVENUE_FORECAST.growth}%</span>
                </div>
                <p className="text-body-sm text-text-secondary mt-2">
                  Projected: ₹{(MOCK_REVENUE_FORECAST.projected / 1000).toFixed(0)}k
                </p>
              </div>
            </Card>

            <Card>
              <CardHeader title="Growth Factors" />
              <div className="mt-4 space-y-3">
                {MOCK_REVENUE_FORECAST.factors.map((factor: any, index: number) => (
                  <div key={index} className="flex items-center gap-3 p-3 bg-sage-tint/50 rounded-lg">
                    <Sparkles className="h-4 w-4 text-sage-deep" />
                    <span className="text-body text-text-primary">{factor}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          <Card className="bg-status-info/5 border-status-info/20">
            <div className="flex items-start gap-3">
              <Brain className="h-5 w-5 text-status-info flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-body font-medium text-text-primary">How AI Calculates This</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  Projections are based on historical revenue patterns, seasonal trends, current membership
                  renewals pipeline, lead conversion rates, and recent marketing activity. Accuracy improves
                  with more historical data.
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

