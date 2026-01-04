'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Store,
  Search,
  CheckCircle,
  ExternalLink,
  CreditCard,
  MessageSquare,
  Mail,
  Calculator,
  BarChart3,
  Users,
  Calendar,
  Plug,
  Star,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Integration categories
const categories = ['All', 'Payments', 'Communication', 'Accounting', 'Marketing', 'Scheduling']

// Available integrations
const integrations = [
  {
    id: 1,
    name: 'Razorpay',
    category: 'Payments',
    description: 'Accept payments via UPI, cards, net banking, and wallets',
    icon: CreditCard,
    status: 'connected',
    popular: true,
    rating: 4.8,
    users: '10k+',
  },
  {
    id: 2,
    name: 'WhatsApp Business API',
    category: 'Communication',
    description: 'Send automated messages, reminders, and notifications',
    icon: MessageSquare,
    status: 'connected',
    popular: true,
    rating: 4.9,
    users: '15k+',
  },
  {
    id: 3,
    name: 'Tally',
    category: 'Accounting',
    description: 'Sync invoices and payments with Tally accounting software',
    icon: Calculator,
    status: 'available',
    popular: true,
    rating: 4.5,
    users: '5k+',
  },
  {
    id: 4,
    name: 'Zoho Books',
    category: 'Accounting',
    description: 'Automated bookkeeping and financial reporting',
    icon: Calculator,
    status: 'available',
    popular: false,
    rating: 4.6,
    users: '3k+',
  },
  {
    id: 5,
    name: 'Mailchimp',
    category: 'Marketing',
    description: 'Email marketing campaigns and automation',
    icon: Mail,
    status: 'available',
    popular: true,
    rating: 4.7,
    users: '8k+',
  },
  {
    id: 6,
    name: 'Google Analytics',
    category: 'Marketing',
    description: 'Track website traffic and user behavior',
    icon: BarChart3,
    status: 'available',
    popular: false,
    rating: 4.4,
    users: '12k+',
  },
  {
    id: 7,
    name: 'Facebook Lead Ads',
    category: 'Marketing',
    description: 'Capture leads directly from Facebook ads',
    icon: Users,
    status: 'available',
    popular: false,
    rating: 4.3,
    users: '2k+',
  },
  {
    id: 8,
    name: 'Google Calendar',
    category: 'Scheduling',
    description: 'Sync class schedules with Google Calendar',
    icon: Calendar,
    status: 'available',
    popular: true,
    rating: 4.6,
    users: '7k+',
  },
  {
    id: 9,
    name: 'Stripe',
    category: 'Payments',
    description: 'International payments and subscription billing',
    icon: CreditCard,
    status: 'available',
    popular: false,
    rating: 4.7,
    users: '4k+',
  },
  {
    id: 10,
    name: 'Twilio SMS',
    category: 'Communication',
    description: 'Send SMS reminders and notifications',
    icon: MessageSquare,
    status: 'available',
    popular: false,
    rating: 4.5,
    users: '3k+',
  },
]

export default function MarketplacePage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredIntegrations = integrations.filter((integration) => {
    const matchesCategory = selectedCategory === 'All' || integration.category === selectedCategory
    const matchesSearch = integration.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      integration.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

  const connectedCount = integrations.filter((i) => i.status === 'connected').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-sage to-sage-deep rounded-xl">
              <Store className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-h1 text-text-primary">Integration Marketplace</h1>
              <p className="text-body text-text-secondary">
                Connect your favorite tools and services
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 bg-status-success/10 rounded-lg">
          <CheckCircle className="h-4 w-4 text-status-success" />
          <span className="text-body-sm text-status-success font-medium">
            {connectedCount} Connected
          </span>
        </div>
      </div>

      {/* Search */}
      <div className="relative max-w-md">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-disabled" />
        <input
          type="text"
          placeholder="Search integrations..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full pl-12 pr-4 py-3 bg-white border border-border rounded-xl text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
        />
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-body-sm font-medium whitespace-nowrap transition-all ${
              selectedCategory === category
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Integrations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredIntegrations.map((integration) => {
          const Icon = integration.icon
          return (
            <Card key={integration.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${
                    integration.status === 'connected' ? 'bg-status-success/10' : 'bg-sage-tint'
                  }`}>
                    <Icon className={`h-6 w-6 ${
                      integration.status === 'connected' ? 'text-status-success' : 'text-sage-deep'
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{integration.name}</h3>
                      {integration.popular && (
                        <Badge variant="warning" size="sm">Popular</Badge>
                      )}
                    </div>
                    <Badge variant="neutral" size="sm">{integration.category}</Badge>
                  </div>
                </div>
                {integration.status === 'connected' && (
                  <CheckCircle className="h-5 w-5 text-status-success" />
                )}
              </div>

              <p className="text-body-sm text-text-secondary mb-4">{integration.description}</p>

              <div className="flex items-center gap-4 mb-4 text-body-sm text-text-secondary">
                <span className="flex items-center gap-1">
                  <Star className="h-3.5 w-3.5 text-status-warning fill-status-warning" />
                  {integration.rating}
                </span>
                <span>{integration.users} users</span>
              </div>

              <div className="pt-4 border-t border-border">
                {integration.status === 'connected' ? (
                  <div className="flex items-center justify-between">
                    <span className="text-body-sm text-status-success font-medium flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Connected
                    </span>
                    <Link href={`/settings/integrations`}>
                      <Button variant="secondary" size="sm">
                        Configure
                      </Button>
                    </Link>
                  </div>
                ) : (
                  <Button variant="primary" size="sm" className="w-full">
                    <Plug className="h-4 w-4 mr-1" />
                    Connect
                  </Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {/* Request Integration */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Don't see what you need?</h3>
            <p className="text-body text-text-secondary mt-1">
              Request a new integration and we'll consider adding it
            </p>
          </div>
          <Button variant="secondary" icon={ExternalLink}>
            Request Integration
          </Button>
        </div>
      </Card>
    </div>
  )
}

