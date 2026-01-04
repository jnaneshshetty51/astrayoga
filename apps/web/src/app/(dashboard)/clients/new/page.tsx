'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Phone, User } from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'

const membershipPlans = [
  { id: 'monthly', name: 'Monthly Unlimited', price: 4500, duration: '30 days' },
  { id: 'quarterly', name: 'Quarterly Pack', price: 12000, duration: '90 days' },
  { id: 'annual', name: 'Annual', price: 40000, duration: '365 days' },
  { id: '10class', name: '10-Class Pack', price: 3000, duration: '10 classes' },
  { id: '20class', name: '20-Class Pack', price: 5500, duration: '20 classes' },
]

export default function NewClientPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    membership: '',
    emergencyContact: '',
    notes: '',
  })

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.push('/clients')
  }

  const selectedPlan = membershipPlans.find((p) => p.id === formData.membership)

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Back Link */}
      <Link
        href="/clients"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Clients
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Add New Client</h1>
        <p className="text-body text-text-secondary mt-1">
          Register a new client and assign a membership
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Personal Info */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Personal Information</h2>
          <div className="space-y-4">
            <Input
              label="Full Name"
              placeholder="e.g., Arjun Reddy"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              icon={User}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
              icon={Phone}
              required
            />
            <Input
              label="Email (Optional)"
              type="email"
              placeholder="client@example.com"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            />
            <Input
              label="Emergency Contact (Optional)"
              type="tel"
              placeholder="+91 98765 43210"
              value={formData.emergencyContact}
              onChange={(e) =>
                setFormData({ ...formData, emergencyContact: e.target.value })
              }
            />
          </div>
        </Card>

        {/* Membership */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Membership Plan</h2>
          <div className="grid grid-cols-1 gap-3">
            {membershipPlans.map((plan) => (
              <label
                key={plan.id}
                className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.membership === plan.id
                    ? 'border-sage bg-sage-tint'
                    : 'border-border hover:border-sage-soft'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="membership"
                    value={plan.id}
                    checked={formData.membership === plan.id}
                    onChange={(e) =>
                      setFormData({ ...formData, membership: e.target.value })
                    }
                    className="w-4 h-4 text-sage border-border focus:ring-sage"
                  />
                  <div>
                    <p className="text-body font-medium text-text-primary">
                      {plan.name}
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      {plan.duration}
                    </p>
                  </div>
                </div>
                <p className="text-financial text-sage-deep">
                  ₹{plan.price.toLocaleString()}
                </p>
              </label>
            ))}
          </div>
        </Card>

        {/* Notes */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Additional Notes</h2>
          <textarea
            placeholder="Any health conditions, preferences, or notes about the client..."
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows={3}
            className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
          />
        </Card>

        {/* Summary & Actions */}
        {selectedPlan && (
          <Card className="bg-sage-tint border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body-sm text-text-secondary">Amount Due</p>
                <p className="text-2xl font-semibold text-sage-deep">
                  ₹{selectedPlan.price.toLocaleString()}
                </p>
              </div>
              <p className="text-body text-text-secondary">
                {selectedPlan.name} · {selectedPlan.duration}
              </p>
            </div>
          </Card>
        )}

        <div className="flex items-center justify-end gap-4">
          <Link href="/clients">
            <Button variant="ghost" type="button">
              Cancel
            </Button>
          </Link>
          <Button type="submit" variant="primary" icon={Save} loading={loading}>
            Add Client
          </Button>
        </div>
      </form>
    </div>
  )
}

