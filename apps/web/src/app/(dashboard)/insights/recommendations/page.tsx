'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Lightbulb,
  Clock,
  Calendar,
  Users,
  IndianRupee,
  CheckCircle,
  XCircle,
  ChevronRight,
  MessageSquare,
  Gift,
  Target,
  TrendingUp,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Recommendations by category
const recommendations = [
  {
    id: 1,
    category: 'Retention',
    title: 'Schedule a call with Riya Sharma',
    description: 'High churn risk (85%) - no attendance in 21 days. Personal outreach has 60% success rate for similar cases.',
    impact: 'Potential save: ₹45,000 LTV',
    priority: 'high',
    suggestedAction: 'Call',
    dueDate: 'Today',
    client: 'Riya Sharma',
  },
  {
    id: 2,
    category: 'Retention',
    title: 'Offer Vikram Joshi a payment plan',
    description: 'Payment overdue + reduced attendance. Offering flexible payments has 70% retention rate.',
    impact: 'Potential save: ₹32,000 LTV',
    priority: 'high',
    suggestedAction: 'Message',
    dueDate: 'This week',
    client: 'Vikram Joshi',
  },
  {
    id: 3,
    category: 'Growth',
    title: 'Add evening Morning Flow variant',
    description: '8-person waitlist on morning classes. Evening equivalent could capture unmet demand.',
    impact: 'Estimated ₹24,000/month revenue',
    priority: 'medium',
    suggestedAction: 'Review',
    dueDate: 'This month',
  },
  {
    id: 4,
    category: 'Pricing',
    title: 'Consider premium tier for personal sessions',
    description: '3 clients requested 1:1 sessions this month. Market rate: ₹2,500/session.',
    impact: 'Potential ₹15,000/month new revenue',
    priority: 'medium',
    suggestedAction: 'Review',
    dueDate: 'Next month',
  },
  {
    id: 5,
    category: 'Scheduling',
    title: 'Reallocate Priya to peak hours',
    description: 'Priya has highest ratings (4.9) but teaches 40% off-peak classes. Optimize for impact.',
    impact: 'Expected 15% occupancy increase',
    priority: 'low',
    suggestedAction: 'Review',
    dueDate: 'Next month',
  },
]

const categories = ['All', 'Retention', 'Growth', 'Pricing', 'Scheduling']

export default function RecommendationsPage() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [actionedItems, setActionedItems] = useState<number[]>([])

  const filteredRecommendations = recommendations.filter(
    (r) => selectedCategory === 'All' || r.category === selectedCategory
  )

  const handleAction = (id: number) => {
    setActionedItems([...actionedItems, id])
  }

  const handleDismiss = (id: number) => {
    setActionedItems([...actionedItems, id])
  }

  const getPriorityBadge = (priority: string) => {
    switch (priority) {
      case 'high':
        return <Badge variant="error" size="sm">High Priority</Badge>
      case 'medium':
        return <Badge variant="warning" size="sm">Medium</Badge>
      default:
        return <Badge variant="neutral" size="sm">Low</Badge>
    }
  }

  const getActionIcon = (action: string) => {
    switch (action) {
      case 'Call':
        return MessageSquare
      case 'Message':
        return MessageSquare
      case 'Offer':
        return Gift
      default:
        return Target
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/insights" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">AI Recommendations</h1>
          <p className="text-body text-text-secondary mt-1">
            Actionable suggestions to improve your studio
          </p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">High Priority</p>
              <p className="text-2xl font-semibold text-status-error">
                {recommendations.filter((r) => r.priority === 'high').length}
              </p>
            </div>
            <Target className="h-8 w-8 text-status-error/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Recommendations</p>
              <p className="text-2xl font-semibold text-text-primary">{recommendations.length}</p>
            </div>
            <Lightbulb className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Potential Impact</p>
              <p className="text-2xl font-semibold text-status-success">₹116k</p>
            </div>
            <TrendingUp className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
              selectedCategory === category
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Recommendations List */}
      <div className="space-y-4">
        {filteredRecommendations
          .filter((r) => !actionedItems.includes(r.id))
          .map((recommendation) => {
            const ActionIcon = getActionIcon(recommendation.suggestedAction)

            return (
              <Card key={recommendation.id} className="hover:shadow-card-hover transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl ${
                      recommendation.priority === 'high' ? 'bg-status-error/10' :
                      recommendation.priority === 'medium' ? 'bg-status-warning/10' : 'bg-sage-tint'
                    }`}>
                      <Lightbulb className={`h-6 w-6 ${
                        recommendation.priority === 'high' ? 'text-status-error' :
                        recommendation.priority === 'medium' ? 'text-status-warning' : 'text-sage-deep'
                      }`} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <h3 className="text-body font-medium text-text-primary">{recommendation.title}</h3>
                        {getPriorityBadge(recommendation.priority)}
                        <Badge variant="neutral" size="sm">{recommendation.category}</Badge>
                      </div>
                      <p className="text-body-sm text-text-secondary mt-1">{recommendation.description}</p>
                      <div className="flex items-center gap-4 mt-3">
                        <span className="text-body-sm text-sage-deep font-medium">
                          💡 {recommendation.impact}
                        </span>
                        <span className="text-body-sm text-text-disabled flex items-center gap-1">
                          <Clock className="h-3.5 w-3.5" />
                          Due: {recommendation.dueDate}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleDismiss(recommendation.id)}
                    >
                      <XCircle className="h-4 w-4 mr-1" />
                      Dismiss
                    </Button>
                    {recommendation.client ? (
                      <Link href={`/clients/${recommendation.id}`}>
                        <Button variant="primary" size="sm">
                          <ActionIcon className="h-4 w-4 mr-1" />
                          {recommendation.suggestedAction}
                        </Button>
                      </Link>
                    ) : (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleAction(recommendation.id)}
                      >
                        <ActionIcon className="h-4 w-4 mr-1" />
                        {recommendation.suggestedAction}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            )
          })}
      </div>

      {actionedItems.length > 0 && (
        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center gap-3">
            <CheckCircle className="h-5 w-5 text-status-success" />
            <p className="text-body text-text-primary">
              {actionedItems.length} recommendation(s) actioned
            </p>
          </div>
        </Card>
      )}

      {/* AI Disclaimer */}
      <Card className="bg-sand">
        <div className="flex items-start gap-3">
          <Lightbulb className="h-5 w-5 text-text-secondary flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-body font-medium text-text-primary">About AI Recommendations</p>
            <p className="text-body-sm text-text-secondary mt-1">
              All recommendations are advisory only and based on historical patterns in your data.
              AI does not take autonomous actions. You remain in full control of all decisions.
              Recommendations improve over time as more data is collected.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

