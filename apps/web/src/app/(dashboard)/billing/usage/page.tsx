'use client'

import Link from 'next/link'
import {
  ArrowLeft,
  BarChart3,
  Building2,
  Users,
  Zap,
  FileText,
  MessageSquare,
  TrendingUp,
  AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Detailed usage data
const usageData = {
  locations: {
    used: 3,
    limit: 5,
    details: [
      { name: 'Koramangala', clients: 180, active: true },
      { name: 'Indiranagar', clients: 165, active: true },
      { name: 'HSR Layout', clients: 140, active: true },
    ],
  },
  clients: {
    used: 485,
    limit: 'Unlimited',
    growth: 24,
    trend: [380, 420, 445, 468, 485],
  },
  automations: {
    used: 5,
    limit: 20,
    executions: 892,
    details: [
      { name: 'Renewal Reminder', executions: 312 },
      { name: 'Missed Class Follow-up', executions: 245 },
      { name: 'Inactive Client Nudge', executions: 178 },
      { name: 'Class Reminder', executions: 89 },
      { name: 'Payment Overdue', executions: 68 },
    ],
  },
  messages: {
    sent: 1247,
    limit: 5000,
    details: [
      { channel: 'WhatsApp', count: 892 },
      { channel: 'Email', count: 285 },
      { channel: 'SMS', count: 70 },
    ],
  },
  storage: {
    used: 2.4,
    limit: 10,
    unit: 'GB',
    details: [
      { type: 'Documents', size: 1.2 },
      { type: 'Images', size: 0.8 },
      { type: 'Reports', size: 0.4 },
    ],
  },
}

export default function UsagePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/billing" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Plans & Usage</h1>
          <p className="text-body text-text-secondary mt-1">
            Track your resource usage and limits
          </p>
        </div>
      </div>

      {/* Usage Summary */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className={usageData.locations.used >= usageData.locations.limit * 0.8 ? 'border-status-warning/50' : ''}>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Locations</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageData.locations.used}/{usageData.locations.limit}
              </p>
            </div>
            <Building2 className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className={`h-full rounded-full ${
                  usageData.locations.used >= usageData.locations.limit * 0.8 ? 'bg-status-warning' : 'bg-sage'
                }`}
                style={{ width: `${(usageData.locations.used / usageData.locations.limit) * 100}%` }}
              />
            </div>
            <p className="text-body-sm text-text-secondary mt-2">
              {usageData.locations.limit - usageData.locations.used} remaining
            </p>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active Clients</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageData.clients.used}
              </p>
            </div>
            <Users className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4 flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-status-success" />
            <span className="text-body-sm text-status-success">+{usageData.clients.growth} this month</span>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Automations</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageData.automations.used}/{usageData.automations.limit}
              </p>
            </div>
            <Zap className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className="h-full bg-sage rounded-full"
                style={{ width: `${(usageData.automations.used / usageData.automations.limit) * 100}%` }}
              />
            </div>
            <p className="text-body-sm text-text-secondary mt-2">
              {usageData.automations.executions} total executions
            </p>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Messages Sent</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageData.messages.sent.toLocaleString()}
              </p>
            </div>
            <MessageSquare className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className="h-full bg-sage rounded-full"
                style={{ width: `${(usageData.messages.sent / usageData.messages.limit) * 100}%` }}
              />
            </div>
            <p className="text-body-sm text-text-secondary mt-2">
              {usageData.messages.limit - usageData.messages.sent} remaining this month
            </p>
          </div>
        </Card>
      </div>

      {/* Detailed Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Locations Detail */}
        <Card>
          <CardHeader title="Locations Breakdown" />
          <div className="mt-4 space-y-3">
            {usageData.locations.details.map((location) => (
              <div key={location.name} className="flex items-center justify-between p-3 bg-sand rounded-lg">
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-sage-deep" />
                  <span className="text-body text-text-primary">{location.name}</span>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-body-sm text-text-secondary">{location.clients} clients</span>
                  <Badge variant={location.active ? 'success' : 'neutral'} size="sm">
                    {location.active ? 'Active' : 'Inactive'}
                  </Badge>
                </div>
              </div>
            ))}
            {usageData.locations.used < usageData.locations.limit && (
              <Link href="/org/locations/new">
                <Button variant="secondary" className="w-full">
                  Add Location ({usageData.locations.limit - usageData.locations.used} available)
                </Button>
              </Link>
            )}
          </div>
        </Card>

        {/* Automations Detail */}
        <Card>
          <CardHeader title="Automation Executions" subtitle="This month" />
          <div className="mt-4 space-y-3">
            {usageData.automations.details.map((automation) => (
              <div key={automation.name} className="flex items-center justify-between">
                <span className="text-body text-text-primary">{automation.name}</span>
                <span className="text-body font-medium text-text-primary">{automation.executions}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-border flex items-center justify-between">
              <span className="text-body font-medium text-text-primary">Total</span>
              <span className="text-body font-medium text-sage-deep">{usageData.automations.executions}</span>
            </div>
          </div>
        </Card>

        {/* Messages Detail */}
        <Card>
          <CardHeader title="Message Usage" subtitle="By channel" />
          <div className="mt-4 space-y-4">
            {usageData.messages.details.map((channel) => (
              <div key={channel.channel}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body text-text-primary">{channel.channel}</span>
                  <span className="text-body-sm text-text-secondary">{channel.count.toLocaleString()}</span>
                </div>
                <div className="w-full h-2 bg-sage-tint rounded-full">
                  <div
                    className="h-full bg-sage rounded-full"
                    style={{ width: `${(channel.count / usageData.messages.sent) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>

        {/* Storage Detail */}
        <Card>
          <CardHeader title="Storage Usage" subtitle={`${usageData.storage.used}/${usageData.storage.limit} ${usageData.storage.unit}`} />
          <div className="mt-4 space-y-4">
            {usageData.storage.details.map((item) => (
              <div key={item.type}>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body text-text-primary">{item.type}</span>
                  <span className="text-body-sm text-text-secondary">{item.size} GB</span>
                </div>
                <div className="w-full h-2 bg-sage-tint rounded-full">
                  <div
                    className="h-full bg-sage rounded-full"
                    style={{ width: `${(item.size / usageData.storage.limit) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Upgrade CTA */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Need more resources?</h3>
            <p className="text-body text-text-secondary mt-1">
              Upgrade your plan to unlock more locations, automations, and storage
            </p>
          </div>
          <Button variant="primary">
            View Plans
          </Button>
        </div>
      </Card>
    </div>
  )
}

