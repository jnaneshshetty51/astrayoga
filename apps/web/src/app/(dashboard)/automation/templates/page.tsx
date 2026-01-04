'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Zap,
  RefreshCcw,
  Users,
  Calendar,
  AlertTriangle,
  MessageSquare,
  Mail,
  Bell,
  Heart,
  Star,
  Plus,
  Check,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Automation templates
const templates = [
  {
    id: 1,
    name: 'Renewal Reminder Series',
    category: 'Retention',
    description: 'Automated 3-step reminder sequence: 7 days, 3 days, and day of expiry',
    trigger: 'Membership expiry date',
    actions: ['WhatsApp', 'Email'],
    popularity: 'high',
    usedBy: 245,
    icon: RefreshCcw,
  },
  {
    id: 2,
    name: 'Missed Class Follow-up',
    category: 'Engagement',
    description: 'Reach out to clients who miss a class without prior cancellation',
    trigger: 'Attendance marked as absent',
    actions: ['WhatsApp'],
    popularity: 'high',
    usedBy: 189,
    icon: Users,
  },
  {
    id: 3,
    name: 'Inactive Client Nudge',
    category: 'Retention',
    description: 'Re-engage clients who haven\'t attended in 14+ days',
    trigger: 'No attendance for X days',
    actions: ['WhatsApp', 'Email'],
    popularity: 'medium',
    usedBy: 156,
    icon: Heart,
  },
  {
    id: 4,
    name: 'Class Reminder',
    category: 'Operations',
    description: 'Send automated reminders 24 hours before scheduled class',
    trigger: 'Class starts in 24 hours',
    actions: ['WhatsApp'],
    popularity: 'high',
    usedBy: 312,
    icon: Calendar,
  },
  {
    id: 5,
    name: 'Payment Overdue Alert',
    category: 'Finance',
    description: 'Notify clients when payment is overdue by 3+ days',
    trigger: 'Payment overdue',
    actions: ['WhatsApp', 'Email', 'SMS'],
    popularity: 'medium',
    usedBy: 98,
    icon: AlertTriangle,
  },
  {
    id: 6,
    name: 'Trial to Member Conversion',
    category: 'Growth',
    description: 'Follow up with trial users to encourage membership signup',
    trigger: 'Trial class completed',
    actions: ['WhatsApp', 'Email'],
    popularity: 'high',
    usedBy: 178,
    icon: Star,
  },
  {
    id: 7,
    name: 'Birthday Wish',
    category: 'Engagement',
    description: 'Send personalized birthday wishes to clients',
    trigger: 'Client birthday',
    actions: ['WhatsApp', 'Email'],
    popularity: 'low',
    usedBy: 67,
    icon: Heart,
  },
  {
    id: 8,
    name: 'Feedback Request',
    category: 'Engagement',
    description: 'Request feedback after a client attends their first class',
    trigger: 'First class attended',
    actions: ['WhatsApp'],
    popularity: 'medium',
    usedBy: 134,
    icon: MessageSquare,
  },
]

const categories = ['All', 'Retention', 'Engagement', 'Operations', 'Finance', 'Growth']

export default function AutomationTemplatesPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [installedTemplates, setInstalledTemplates] = useState<number[]>([1, 2, 4])

  const filteredTemplates = templates.filter(
    (t) => selectedCategory === 'All' || t.category === selectedCategory
  )

  const handleInstall = (templateId: number) => {
    setInstalledTemplates([...installedTemplates, templateId])
  }

  const getPopularityBadge = (popularity: string) => {
    switch (popularity) {
      case 'high':
        return <Badge variant="success" size="sm">Popular</Badge>
      case 'medium':
        return <Badge variant="info" size="sm">Trending</Badge>
      default:
        return null
    }
  }

  const getActionIcons = (actions: string[]) => {
    return actions.map((action) => {
      if (action === 'WhatsApp') return MessageSquare
      if (action === 'Email') return Mail
      if (action === 'SMS') return Bell
      return Bell
    })
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/automation" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Automation Templates</h1>
          <p className="text-body text-text-secondary mt-1">
            Pre-built workflows to get you started quickly
          </p>
        </div>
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

      {/* Templates Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredTemplates.map((template) => {
          const Icon = template.icon
          const isInstalled = installedTemplates.includes(template.id)
          const ActionIcons = getActionIcons(template.actions)

          return (
            <Card key={template.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sage-tint rounded-lg">
                    <Icon className="h-5 w-5 text-sage-deep" />
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">{template.name}</h3>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="neutral" size="sm">{template.category}</Badge>
                      {getPopularityBadge(template.popularity)}
                    </div>
                  </div>
                </div>
              </div>

              <p className="text-body-sm text-text-secondary mb-4">{template.description}</p>

              <div className="p-3 bg-sand rounded-lg mb-4">
                <p className="text-body-sm text-text-secondary">
                  <span className="font-medium">Trigger:</span> {template.trigger}
                </p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-body-sm text-text-secondary">Actions:</span>
                  <div className="flex items-center gap-1">
                    {ActionIcons.map((ActionIcon, index) => (
                      <div key={index} className="p-1 bg-white rounded">
                        <ActionIcon className="h-3.5 w-3.5 text-terracotta" />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-border">
                <p className="text-body-sm text-text-secondary">
                  Used by {template.usedBy} studios
                </p>
                {isInstalled ? (
                  <Button variant="secondary" size="sm" disabled>
                    <Check className="h-4 w-4 mr-1" />
                    Installed
                  </Button>
                ) : (
                  <Button variant="primary" size="sm" onClick={() => handleInstall(template.id)}>
                    <Plus className="h-4 w-4 mr-1" />
                    Use Template
                  </Button>
                )}
              </div>
            </Card>
          )
        })}
      </div>

      {/* Custom Template CTA */}
      <Card className="bg-gradient-to-r from-terracotta/10 to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Need something custom?</h3>
            <p className="text-body text-text-secondary mt-1">
              Build your own automation with our visual rule builder
            </p>
          </div>
          <Link href="/automation/new">
            <Button variant="primary" icon={Zap}>
              Create Custom Automation
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

