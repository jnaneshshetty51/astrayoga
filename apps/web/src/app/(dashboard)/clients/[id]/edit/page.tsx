'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  Trash2,
  AlertCircle,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Avatar, Badge } from '@/components/ui'

// Mock client data
const clientsData: Record<string, {
  id: string
  name: string
  phone: string
  email: string
  status: 'active' | 'inactive' | 'expired'
  joinDate: string
  emergencyContact?: string
  emergencyPhone?: string
  notes?: string
}> = {
  '1': {
    id: '1',
    name: 'Arjun Reddy',
    phone: '9876500001',
    email: 'arjun.r@email.com',
    status: 'active',
    joinDate: '2025-06-15',
    emergencyContact: 'Priya Reddy',
    emergencyPhone: '9876500010',
    notes: 'Prefers morning classes. Has mild back issues.',
  },
  '3': {
    id: '3',
    name: 'Vikram Joshi',
    phone: '9876500003',
    email: 'vikram.j@email.com',
    status: 'active',
    joinDate: '2025-08-20',
  },
}

export default function EditClientPage() {
  const params = useParams()
  const router = useRouter()
  const clientId = params.id as string
  const client = clientsData[clientId]

  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    name: client?.name || '',
    phone: client?.phone || '',
    email: client?.email || '',
    status: client?.status || 'active',
    emergencyContact: client?.emergencyContact || '',
    emergencyPhone: client?.emergencyPhone || '',
    notes: client?.notes || '',
  })

  if (!client) {
    return (
      <div className="space-y-6">
        <Link
          href="/clients"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Clients
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Client Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The client you're trying to edit doesn't exist.
          </p>
          <Link href="/clients">
            <Button variant="primary">View All Clients</Button>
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
    console.log('Updating client:', formData)
    setIsSaving(false)
    router.push(`/clients/${clientId}`)
  }

  const handleDelete = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Deleting client:', clientId)
    router.push('/clients')
  }

  const isValid = formData.name && formData.phone

  return (
    <div className="space-y-6">
      <Link
        href={`/clients/${clientId}`}
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Client
      </Link>

      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={formData.name || client.name} size="lg" />
          <div>
            <h1 className="text-h1 text-text-primary">Edit Client</h1>
            <p className="text-body text-text-secondary mt-1">{client.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => router.push(`/clients/${clientId}`)}>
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
              <CardHeader title="Personal Information" />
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
                    placeholder="client@email.com"
                  />
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Emergency Contact" subtitle="Optional" />
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    label="Contact Name"
                    value={formData.emergencyContact}
                    onChange={(e) => handleInputChange('emergencyContact', e.target.value)}
                    placeholder="Emergency contact name"
                  />
                  <Input
                    label="Contact Phone"
                    type="tel"
                    value={formData.emergencyPhone}
                    onChange={(e) => handleInputChange('emergencyPhone', e.target.value)}
                    placeholder="Phone number"
                  />
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Notes" subtitle="Optional" />
              <div className="mt-6">
                <textarea
                  value={formData.notes}
                  onChange={(e) => handleInputChange('notes', e.target.value)}
                  placeholder="Any health conditions, preferences, or special notes..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                />
              </div>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader title="Status" />
              <div className="mt-4 space-y-2">
                <button
                  type="button"
                  onClick={() => handleInputChange('status', 'active')}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    formData.status === 'active'
                      ? 'border-status-success bg-status-success/5'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <span className={`text-body ${formData.status === 'active' ? 'font-medium text-status-success' : 'text-text-secondary'}`}>
                    Active
                  </span>
                  {formData.status === 'active' && <Badge variant="success" size="sm">Current</Badge>}
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('status', 'inactive')}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    formData.status === 'inactive'
                      ? 'border-status-warning bg-status-warning/5'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <span className={`text-body ${formData.status === 'inactive' ? 'font-medium text-status-warning' : 'text-text-secondary'}`}>
                    Inactive
                  </span>
                  {formData.status === 'inactive' && <Badge variant="warning" size="sm">Current</Badge>}
                </button>
                <button
                  type="button"
                  onClick={() => handleInputChange('status', 'expired')}
                  className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                    formData.status === 'expired'
                      ? 'border-status-error bg-status-error/5'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <span className={`text-body ${formData.status === 'expired' ? 'font-medium text-status-error' : 'text-text-secondary'}`}>
                    Expired
                  </span>
                  {formData.status === 'expired' && <Badge variant="error" size="sm">Current</Badge>}
                </button>
              </div>
            </Card>

            <Card className="bg-sage-tint/30 border-0">
              <h3 className="text-body font-medium text-text-primary mb-3">Client Info</h3>
              <div className="space-y-2 text-body-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Member Since</span>
                  <span className="text-text-primary">
                    {new Date(client.joinDate).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Client ID</span>
                  <span className="text-text-primary font-mono">CLT-{client.id.padStart(4, '0')}</span>
                </div>
              </div>
            </Card>

            <Card className="border-status-error/30">
              <h3 className="text-body font-medium text-status-error mb-3">Danger Zone</h3>
              <p className="text-body-sm text-text-secondary mb-4">
                Permanently delete this client. All associated data will be removed.
              </p>
              {showDeleteConfirm ? (
                <div className="space-y-2">
                  <p className="text-body-sm text-status-error">
                    This action cannot be undone. Continue?
                  </p>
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
                  Delete Client
                </Button>
              )}
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

