'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Zap,
  Plus,
  Play,
  Pause,
  Settings,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  ChevronRight,
  Mail,
  MessageSquare,
  Bell,
  RefreshCcw,
  Users,
  Calendar,
  MoreVertical,
  Edit2,
  Trash2,
  Copy,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock automation rules
const automationRules = [
  {
    id: 1,
    name: 'Renewal Reminder - 7 Days',
    description: 'Send WhatsApp reminder when membership expires in 7 days',
    trigger: 'Membership expires in 7 days',
    action: 'Send WhatsApp message',
    template: 'renewal_reminder_7d',
    status: 'active',
    lastRun: '2 hours ago',
    runsToday: 12,
    successRate: 98,
  },
  {
    id: 2,
    name: 'Missed Class Follow-up',
    description: 'Send message after client misses a class without cancellation',
    trigger: 'Client marked absent',
    action: 'Send WhatsApp message',
    template: 'missed_class_followup',
    status: 'active',
    lastRun: '1 hour ago',
    runsToday: 5,
    successRate: 100,
  },
  {
    id: 3,
    name: 'Inactive Client Nudge',
    description: 'Reach out to clients who haven\'t attended in 14 days',
    trigger: 'No attendance for 14 days',
    action: 'Send WhatsApp message',
    template: 'inactive_nudge',
    status: 'active',
    lastRun: '6 hours ago',
    runsToday: 8,
    successRate: 95,
  },
  {
    id: 4,
    name: 'Class Reminder - 24h',
    description: 'Remind clients about their class 24 hours before',
    trigger: 'Class starts in 24 hours',
    action: 'Send WhatsApp message',
    template: 'class_reminder_24h',
    status: 'paused',
    lastRun: '2 days ago',
    runsToday: 0,
    successRate: 99,
  },
  {
    id: 5,
    name: 'Payment Overdue Alert',
    description: 'Notify when payment is overdue by 3 days',
    trigger: 'Payment overdue 3 days',
    action: 'Send WhatsApp + Email',
    template: 'payment_overdue',
    status: 'active',
    lastRun: '4 hours ago',
    runsToday: 3,
    successRate: 100,
  },
]

// Summary stats
const automationStats = {
  totalRules: 5,
  activeRules: 4,
  todayExecutions: 28,
  successRate: 98,
}

export default function AutomationCenterPage() {
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'paused'>('all')

  const filteredRules = automationRules.filter(
    (rule) => statusFilter === 'all' || rule.status === statusFilter
  )

  const getTriggerIcon = (trigger: string) => {
    if (trigger.includes('expires') || trigger.includes('Membership')) return RefreshCcw
    if (trigger.includes('absent') || trigger.includes('attendance')) return Users
    if (trigger.includes('Class')) return Calendar
    if (trigger.includes('Payment')) return AlertTriangle
    return Clock
  }

  const getActionIcon = (action: string) => {
    if (action.includes('WhatsApp')) return MessageSquare
    if (action.includes('Email')) return Mail
    return Bell
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <div className="p-3 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-xl">
              <Zap className="h-6 w-6 text-white" />
            </div>
            <div>
              <h1 className="text-h1 text-text-primary">Automation Center</h1>
              <p className="text-body text-text-secondary">
                Automate repetitive tasks with trigger-based workflows
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/automation/templates">
            <Button variant="secondary">Templates</Button>
          </Link>
          <Link href="/automation/logs">
            <Button variant="secondary">View Logs</Button>
          </Link>
          <Link href="/automation/new">
            <Button variant="primary" icon={Plus}>
              Create Automation
            </Button>
          </Link>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white/80 text-body-sm">Today's Executions</p>
              <p className="text-3xl font-semibold mt-1">{automationStats.todayExecutions}</p>
            </div>
            <Zap className="h-8 w-8 text-white/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active Rules</p>
              <p className="text-3xl font-semibold text-text-primary">{automationStats.activeRules}</p>
            </div>
            <Play className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Success Rate</p>
              <p className="text-3xl font-semibold text-status-success">{automationStats.successRate}%</p>
            </div>
            <CheckCircle className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Rules</p>
              <p className="text-3xl font-semibold text-text-primary">{automationStats.totalRules}</p>
            </div>
            <Settings className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex gap-2">
        {(['all', 'active', 'paused'] as const).map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all capitalize ${
              statusFilter === status
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Automation Rules */}
      <div className="space-y-4">
        {filteredRules.map((rule) => {
          const TriggerIcon = getTriggerIcon(rule.trigger)
          const ActionIcon = getActionIcon(rule.action)

          return (
            <Card key={rule.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-xl ${
                    rule.status === 'active' ? 'bg-status-success/10' : 'bg-sand'
                  }`}>
                    <Zap className={`h-6 w-6 ${
                      rule.status === 'active' ? 'text-status-success' : 'text-text-secondary'
                    }`} />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{rule.name}</h3>
                      <Badge variant={rule.status === 'active' ? 'success' : 'neutral'} size="sm">
                        {rule.status}
                      </Badge>
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">{rule.description}</p>

                    {/* Trigger → Action Flow */}
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-sage-tint rounded-lg">
                        <TriggerIcon className="h-4 w-4 text-sage-deep" />
                        <span className="text-body-sm text-sage-deep">{rule.trigger}</span>
                      </div>
                      <ChevronRight className="h-4 w-4 text-text-disabled" />
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-terracotta/10 rounded-lg">
                        <ActionIcon className="h-4 w-4 text-terracotta" />
                        <span className="text-body-sm text-terracotta">{rule.action}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-6">
                  {/* Stats */}
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">Today: {rule.runsToday} runs</p>
                    <p className="text-body-sm text-text-disabled">Last: {rule.lastRun}</p>
                  </div>

                  {/* Success Rate */}
                  <div className="text-center w-16">
                    <p className={`text-h3 ${
                      rule.successRate >= 95 ? 'text-status-success' : 'text-status-warning'
                    }`}>
                      {rule.successRate}%
                    </p>
                    <p className="text-body-sm text-text-secondary">Success</p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2">
                    {rule.status === 'active' ? (
                      <Button variant="secondary" size="sm" icon={Pause}>
                        Pause
                      </Button>
                    ) : (
                      <Button variant="primary" size="sm" icon={Play}>
                        Activate
                      </Button>
                    )}
                    <div className="relative group">
                      <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                        <MoreVertical className="h-5 w-5 text-text-secondary" />
                      </button>
                      <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-border z-10 w-40">
                        <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                          <Edit2 className="h-4 w-4" /> Edit
                        </button>
                        <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                          <Copy className="h-4 w-4" /> Duplicate
                        </button>
                        <Link href="/automation/logs">
                          <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                            <Clock className="h-4 w-4" /> View Logs
                          </button>
                        </Link>
                        <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-status-error hover:bg-status-error/5">
                          <Trash2 className="h-4 w-4" /> Delete
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          )
        })}
      </div>

      {/* Quick Start */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-h3 text-text-primary">Need inspiration?</h3>
            <p className="text-body text-text-secondary mt-1">
              Browse pre-built automation templates to get started quickly
            </p>
          </div>
          <Link href="/automation/templates">
            <Button variant="primary">Browse Templates</Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

