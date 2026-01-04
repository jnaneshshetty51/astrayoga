'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  User,
  Phone,
  Mail,
  MessageSquare,
  Tag,
  Calendar,
  Sparkles,
} from 'lucide-react'
import { Button, Card, CardHeader, Input } from '@/components/ui'

const leadSources = [
  'Website',
  'Walk-in',
  'Referral',
  'Social Media',
  'Google',
  'Event',
  'Other',
]

const interestOptions = [
  'Morning yoga classes',
  'Evening yoga classes',
  'Power yoga',
  'Meditation',
  'Prenatal yoga',
  'Weight loss program',
  'Stress relief',
  'Flexibility improvement',
  'General fitness',
  'Other',
]

export default function NewLeadPage() {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    source: '',
    interest: '',
    customInterest: '',
    notes: '',
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log('Creating lead:', {
      ...formData,
      interest: formData.interest === 'Other' ? formData.customInterest : formData.interest,
    })

    setIsSaving(false)
    router.push('/leads')
  }

  const isValid = formData.name && formData.phone && formData.source

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/leads"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Leads
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Add New Lead</h1>
          <p className="text-body text-text-secondary mt-1">
            Capture a potential client's information
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <Card>
              <CardHeader
                title="Contact Information"
                subtitle="Basic details about the lead"
              />
              <div className="mt-6 space-y-4">
                <Input
                  label="Full Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="Enter full name"
                  required
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Phone Number"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => handleInputChange('phone', e.target.value)}
                    placeholder="9876543210"
                    required
                  />
                  <Input
                    label="Email Address"
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange('email', e.target.value)}
                    placeholder="lead@email.com (optional)"
                  />
                </div>
              </div>
            </Card>

            {/* Lead Source */}
            <Card>
              <CardHeader
                title="Lead Source"
                subtitle="How did they find us?"
              />
              <div className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                  {leadSources.map((source) => (
                    <button
                      key={source}
                      type="button"
                      onClick={() => handleInputChange('source', source)}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        formData.source === source
                          ? 'border-sage bg-sage-tint text-sage-deep font-medium'
                          : 'border-border hover:border-sage-soft text-text-secondary'
                      }`}
                    >
                      {source}
                    </button>
                  ))}
                </div>
              </div>
            </Card>

            {/* Interest */}
            <Card>
              <CardHeader
                title="Interest"
                subtitle="What are they looking for?"
              />
              <div className="mt-6">
                <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
                  {interestOptions.map((interest) => (
                    <button
                      key={interest}
                      type="button"
                      onClick={() => handleInputChange('interest', interest)}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        formData.interest === interest
                          ? 'border-sage bg-sage-tint text-sage-deep font-medium'
                          : 'border-border hover:border-sage-soft text-text-secondary'
                      }`}
                    >
                      {interest}
                    </button>
                  ))}
                </div>
                {formData.interest === 'Other' && (
                  <div className="mt-4">
                    <Input
                      label="Specify Interest"
                      value={formData.customInterest}
                      onChange={(e) => handleInputChange('customInterest', e.target.value)}
                      placeholder="Describe their interest..."
                    />
                  </div>
                )}
              </div>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader
                title="Initial Notes"
                subtitle="Any additional information (optional)"
              />
              <div className="mt-6">
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Add any relevant notes from your conversation..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                />
              </div>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Actions */}
            <Card>
              <CardHeader title="Actions" />
              <div className="mt-4 space-y-3">
                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  icon={Save}
                  disabled={!isValid || isSaving}
                >
                  {isSaving ? 'Saving...' : 'Save Lead'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() => router.push('/leads')}
                >
                  Cancel
                </Button>
              </div>
            </Card>

            {/* Preview */}
            <Card className="bg-sage-tint/30 border-0">
              <h3 className="text-body font-medium text-text-primary mb-4">Preview</h3>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-sage flex items-center justify-center">
                    <span className="text-white font-medium">
                      {formData.name ? formData.name.charAt(0).toUpperCase() : '?'}
                    </span>
                  </div>
                  <div>
                    <p className="text-body font-medium text-text-primary">
                      {formData.name || 'Lead Name'}
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      {formData.phone || 'Phone number'}
                    </p>
                  </div>
                </div>
                {formData.source && (
                  <div className="flex items-center gap-2 text-body-sm">
                    <Tag className="h-4 w-4 text-text-secondary" />
                    <span className="text-text-secondary">Source:</span>
                    <span className="text-text-primary">{formData.source}</span>
                  </div>
                )}
                {formData.interest && (
                  <div className="flex items-center gap-2 text-body-sm">
                    <Sparkles className="h-4 w-4 text-text-secondary" />
                    <span className="text-text-secondary">Interest:</span>
                    <span className="text-text-primary">
                      {formData.interest === 'Other' ? formData.customInterest : formData.interest}
                    </span>
                  </div>
                )}
              </div>
            </Card>

            {/* Tips */}
            <Card className="bg-status-info/5 border-status-info/20">
              <h3 className="text-body font-medium text-status-info mb-2">Tips</h3>
              <ul className="text-body-sm text-text-secondary space-y-2">
                <li>• Capture leads immediately after inquiry</li>
                <li>• Note their specific interests for follow-up</li>
                <li>• Schedule a trial class within 48 hours</li>
                <li>• Track the source to optimize marketing</li>
              </ul>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

