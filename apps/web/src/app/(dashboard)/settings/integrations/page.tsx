'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Globe,
  CreditCard,
  Mail,
  MessageSquare,
  Database,
  CheckCircle,
  XCircle,
  Settings,
  ExternalLink,
  RefreshCcw,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock integrations data
const integrations = [
  {
    id: 1,
    name: 'Website Lead Form',
    category: 'Lead Capture',
    icon: Globe,
    description: 'Capture leads from your website contact forms',
    status: 'connected',
    lastSync: '2 minutes ago',
    stats: { leads: 45 },
  },
  {
    id: 2,
    name: 'Razorpay',
    category: 'Payments',
    icon: CreditCard,
    description: 'Accept payments via UPI, cards, and net banking',
    status: 'connected',
    lastSync: '5 minutes ago',
    stats: { transactions: 156, volume: '₹4.2L' },
  },
  {
    id: 3,
    name: 'WhatsApp Business',
    category: 'Communication',
    icon: MessageSquare,
    description: 'Send automated messages and reminders',
    status: 'connected',
    lastSync: '1 hour ago',
    stats: { messagesSent: 328 },
  },
  {
    id: 4,
    name: 'Email (SMTP)',
    category: 'Communication',
    icon: Mail,
    description: 'Send emails for confirmations and reminders',
    status: 'disconnected',
    lastSync: null,
    stats: null,
  },
  {
    id: 5,
    name: 'Google Calendar',
    category: 'Scheduling',
    icon: Database,
    description: 'Sync class schedules with Google Calendar',
    status: 'available',
    lastSync: null,
    stats: null,
  },
]

// Integration categories
const categories = ['All', 'Lead Capture', 'Payments', 'Communication', 'Scheduling']

export default function IntegrationsPage() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [showConfigModal, setShowConfigModal] = useState<string | null>(null)

  const filteredIntegrations = integrations.filter(
    (i) => activeCategory === 'All' || i.category === activeCategory
  )

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'connected':
        return <Badge variant="success" size="sm">Connected</Badge>
      case 'disconnected':
        return <Badge variant="error" size="sm">Disconnected</Badge>
      default:
        return <Badge variant="neutral" size="sm">Available</Badge>
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-h1 text-text-primary">Integrations</h1>
          <p className="text-body text-text-secondary mt-1">
            Connect external services and tools
          </p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Connected</p>
              <p className="text-2xl font-semibold text-status-success">
                {integrations.filter((i) => i.status === 'connected').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-status-success" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Available</p>
              <p className="text-2xl font-semibold text-text-primary">
                {integrations.filter((i) => i.status === 'available').length}
              </p>
            </div>
            <Database className="h-8 w-8 text-sage" />
          </div>
        </Card>
        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Needs Attention</p>
              <p className="text-2xl font-semibold text-status-error">
                {integrations.filter((i) => i.status === 'disconnected').length}
              </p>
            </div>
            <XCircle className="h-8 w-8 text-status-error" />
          </div>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`px-4 py-2 rounded-full text-body-sm font-medium whitespace-nowrap transition-all ${
              activeCategory === category
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Integrations List */}
      <div className="space-y-4">
        {filteredIntegrations.map((integration) => {
          const Icon = integration.icon
          return (
            <Card key={integration.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    integration.status === 'connected' ? 'bg-status-success/10' :
                    integration.status === 'disconnected' ? 'bg-status-error/10' : 'bg-sage-tint'
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      integration.status === 'connected' ? 'text-status-success' :
                      integration.status === 'disconnected' ? 'text-status-error' : 'text-sage-deep'
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{integration.name}</h3>
                      {getStatusBadge(integration.status)}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">{integration.description}</p>
                    {integration.lastSync && (
                      <p className="text-body-sm text-text-disabled mt-2">
                        Last synced: {integration.lastSync}
                      </p>
                    )}
                    {integration.stats && (
                      <div className="flex items-center gap-4 mt-2">
                        {Object.entries(integration.stats).map(([key, value]) => (
                          <div key={key} className="flex items-center gap-1">
                            <span className="text-body-sm text-text-secondary capitalize">
                              {key.replace(/([A-Z])/g, ' $1')}:
                            </span>
                            <span className="text-body-sm font-medium text-text-primary">{value}</span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {integration.status === 'connected' && (
                    <>
                      <Button variant="ghost" size="sm" icon={RefreshCcw}>
                        Sync
                      </Button>
                      <Button variant="secondary" size="sm" icon={Settings}>
                        Configure
                      </Button>
                    </>
                  )}
                  {integration.status === 'disconnected' && (
                    <Button variant="primary" size="sm">
                      Reconnect
                    </Button>
                  )}
                  {integration.status === 'available' && (
                    <Button variant="primary" size="sm">
                      Connect
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* API Access */}
      <Card>
        <CardHeader title="API Access" subtitle="For developers and advanced integrations" />
        <div className="mt-4 p-4 bg-sand rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body font-medium text-text-primary">API Key</p>
              <p className="text-body-sm text-text-secondary mt-1">
                Use this key to integrate with custom applications
              </p>
            </div>
            <div className="flex items-center gap-2">
              <code className="px-3 py-1.5 bg-white rounded text-body-sm text-text-secondary">
                ak_live_••••••••••••••••
              </code>
              <Button variant="secondary" size="sm">
                Show Key
              </Button>
            </div>
          </div>
        </div>
        <div className="mt-4 flex items-center gap-2">
          <ExternalLink className="h-4 w-4 text-sage-deep" />
          <a href="#" className="text-body-sm text-sage-deep hover:underline">
            View API Documentation
          </a>
        </div>
      </Card>

      {/* Webhooks */}
      <Card>
        <CardHeader
          title="Webhooks"
          subtitle="Receive real-time notifications for events"
          action={<Button variant="secondary" size="sm">Add Webhook</Button>}
        />
        <div className="mt-4 text-center py-8 text-text-secondary">
          <Database className="h-12 w-12 mx-auto mb-3 text-text-disabled" />
          <p className="text-body">No webhooks configured</p>
          <p className="text-body-sm">Set up webhooks to receive event notifications</p>
        </div>
      </Card>
    </div>
  )
}

