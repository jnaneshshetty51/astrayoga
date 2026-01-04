'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import {
  ArrowLeft,
  Zap,
  Save,
  Clock,
  Users,
  Calendar,
  RefreshCcw,
  Mail,
  MessageSquare,
  Bell,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'

const triggers = [
  { value: 'membership_expires_7d', label: 'Membership expires in 7 days', icon: RefreshCcw },
  { value: 'membership_expires_3d', label: 'Membership expires in 3 days', icon: RefreshCcw },
  { value: 'membership_expires_1d', label: 'Membership expires in 1 day', icon: RefreshCcw },
  { value: 'class_reminder_24h', label: 'Class starts in 24 hours', icon: Calendar },
  { value: 'class_reminder_2h', label: 'Class starts in 2 hours', icon: Calendar },
  { value: 'client_absent', label: 'Client marked absent', icon: Users },
  { value: 'no_attendance_14d', label: 'No attendance for 14 days', icon: Clock },
  { value: 'no_attendance_30d', label: 'No attendance for 30 days', icon: Clock },
  { value: 'payment_overdue_3d', label: 'Payment overdue 3 days', icon: AlertTriangle },
  { value: 'payment_overdue_7d', label: 'Payment overdue 7 days', icon: AlertTriangle },
  { value: 'trial_ends_soon', label: 'Trial period ends soon', icon: CheckCircle },
]

const actions = [
  { value: 'whatsapp', label: 'Send WhatsApp message', icon: MessageSquare },
  { value: 'email', label: 'Send Email', icon: Mail },
  { value: 'push', label: 'Send Push notification', icon: Bell },
  { value: 'sms', label: 'Send SMS', icon: MessageSquare },
]

const templates = [
  { id: 'renewal_reminder_7d', name: 'Renewal Reminder - 7 Days', trigger: 'membership_expires_7d', action: 'whatsapp' },
  { id: 'class_reminder_24h', name: 'Class Reminder - 24h', trigger: 'class_reminder_24h', action: 'whatsapp' },
  { id: 'missed_class_followup', name: 'Missed Class Follow-up', trigger: 'client_absent', action: 'whatsapp' },
  { id: 'inactive_nudge', name: 'Inactive Client Nudge', trigger: 'no_attendance_14d', action: 'whatsapp' },
]

