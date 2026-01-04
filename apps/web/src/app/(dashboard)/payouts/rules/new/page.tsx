'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  IndianRupee,
  User,
  Calendar,
  Info,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Avatar, Badge } from '@/components/ui'

// Mock instructors
const instructors = [
  { id: '1', name: 'Ananya Sharma', hasRule: true },
  { id: '2', name: 'Rahul Verma', hasRule: true },
  { id: '3', name: 'Priya Patel', hasRule: true },
  { id: '4', name: 'Deepak Kumar', hasRule: false },
  { id: '5', name: 'Sneha Reddy', hasRule: false },
]

export default function NewPayoutRulePage() {
  const router = useRouter()
  const [isSaving, setIsSaving] = useState(false)
  const [formData, setFormData] = useState({
    instructorId: '',
    payoutType: 'per_class' as 'per_class' | 'monthly',
    amount: '',
    effectiveDate: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const selectedInstructor = instructors.find((i) => i.id === formData.instructorId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    console.log('Creating payout rule:', formData)

    setIsSaving(false)
    router.push('/payouts')
  }

  const isValid = formData.instructorId && formData.amount && parseFloat(formData.amount) > 0

  // Calculate estimated monthly for per-class
  const estimatedMonthly = formData.payoutType === 'per_class' && formData.amount
    ? parseFloat(formData.amount) * 48
    : 0

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/payouts"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Payouts
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">New Payout Rule</h1>
        <p className="text-body text-text-secondary mt-1">
          Configure compensation structure for an instructor
        </p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Select Instructor */}
            <Card>
              <CardHeader
                title="Select Instructor"
                subtitle="Choose who this rule applies to"
              />
              <div className="mt-6 space-y-2">
                {instructors.map((instructor) => (
                  <button
                    key={instructor.id}
                    type="button"
                    onClick={() => handleInputChange('instructorId', instructor.id)}
                    disabled={instructor.hasRule}
                    className={`w-full flex items-center justify-between p-4 rounded-lg border transition-all ${
                      formData.instructorId === instructor.id
                        ? 'border-sage bg-sage-tint'
                        : instructor.hasRule
                        ? 'border-border bg-sand/50 cursor-not-allowed opacity-60'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={instructor.name} size="md" />
                      <div className="text-left">
                        <p className={`text-body font-medium ${
                          formData.instructorId === instructor.id ? 'text-sage-deep' : 'text-text-primary'
                        }`}>
                          {instructor.name}
                        </p>
                        {instructor.hasRule && (
                          <p className="text-body-sm text-text-secondary">
                            Already has a payout rule
                          </p>
                        )}
                      </div>
                    </div>
                    {instructor.hasRule ? (
                      <Badge variant="neutral" size="sm">Configured</Badge>
                    ) : formData.instructorId === instructor.id ? (
                      <Badge variant="success" size="sm">Selected</Badge>
                    ) : null}
                  </button>
                ))}
              </div>
            </Card>

            {/* Payout Type */}
            <Card>
              <CardHeader
                title="Payout Type"
                subtitle="How should this instructor be compensated?"
              />
              <div className="mt-6 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => handleInputChange('payoutType', 'per_class')}
                  className={`p-5 rounded-lg border text-left transition-all ${
                    formData.payoutType === 'per_class'
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg mb-3 flex items-center justify-center ${
                    formData.payoutType === 'per_class' ? 'bg-sage' : 'bg-sage-tint'
                  }`}>
                    <Calendar className={`h-5 w-5 ${
                      formData.payoutType === 'per_class' ? 'text-white' : 'text-sage-deep'
                    }`} />
                  </div>
                  <h3 className={`text-body font-medium ${
                    formData.payoutType === 'per_class' ? 'text-sage-deep' : 'text-text-primary'
                  }`}>
                    Per Class
                  </h3>
                  <p className="text-body-sm text-text-secondary mt-1">
                    Paid based on number of classes taught
                  </p>
                </button>

                <button
                  type="button"
                  onClick={() => handleInputChange('payoutType', 'monthly')}
                  className={`p-5 rounded-lg border text-left transition-all ${
                    formData.payoutType === 'monthly'
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg mb-3 flex items-center justify-center ${
                    formData.payoutType === 'monthly' ? 'bg-sage' : 'bg-sage-tint'
                  }`}>
                    <IndianRupee className={`h-5 w-5 ${
                      formData.payoutType === 'monthly' ? 'text-white' : 'text-sage-deep'
                    }`} />
                  </div>
                  <h3 className={`text-body font-medium ${
                    formData.payoutType === 'monthly' ? 'text-sage-deep' : 'text-text-primary'
                  }`}>
                    Monthly Fixed
                  </h3>
                  <p className="text-body-sm text-text-secondary mt-1">
                    Fixed monthly salary regardless of classes
                  </p>
                </button>
              </div>
            </Card>

            {/* Amount */}
            <Card>
              <CardHeader
                title="Compensation Amount"
                subtitle={formData.payoutType === 'per_class' 
                  ? 'Amount paid per class conducted' 
                  : 'Fixed monthly salary amount'
                }
              />
              <div className="mt-6 space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    placeholder={formData.payoutType === 'per_class' ? '500' : '25000'}
                    className="w-full pl-8 pr-4 py-3 text-xl font-semibold bg-white border border-border rounded-button text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  />
                </div>

                {formData.payoutType === 'per_class' && formData.amount && (
                  <div className="p-4 bg-sage-tint rounded-lg flex items-start gap-3">
                    <Info className="h-5 w-5 text-sage-deep flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-body font-medium text-sage-deep">
                        Estimated Monthly: ₹{estimatedMonthly.toLocaleString()}
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        Based on an average of 48 classes per month
                      </p>
                    </div>
                  </div>
                )}
              </div>
            </Card>

            {/* Effective Date */}
            <Card>
              <CardHeader
                title="Effective Date"
                subtitle="When should this rule take effect?"
              />
              <div className="mt-6">
                <Input
                  type="date"
                  value={formData.effectiveDate}
                  onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                />
                <p className="text-body-sm text-text-secondary mt-2">
                  Payouts before this date will use the previous rule (if any)
                </p>
              </div>
            </Card>

            {/* Notes */}
            <Card>
              <CardHeader
                title="Notes"
                subtitle="Optional notes for this rule"
              />
              <div className="mt-6">
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Any special conditions or notes..."
                  rows={3}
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
                  {isSaving ? 'Saving...' : 'Save Rule'}
                </Button>
                <Button
                  type="button"
                  variant="secondary"
                  className="w-full"
                  onClick={() => router.push('/payouts')}
                >
                  Cancel
                </Button>
              </div>
            </Card>

            {/* Summary */}
            {selectedInstructor && formData.amount && (
              <Card className="bg-sage-tint/30 border-0">
                <h3 className="text-body font-medium text-text-primary mb-4">Rule Summary</h3>
                <div className="space-y-3">
                  <div className="flex items-center gap-3">
                    <Avatar name={selectedInstructor.name} size="sm" />
                    <span className="text-body text-text-primary">{selectedInstructor.name}</span>
                  </div>
                  <div className="pt-3 border-t border-sage-soft space-y-2">
                    <div className="flex justify-between text-body-sm">
                      <span className="text-text-secondary">Type</span>
                      <span className="text-text-primary font-medium">
                        {formData.payoutType === 'per_class' ? 'Per Class' : 'Monthly Fixed'}
                      </span>
                    </div>
                    <div className="flex justify-between text-body-sm">
                      <span className="text-text-secondary">Amount</span>
                      <span className="text-sage-deep font-medium">
                        ₹{parseFloat(formData.amount).toLocaleString()}
                        {formData.payoutType === 'per_class' && '/class'}
                      </span>
                    </div>
                    <div className="flex justify-between text-body-sm">
                      <span className="text-text-secondary">Effective From</span>
                      <span className="text-text-primary">
                        {new Date(formData.effectiveDate).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </span>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {/* Help */}
            <Card className="bg-status-info/5 border-status-info/20">
              <h3 className="text-body font-medium text-status-info mb-2">How it works</h3>
              <ul className="text-body-sm text-text-secondary space-y-2">
                <li>• <strong>Per Class:</strong> Instructor earns the set amount for each class they teach</li>
                <li>• <strong>Monthly Fixed:</strong> Instructor receives a fixed salary regardless of classes</li>
                <li>• Payouts are automatically calculated based on attendance records</li>
                <li>• Changes take effect from the specified date</li>
              </ul>
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

