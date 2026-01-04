'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  MessageSquare,
  Send,
  Search,
  Filter,
  Clock,
  CheckCheck,
  User,
  FileText,
  Plus,
  Phone,
  Mail,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar, Input } from '@/components/ui'

// Mock message history
const messageHistory = [
  {
    id: 1,
    client: 'Arjun Reddy',
    phone: '9876500001',
    lastMessage: 'Your membership expires in 3 days. Renew now to continue your yoga journey!',
    type: 'renewal',
    status: 'delivered',
    timestamp: '2026-01-02 10:30 AM',
    direction: 'outbound',
  },
  {
    id: 2,
    client: 'Meera Singh',
    phone: '9876500002',
    lastMessage: 'Thank you for renewing! See you at Morning Flow tomorrow.',
    type: 'confirmation',
    status: 'delivered',
    timestamp: '2026-01-02 09:15 AM',
    direction: 'outbound',
  },
  {
    id: 3,
    client: 'Sanjay Kapoor',
    phone: '9876512345',
    lastMessage: 'Hi! Your trial class is scheduled for tomorrow at 6 AM. Looking forward to seeing you!',
    type: 'reminder',
    status: 'delivered',
    timestamp: '2026-01-01 06:00 PM',
    direction: 'outbound',
  },
  {
    id: 4,
    client: 'Neha Gupta',
    phone: '9876500008',
    lastMessage: 'We miss you! Come back and get 20% off your next membership.',
    type: 'win-back',
    status: 'read',
    timestamp: '2025-12-30 11:00 AM',
    direction: 'outbound',
  },
  {
    id: 5,
    client: 'Vikram Joshi',
    phone: '9876500003',
    lastMessage: 'Payment reminder: ₹4,500 is overdue. Please complete payment to avoid service interruption.',
    type: 'payment',
    status: 'delivered',
    timestamp: '2025-12-28 02:00 PM',
    direction: 'outbound',
  },
]

// Quick templates
const quickTemplates = [
  { id: 1, name: 'Renewal Reminder', type: 'renewal' },
  { id: 2, name: 'Class Reminder', type: 'reminder' },
  { id: 3, name: 'Trial Follow-up', type: 'follow-up' },
  { id: 4, name: 'Payment Due', type: 'payment' },
]

// Audience segments for targeted messaging
const audienceSegments = [
  { id: 'expiring', name: 'Expiring Members', count: 12, description: 'Membership expires in 7 days' },
  { id: 'trial', name: 'Trial Users', count: 8, description: 'Completed trial, not converted' },
  { id: 'inactive', name: 'Inactive Clients', count: 15, description: 'No class in 14+ days' },
  { id: 'overdue', name: 'Payment Overdue', count: 5, description: 'Outstanding payments' },
  { id: 'all', name: 'All Active Members', count: 156, description: 'Everyone with active membership' },
]

// Message stats
const messageStats = {
  sent: 156,
  delivered: 148,
  read: 112,
  deliveryRate: 95,
}

const messageTypes = ['All', 'Renewal', 'Reminder', 'Payment', 'Follow-up', 'Win-back']

