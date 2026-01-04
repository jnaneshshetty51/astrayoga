'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, IndianRupee, Search } from 'lucide-react'
import { Button, Card, Input, Avatar } from '@/components/ui'

const clients = [
  { id: 1, name: 'Arjun Reddy', phone: '+91 98765 43210', membership: 'Monthly Unlimited' },
  { id: 2, name: 'Meera Singh', phone: '+91 87654 32109', membership: 'Quarterly Pack' },
  { id: 3, name: 'Vikram Joshi', phone: '+91 76543 21098', membership: 'Monthly Unlimited' },
  { id: 4, name: 'Neha Kapoor', phone: '+91 65432 10987', membership: '10-Class Pack' },
]

const paymentModes = ['UPI', 'Cash', 'Card', 'Bank Transfer']

export default function NewPaymentPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [formData, setFormData] = useState({
    clientId: '',
    amount: '',
    mode: 'UPI',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  })

  const filteredClients = clients.filter(
    (c) =>
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.phone.includes(searchQuery)
  )

  const selectedClient = clients.find((c) => c.id.toString() === formData.clientId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.push('/payments')
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Back Link */}
      <Link
        href="/payments"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Payments
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Record Payment</h1>
        <p className="text-body text-text-secondary mt-1">
          Record a new payment from a client
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Client Selection */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Select Client</h2>

          {!selectedClient ? (
            <>
              <div className="relative mb-4">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                <input
                  type="text"
                  placeholder="Search by name or phone..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-white border border-border rounded-input text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                />
              </div>

              <div className="space-y-2 max-h-60 overflow-y-auto">
                {filteredClients.map((client) => (
                  <button
                    key={client.id}
                    type="button"
                    onClick={() =>
                      setFormData({ ...formData, clientId: client.id.toString() })
                    }
                    className="w-full flex items-center gap-3 p-3 rounded-lg border border-border hover:border-sage hover:bg-sage-tint/50 transition-all text-left"
                  >
                    <Avatar name={client.name} size="sm" />
                    <div>
                      <p className="text-body font-medium text-text-primary">
                        {client.name}
                      </p>
                      <p className="text-body-sm text-text-secondary">
                        {client.phone} · {client.membership}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </>
          ) : (
            <div className="flex items-center justify-between p-4 bg-sage-tint rounded-lg">
              <div className="flex items-center gap-3">
                <Avatar name={selectedClient.name} />
                <div>
                  <p className="text-body font-medium text-text-primary">
                    {selectedClient.name}
                  </p>
                  <p className="text-body-sm text-text-secondary">
                    {selectedClient.phone}
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                type="button"
                onClick={() => setFormData({ ...formData, clientId: '' })}
              >
                Change
              </Button>
            </div>
          )}
        </Card>

        {/* Payment Details */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Payment Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Amount
              </label>
              <div className="relative">
                <IndianRupee className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                <input
                  type="number"
                  placeholder="Enter amount"
                  value={formData.amount}
                  onChange={(e) =>
                    setFormData({ ...formData, amount: e.target.value })
                  }
                  className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-3">
                Payment Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                {paymentModes.map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setFormData({ ...formData, mode })}
                    className={`px-4 py-3 rounded-input border text-body font-medium transition-all ${
                      formData.mode === mode
                        ? 'border-sage bg-sage-tint text-sage-deep'
                        : 'border-border text-text-secondary hover:border-sage-soft'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>

            <Input
              label="Date"
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
            />

            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Notes (Optional)
              </label>
              <textarea
                placeholder="Add any notes about this payment..."
                value={formData.notes}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                rows={2}
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
              />
            </div>
          </div>
        </Card>

        {/* Summary */}
        {formData.amount && selectedClient && (
          <Card className="bg-sage-tint border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body-sm text-text-secondary">Recording Payment</p>
                <p className="text-2xl font-semibold text-sage-deep">
                  ₹{parseInt(formData.amount).toLocaleString()}
                </p>
              </div>
              <div className="text-right">
                <p className="text-body text-text-primary">{selectedClient.name}</p>
                <p className="text-body-sm text-text-secondary">{formData.mode}</p>
              </div>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/payments">
            <Button variant="ghost" type="button">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            variant="primary"
            icon={Save}
            loading={loading}
            disabled={!formData.clientId || !formData.amount}
          >
            Record Payment
          </Button>
        </div>
      </form>
    </div>
  )
}

