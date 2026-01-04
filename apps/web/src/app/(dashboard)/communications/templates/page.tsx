'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Plus,
  Edit2,
  Copy,
  Trash2,
  MessageSquare,
  RefreshCcw,
  Bell,
  UserPlus,
  CreditCard,
  Heart,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input } from '@/components/ui'

// Mock templates
const templates = [
  {
    id: 1,
    name: 'Renewal Reminder - 7 Days',
    category: 'renewal',
    message: 'Hi {name}! Your {plan} membership expires in 7 days. Renew now to continue your yoga journey without interruption. Reply YES to renew or visit our studio.',
    variables: ['name', 'plan'],
    usageCount: 45,
    lastUsed: '2026-01-02',
  },
  {
    id: 2,
    name: 'Renewal Reminder - 3 Days',
    category: 'renewal',
    message: 'Dear {name}, your membership expires in 3 days! Don\'t miss out on your practice. Renew today and get a free class. Visit us or call to renew.',
    variables: ['name'],
    usageCount: 32,
    lastUsed: '2026-01-01',
  },
  {
    id: 3,
    name: 'Class Reminder',
    category: 'reminder',
    message: 'Namaste {name}! Reminder: Your {class} class is tomorrow at {time}. See you on the mat! 🧘',
    variables: ['name', 'class', 'time'],
    usageCount: 128,
    lastUsed: '2026-01-02',
  },
  {
    id: 4,
    name: 'Trial Follow-up',
    category: 'follow-up',
    message: 'Hi {name}! We hope you enjoyed your trial class at AstraYoga. Ready to continue your journey? Join us with a special 20% off on your first membership!',
    variables: ['name'],
    usageCount: 18,
    lastUsed: '2025-12-28',
  },
  {
    id: 5,
    name: 'Payment Reminder',
    category: 'payment',
    message: 'Hi {name}, this is a friendly reminder that your payment of ₹{amount} is due. Please complete payment to continue enjoying our classes. Contact us if you have questions.',
    variables: ['name', 'amount'],
    usageCount: 24,
    lastUsed: '2025-12-30',
  },
  {
    id: 6,
    name: 'Win-back Message',
    category: 'win-back',
    message: 'We miss you, {name}! It\'s been a while since we saw you. Come back and enjoy 25% off your membership. Your mat is waiting! 💚',
    variables: ['name'],
    usageCount: 12,
    lastUsed: '2025-12-25',
  },
]

const categories = [
  { id: 'all', name: 'All Templates', icon: MessageSquare },
  { id: 'renewal', name: 'Renewal', icon: RefreshCcw },
  { id: 'reminder', name: 'Reminder', icon: Bell },
  { id: 'follow-up', name: 'Follow-up', icon: UserPlus },
  { id: 'payment', name: 'Payment', icon: CreditCard },
  { id: 'win-back', name: 'Win-back', icon: Heart },
]

export default function MessageTemplatesPage() {
  const [activeCategory, setActiveCategory] = useState('all')
  const [editingTemplate, setEditingTemplate] = useState<number | null>(null)
  const [showNewTemplate, setShowNewTemplate] = useState(false)

  const filteredTemplates = templates.filter(
    (t) => activeCategory === 'all' || t.category === activeCategory
  )

  const getCategoryIcon = (category: string) => {
    const cat = categories.find((c) => c.id === category)
    return cat ? cat.icon : MessageSquare
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link
          href="/communications"
          className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
        >
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Message Templates</h1>
          <p className="text-body text-text-secondary mt-1">
            Create and manage reusable message templates
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setShowNewTemplate(true)}>
          New Template
        </Button>
      </div>

      {/* New Template Form */}
      {showNewTemplate && (
        <Card className="border-2 border-sage">
          <CardHeader
            title="Create New Template"
            action={
              <button
                onClick={() => setShowNewTemplate(false)}
                className="text-text-secondary hover:text-text-primary"
              >
                ✕
              </button>
            }
          />
          <div className="mt-4 space-y-4">
            <Input label="Template Name" placeholder="e.g., Birthday Wish" />
            <div>
              <label className="block text-label text-text-secondary mb-2">Category</label>
              <select className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage">
                {categories.slice(1).map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {cat.name}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">
                Message
              </label>
              <textarea
                placeholder="Type your message... Use {name}, {plan}, etc. for variables"
                rows={4}
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
              />
              <p className="text-body-sm text-text-secondary mt-2">
                Available variables: {'{name}'}, {'{plan}'}, {'{class}'}, {'{time}'}, {'{amount}'}, {'{date}'}
              </p>
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="secondary" onClick={() => setShowNewTemplate(false)}>
                Cancel
              </Button>
              <Button variant="primary">Save Template</Button>
            </div>
          </div>
        </Card>
      )}

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body-sm font-medium whitespace-nowrap transition-all ${
                activeCategory === cat.id
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              <Icon className="h-4 w-4" />
              {cat.name}
            </button>
          )
        })}
      </div>

      {/* Templates List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {filteredTemplates.map((template) => {
          const CategoryIcon = getCategoryIcon(template.category)
          return (
            <Card key={template.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sage-tint rounded-lg">
                    <CategoryIcon className="h-5 w-5 text-sage-deep" />
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">
                      {template.name}
                    </h3>
                    <Badge variant="neutral" size="sm">
                      {template.category}
                    </Badge>
                  </div>
                </div>
                <div className="flex items-center gap-1">
                  <button
                    className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="h-4 w-4 text-text-secondary" />
                  </button>
                  <button
                    className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
                    title="Duplicate"
                  >
                    <Copy className="h-4 w-4 text-text-secondary" />
                  </button>
                  <button
                    className="p-2 hover:bg-status-error/10 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4 text-status-error" />
                  </button>
                </div>
              </div>

              <div className="p-3 bg-sand rounded-lg mb-3">
                <p className="text-body-sm text-text-secondary">{template.message}</p>
              </div>

              <div className="flex items-center justify-between text-body-sm">
                <div className="flex items-center gap-4">
                  <span className="text-text-secondary">
                    Variables:{' '}
                    {template.variables.map((v) => (
                      <code key={v} className="text-sage-deep bg-sage-tint px-1 rounded mx-0.5">
                        {'{' + v + '}'}
                      </code>
                    ))}
                  </span>
                </div>
                <span className="text-text-disabled">
                  Used {template.usageCount} times
                </span>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Usage Tips */}
      <Card className="bg-status-info/5 border-status-info/20">
        <h3 className="text-body font-medium text-status-info mb-3">Template Tips</h3>
        <ul className="text-body-sm text-text-secondary space-y-2">
          <li>• Use <code className="text-sage-deep bg-sage-tint px-1 rounded">{'{name}'}</code> to personalize messages with client names</li>
          <li>• Keep messages under 160 characters for SMS compatibility</li>
          <li>• Include a clear call-to-action in every message</li>
          <li>• Test templates before sending to multiple clients</li>
        </ul>
      </Card>
    </div>
  )
}