export default function CommunicationsPage() {
  const [activeType, setActiveType] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [showCompose, setShowCompose] = useState(false)
  const [selectedAudience, setSelectedAudience] = useState<string | null>(null)
  const [composeData, setComposeData] = useState({
    recipient: '',
    template: '',
    message: '',
    audience: '',
  })

  const getTypeBadge = (type: string) => {
    const variants: Record<string, 'success' | 'warning' | 'error' | 'info' | 'neutral'> = {
      renewal: 'warning',
      reminder: 'info',
      payment: 'error',
      'follow-up': 'neutral',
      'win-back': 'success',
      confirmation: 'success',
    }
    return <Badge variant={variants[type] || 'neutral'} size="sm">{type}</Badge>
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'delivered':
        return <CheckCheck className="h-4 w-4 text-status-info" />
      case 'read':
        return <CheckCheck className="h-4 w-4 text-status-success" />
      case 'pending':
        return <Clock className="h-4 w-4 text-status-warning" />
      default:
        return null
    }
  }

  const filteredMessages = messageHistory.filter(
    (msg) =>
      (activeType === 'All' || msg.type.toLowerCase() === activeType.toLowerCase()) &&
      (msg.client.toLowerCase().includes(searchQuery.toLowerCase()) ||
        msg.lastMessage.toLowerCase().includes(searchQuery.toLowerCase()))
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Communication Center</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage client communications and message templates
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/communications/templates">
            <Button variant="secondary" icon={FileText}>
              Templates
            </Button>
          </Link>
          <Button variant="primary" icon={Send} onClick={() => setShowCompose(true)}>
            New Message
          </Button>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Sent This Month</p>
              <p className="text-2xl font-semibold text-sage-deep">{messageStats.sent}</p>
            </div>
            <Send className="h-8 w-8 text-sage" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Delivered</p>
              <p className="text-2xl font-semibold text-text-primary">{messageStats.delivered}</p>
            </div>
            <CheckCheck className="h-8 w-8 text-status-info" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Read</p>
              <p className="text-2xl font-semibold text-text-primary">{messageStats.read}</p>
            </div>
            <CheckCheck className="h-8 w-8 text-status-success" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Delivery Rate</p>
              <p className="text-2xl font-semibold text-text-primary">{messageStats.deliveryRate}%</p>
            </div>
            <MessageSquare className="h-8 w-8 text-sage" />
          </div>
        </Card>
      </div>

      {/* Compose Modal */}
      {showCompose && (
        <Card className="border-2 border-sage">
          <CardHeader
            title="Compose Message"
            action={
              <button
                onClick={() => {
                  setShowCompose(false)
                  setSelectedAudience(null)
                }}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            }
          />
          <div className="mt-4 space-y-4">
            {/* Step 1: Select Audience */}
            <div>
              <label className="block text-label text-text-secondary mb-2">
                1. Select Audience
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {audienceSegments.map((segment) => (
                  <button
                    key={segment.id}
                    onClick={() => {
                      setSelectedAudience(segment.id)
                      setComposeData({ ...composeData, audience: segment.name })
                    }}
                    className={`flex items-center justify-between p-3 rounded-lg border text-left transition-all ${
                      selectedAudience === segment.id
                        ? 'border-sage bg-sage-tint'
                        : 'border-border bg-white hover:bg-sand'
                    }`}
                  >
                    <div>
                      <p className="text-body font-medium text-text-primary">{segment.name}</p>
                      <p className="text-body-sm text-text-secondary">{segment.description}</p>
                    </div>
                    <Badge variant={selectedAudience === segment.id ? 'success' : 'neutral'} size="sm">
                      {segment.count}
                    </Badge>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Individual Recipient (alternative) */}
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-border" />
              </div>
              <div className="relative flex justify-center text-xs">
                <span className="bg-white px-3 text-text-secondary">Or send to individual</span>
              </div>
            </div>
            <Input
              label=""
              placeholder="Search client or enter phone number..."
              value={composeData.recipient}
              onChange={(e) => {
                setComposeData({ ...composeData, recipient: e.target.value })
                setSelectedAudience(null)
              }}
            />

            {/* Step 3: Choose Template */}
            <div>
              <label className="block text-label text-text-secondary mb-2">
                2. Choose Template
              </label>
              <div className="flex flex-wrap gap-2">
                {quickTemplates.map((template) => (
                  <button
                    key={template.id}
                    onClick={() =>
                      setComposeData({
                        ...composeData,
                        template: template.name,
                        message: `[${template.name}] - Template message will be loaded here...`,
                      })
                    }
                    className={`px-3 py-1.5 rounded-full text-body-sm transition-all ${
                      composeData.template === template.name
                        ? 'bg-sage text-white'
                        : 'bg-sage-tint text-text-secondary hover:bg-sage-soft'
                    }`}
                  >
                    {template.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Message */}
            <div>
              <label className="block text-label text-text-secondary mb-2">
                3. Compose Message
              </label>
              <textarea
                value={composeData.message}
                onChange={(e) => setComposeData({ ...composeData, message: e.target.value })}
                placeholder="Type your message..."
                rows={4}
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
              />
              <p className="text-body-sm text-text-secondary mt-1">
                {composeData.message.length}/500 characters
              </p>
            </div>

            {/* Summary & Send */}
            {(selectedAudience || composeData.recipient) && composeData.message && (
              <div className="p-3 bg-sand rounded-lg">
                <p className="text-body-sm text-text-secondary">
                  Sending to:{' '}
                  <span className="font-medium text-text-primary">
                    {selectedAudience
                      ? audienceSegments.find((s) => s.id === selectedAudience)?.name
                      : composeData.recipient}
                  </span>
                  {selectedAudience && (
                    <span className="text-sage-deep">
                      {' '}({audienceSegments.find((s) => s.id === selectedAudience)?.count} recipients)
                    </span>
                  )}
                </p>
              </div>
            )}

            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => {
                setShowCompose(false)
                setSelectedAudience(null)
              }}>
                Cancel
              </Button>
              <Button 
                variant="primary" 
                icon={Send}
                disabled={!(selectedAudience || composeData.recipient) || !composeData.message}
              >
                Send Message
              </Button>
            </div>
          </div>
        </Card>
      )}

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {messageTypes.map((type) => (
            <button
              key={type}
              onClick={() => setActiveType(type)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                activeType === type
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {type}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search messages..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Message History */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Message History" subtitle={`${filteredMessages.length} messages`} />
        </div>
        <div className="divide-y divide-border">
          {filteredMessages.map((message) => (
            <div
              key={message.id}
              className="p-5 hover:bg-sage-tint/30 transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <Avatar name={message.client} size="md" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">
                        {message.client}
                      </h3>
                      {getTypeBadge(message.type)}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1 line-clamp-2">
                      {message.lastMessage}
                    </p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-body-sm text-text-disabled flex items-center gap-1">
                        <Phone className="h-3.5 w-3.5" />
                        {message.phone}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    {getStatusIcon(message.status)}
                    <span className="text-body-sm text-text-secondary capitalize">
                      {message.status}
                    </span>
                  </div>
                  <p className="text-body-sm text-text-disabled mt-1">
                    {message.timestamp}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