export default function NewAutomationPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    trigger: '',
    action: '',
    template: '',
    status: 'active' as 'active' | 'paused',
  })

  const selectedTrigger = triggers.find(t => t.value === formData.trigger)
  const selectedAction = actions.find(a => a.value === formData.action)

  const handleTemplateSelect = (template: typeof templates[0]) => {
    setFormData({
      ...formData,
      name: template.name,
      trigger: template.trigger,
      action: template.action,
      template: template.id,
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    router.push('/automation')
  }

  const TriggerIcon = selectedTrigger?.icon || Clock
  const ActionIcon = selectedAction?.icon || Bell

  return (
    <div className="space-y-6 max-w-4xl">
      {/* Back Link */}
      <Link
        href="/automation"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Automation Center
      </Link>

      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="p-3 bg-gradient-to-br from-terracotta to-terracotta/80 rounded-xl">
          <Zap className="h-6 w-6 text-white" />
        </div>
        <div>
          <h1 className="text-h1 text-text-primary">Create Automation</h1>
          <p className="text-body text-text-secondary">
            Set up automated workflows to save time and improve engagement
          </p>
        </div>
      </div>

      {/* Templates */}
      {!formData.template && (
        <Card>
          <div className="p-6">
            <h2 className="text-h3 text-text-primary mb-2">Start from a Template</h2>
            <p className="text-body-sm text-text-secondary mb-4">
              Choose a pre-built automation template to get started quickly
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {templates.map((template) => (
                <button
                  key={template.id}
                  onClick={() => handleTemplateSelect(template)}
                  className="text-left p-4 border border-border rounded-lg hover:border-sage hover:bg-sage-tint transition-all"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-body font-medium text-text-primary">{template.name}</h3>
                    <Zap className="h-4 w-4 text-sage" />
                  </div>
                  <p className="text-body-sm text-text-secondary">
                    {triggers.find(t => t.value === template.trigger)?.label} → {' '}
                    {actions.find(a => a.value === template.action)?.label}
                  </p>
                </button>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border text-center">
              <button
                onClick={() => setFormData({ ...formData, template: 'custom' })}
                className="text-body-sm text-sage hover:text-sage-deep font-medium"
              >
                Or create a custom automation →
              </button>
            </div>
          </div>
        </Card>
      )}

      {/* Form */}
      {formData.template && (
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Basic Info */}
          <Card>
            <div className="p-6 space-y-4">
              <h2 className="text-h3 text-text-primary">Basic Information</h2>
              
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-2">
                  Automation Name *
                </label>
                <Input
                  type="text"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g., Renewal Reminder - 7 Days"
                  required
                />
              </div>

              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                  placeholder="Describe what this automation does..."
                  className="w-full px-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                  rows={3}
                />
              </div>
            </div>
          </Card>

          {/* Trigger */}
          <Card>
            <div className="p-6 space-y-4">
              <h2 className="text-h3 text-text-primary">When should this run? (Trigger)</h2>
              <p className="text-body-sm text-text-secondary">
                Select the event that will trigger this automation
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {triggers.map((trigger) => {
                  const Icon = trigger.icon
                  const isSelected = formData.trigger === trigger.value
                  return (
                    <button
                      key={trigger.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, trigger: trigger.value })}
                      className={`text-left p-4 border rounded-lg transition-all ${
                        isSelected
                          ? 'border-sage bg-sage-tint'
                          : 'border-border hover:border-sage hover:bg-sage-tint/50'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          isSelected ? 'bg-sage text-white' : 'bg-sand text-text-secondary'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-body-sm font-medium text-text-primary">
                          {trigger.label}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </Card>

          {/* Action */}
          <Card>
            <div className="p-6 space-y-4">
              <h2 className="text-h3 text-text-primary">What should happen? (Action)</h2>
              <p className="text-body-sm text-text-secondary">
                Choose how clients will be notified
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {actions.map((action) => {
                  const Icon = action.icon
                  const isSelected = formData.action === action.value
                  return (
                    <button
                      key={action.value}
                      type="button"
                      onClick={() => setFormData({ ...formData, action: action.value })}
                      className={`text-left p-4 border rounded-lg transition-all ${
                        isSelected
                          ? 'border-terracotta bg-terracotta/10'
                          : 'border-border hover:border-terracotta hover:bg-terracotta/5'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`p-2 rounded-lg ${
                          isSelected ? 'bg-terracotta text-white' : 'bg-sand text-text-secondary'
                        }`}>
                          <Icon className="h-4 w-4" />
                        </div>
                        <span className="text-body-sm font-medium text-text-primary">
                          {action.label}
                        </span>
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </Card>

          {/* Preview */}
          {formData.trigger && formData.action && (
            <Card className="bg-gradient-to-r from-sage-tint to-sand">
              <div className="p-6">
                <h2 className="text-h3 text-text-primary mb-4">Automation Preview</h2>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-lg shadow-sm">
                    <TriggerIcon className="h-5 w-5 text-sage-deep" />
                    <span className="text-body font-medium text-sage-deep">
                      {selectedTrigger?.label}
                    </span>
                  </div>
                  <div className="text-text-disabled">→</div>
                  <div className="flex items-center gap-2 px-4 py-3 bg-white rounded-lg shadow-sm">
                    <ActionIcon className="h-5 w-5 text-terracotta" />
                    <span className="text-body font-medium text-terracotta">
                      {selectedAction?.label}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          )}

          {/* Status */}
          <Card>
            <div className="p-6 space-y-4">
              <h2 className="text-h3 text-text-primary">Automation Status</h2>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'active' })}
                  className={`flex-1 px-4 py-3 rounded-lg border transition-all ${
                    formData.status === 'active'
                      ? 'border-status-success bg-status-success/10 text-status-success'
                      : 'border-border text-text-secondary hover:bg-sage-tint'
                  }`}
                >
                  <CheckCircle className="h-5 w-5 mx-auto mb-1" />
                  <span className="text-body-sm font-medium">Activate Immediately</span>
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, status: 'paused' })}
                  className={`flex-1 px-4 py-3 rounded-lg border transition-all ${
                    formData.status === 'paused'
                      ? 'border-text-secondary bg-sand text-text-secondary'
                      : 'border-border text-text-secondary hover:bg-sage-tint'
                  }`}
                >
                  <Clock className="h-5 w-5 mx-auto mb-1" />
                  <span className="text-body-sm font-medium">Save as Draft</span>
                </button>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3">
            <Link href="/automation">
              <Button type="button" variant="secondary">
                Cancel
              </Button>
            </Link>
            <Button
              type="submit"
              variant="primary"
              icon={Save}
              disabled={loading || !formData.name || !formData.trigger || !formData.action}
            >
              {loading ? 'Creating...' : 'Create Automation'}
            </Button>
          </div>
        </form>
      )}
    </div>
  )
}

