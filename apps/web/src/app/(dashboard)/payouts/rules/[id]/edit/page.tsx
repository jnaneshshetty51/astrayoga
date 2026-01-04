'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  IndianRupee,
  Calendar,
  Trash2,
  AlertCircle,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Avatar, Badge } from '@/components/ui'

// Mock payout rules data
const payoutRulesData: Record<string, {
  id: string
  instructorId: string
  instructorName: string
  payoutType: 'per_class' | 'monthly'
  amount: number
  effectiveDate: string
  notes?: string
}> = {
  '1': {
    id: '1',
    instructorId: '1',
    instructorName: 'Ananya Sharma',
    payoutType: 'per_class',
    amount: 500,
    effectiveDate: '2026-01-01',
    notes: 'Standard per-class rate',
  },
  '2': {
    id: '2',
    instructorId: '2',
    instructorName: 'Rahul Verma',
    payoutType: 'per_class',
    amount: 450,
    effectiveDate: '2026-01-01',
  },
  '3': {
    id: '3',
    instructorId: '3',
    instructorName: 'Priya Patel',
    payoutType: 'monthly',
    amount: 15000,
    effectiveDate: '2025-12-01',
    notes: 'Fixed monthly salary',
  },
}

export default function EditPayoutRulePage() {
  const params = useParams()
  const router = useRouter()
  const ruleId = params.id as string
  const rule = payoutRulesData[ruleId]

  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    payoutType: rule?.payoutType || 'per_class',
    amount: rule?.amount?.toString() || '',
    effectiveDate: rule?.effectiveDate || '',
    notes: rule?.notes || '',
  })

  if (!rule) {
    return (
      <div className="space-y-6">
        <Link
          href="/payouts"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Payouts
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Rule Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The payout rule you're trying to edit doesn't exist.
          </p>
          <Link href="/payouts">
            <Button variant="primary">View All Payouts</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Updating payout rule:', formData)
    setIsSaving(false)
    router.push('/payouts')
  }

  const handleDelete = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Deleting payout rule:', ruleId)
    router.push('/payouts')
  }

  const isValid = formData.amount && parseFloat(formData.amount) > 0

  const estimatedMonthly = formData.payoutType === 'per_class' && formData.amount
    ? parseFloat(formData.amount) * 48
    : 0

  return (
    <div className="space-y-6">
      <Link
        href="/payouts"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Payouts
      </Link>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={rule.instructorName} size="lg" />
          <div>
            <h1 className="text-h1 text-text-primary">Edit Payout Rule</h1>
            <p className="text-body text-text-secondary mt-1">
              {rule.instructorName}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => router.push('/payouts')}>
            Cancel
          </Button>
          <Button
            variant="primary"
            icon={Save}
            onClick={handleSubmit}
            disabled={!isValid || isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader title="Payout Type" />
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
                    Paid per class taught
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
                    Fixed monthly salary
                  </p>
                </button>
              </div>
            </Card>

            <Card>
              <CardHeader
                title="Amount"
                subtitle={formData.payoutType === 'per_class' ? 'Per class rate' : 'Monthly salary'}
              />
              <div className="mt-6 space-y-4">
                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-text-secondary">₹</span>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) => handleInputChange('amount', e.target.value)}
                    className="w-full pl-8 pr-4 py-3 text-xl font-semibold bg-white border border-border rounded-button text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  />
                </div>
                {formData.payoutType === 'per_class' && formData.amount && (
                  <div className="p-3 bg-sage-tint rounded-lg">
                    <p className="text-body-sm text-text-secondary">
                      Estimated monthly: <span className="font-medium text-sage-deep">₹{estimatedMonthly.toLocaleString()}</span> (48 classes)
                    </p>
                  </div>
                )}
              </div>
            </Card>

            <Card>
              <CardHeader title="Effective Date" />
              <div className="mt-6">
                <Input
                  type="date"
                  value={formData.effectiveDate}
                  onChange={(e) => handleInputChange('effectiveDate', e.target.value)}
                />
              </div>
            </Card>

            <Card>
              <CardHeader title="Notes" subtitle="Optional" />
              <div className="mt-6">
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Any notes..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="bg-sage-tint/30 border-0">
              <h3 className="text-body font-medium text-text-primary mb-3">Current Rule</h3>
              <div className="space-y-2 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Type</span>
                  <span className="text-text-primary">
                    {rule.payoutType === 'per_class' ? 'Per Class' : 'Monthly'}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Amount</span>
                  <span className="text-sage-deep font-medium">₹{rule.amount.toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Since</span>
                  <span className="text-text-primary">
                    {new Date(rule.effectiveDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="border-status-error/30">
              <h3 className="text-body font-medium text-status-error mb-3">Danger Zone</h3>
              <p className="text-body-sm text-text-secondary mb-4">
                Remove this payout rule. The instructor will need a new rule assigned.
              </p>
              {showDeleteConfirm ? (
                <div className="space-y-2">
                  <p className="text-body-sm text-status-error">Are you sure?</p>
                  <div className="flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setShowDeleteConfirm(false)}
                      className="flex-1"
                    >
                      Cancel
                    </Button>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={handleDelete}
                      className="flex-1 text-status-error hover:bg-status-error/10"
                      icon={Trash2}
                    >
                      Delete
                    </Button>
                  </div>
                </div>
              ) : (
                <Button
                  variant="ghost"
                  className="w-full text-status-error hover:bg-status-error/10"
                  icon={Trash2}
                  onClick={() => setShowDeleteConfirm(true)}
                >
                  Delete Rule
                </Button>
              )}
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

