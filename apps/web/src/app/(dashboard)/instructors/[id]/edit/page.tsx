'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  Trash2,
  User,
  Phone,
  Mail,
  FileText,
  Tag,
  IndianRupee,
  X,
  Plus,
  AlertCircle,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Badge, Avatar } from '@/components/ui'

// Mock instructor data
const instructorsData: Record<string, {
  id: string
  name: string
  phone: string
  email: string
  status: 'active' | 'inactive'
  joinedDate: string
  specializations: string[]
  bio: string
  payoutType: 'per_class' | 'monthly'
  payoutAmount: number
}> = {
  '1': {
    id: '1',
    name: 'Ananya Sharma',
    phone: '9876543210',
    email: 'ananya@astrayoga.com',
    status: 'active',
    joinedDate: '2025-01-15',
    specializations: ['Vinyasa', 'Meditation', 'Pranayama'],
    bio: 'Certified yoga instructor with 8 years of experience. Specializes in Vinyasa flow and meditation practices.',
    payoutType: 'per_class',
    payoutAmount: 500,
  },
  '2': {
    id: '2',
    name: 'Rahul Verma',
    phone: '9876543211',
    email: 'rahul@astrayoga.com',
    status: 'active',
    joinedDate: '2025-03-10',
    specializations: ['Power Yoga', 'Core'],
    bio: 'Fitness enthusiast turned yoga instructor. Focuses on strength-building yoga practices.',
    payoutType: 'per_class',
    payoutAmount: 500,
  },
  '3': {
    id: '3',
    name: 'Priya Patel',
    phone: '9876543212',
    email: 'priya@astrayoga.com',
    status: 'active',
    joinedDate: '2025-06-01',
    specializations: ['Hatha', 'Restorative', 'Prenatal'],
    bio: 'Gentle yoga specialist with expertise in therapeutic and prenatal yoga.',
    payoutType: 'monthly',
    payoutAmount: 25000,
  },
}

const availableSpecializations = [
  'Vinyasa',
  'Hatha',
  'Power Yoga',
  'Restorative',
  'Meditation',
  'Pranayama',
  'Prenatal',
  'Core',
  'Yin Yoga',
  'Ashtanga',
]

export default function EditInstructorPage() {
  const params = useParams()
  const router = useRouter()
  const instructorId = params.id as string
  const instructor = instructorsData[instructorId]

  // Form state
  const [formData, setFormData] = useState({
    name: instructor?.name || '',
    phone: instructor?.phone || '',
    email: instructor?.email || '',
    bio: instructor?.bio || '',
    status: instructor?.status || 'active',
    specializations: instructor?.specializations || [],
    payoutType: instructor?.payoutType || 'per_class',
    payoutAmount: instructor?.payoutAmount || 500,
  })

  const [newSpec, setNewSpec] = useState('')
  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  if (!instructor) {
    return (
      <div className="space-y-6">
        <Link
          href="/instructors"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Instructors
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Instructor Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The instructor you're trying to edit doesn't exist.
          </p>
          <Link href="/instructors">
            <Button variant="primary">View All Instructors</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleInputChange = (field: string, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleAddSpecialization = (spec: string) => {
    if (spec && !formData.specializations.includes(spec)) {
      setFormData((prev) => ({
        ...prev,
        specializations: [...prev.specializations, spec],
      }))
      setNewSpec('')
    }
  }

  const handleRemoveSpecialization = (spec: string) => {
    setFormData((prev) => ({
      ...prev,
      specializations: prev.specializations.filter((s) => s !== spec),
    }))
  }

  const handleSave = async () => {
    setIsSaving(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Saving instructor:', formData)
    setIsSaving(false)
    router.push(`/instructors/${instructorId}`)
  }

  const handleDelete = async () => {
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Deleting instructor:', instructorId)
    router.push('/instructors')
  }

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href={`/instructors/${instructorId}`}
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Profile
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-4">
          <Avatar name={formData.name} size="lg" />
          <div>
            <h1 className="text-h1 text-text-primary">Edit Instructor</h1>
            <p className="text-body text-text-secondary mt-1">
              Update {instructor.name}'s profile and settings
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            onClick={() => router.push(`/instructors/${instructorId}`)}
          >
            Cancel
          </Button>
          <Button
            variant="primary"
            icon={Save}
            onClick={handleSave}
            disabled={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Changes'}
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Form */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Information */}
          <Card>
            <CardHeader
              title="Basic Information"
              subtitle="Personal and contact details"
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
                  placeholder="instructor@email.com"
                  required
                />
              </div>
              <div>
                <label className="block text-label text-text-secondary mb-2">
                  Bio / Description
                </label>
                <textarea
                  value={formData.bio}
                  onChange={(e) => handleInputChange('bio', e.target.value)}
                  placeholder="Brief description about the instructor..."
                  rows={4}
                  className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                />
              </div>
            </div>
          </Card>

          {/* Specializations */}
          <Card>
            <CardHeader
              title="Specializations"
              subtitle="Areas of expertise"
            />
            <div className="mt-6">
              {/* Current Specializations */}
              <div className="flex flex-wrap gap-2 mb-4">
                {formData.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-sage-tint text-sage-deep text-body-sm rounded-full"
                  >
                    {spec}
                    <button
                      onClick={() => handleRemoveSpecialization(spec)}
                      className="hover:bg-sage-soft rounded-full p-0.5 transition-colors"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </span>
                ))}
                {formData.specializations.length === 0 && (
                  <p className="text-body-sm text-text-secondary italic">
                    No specializations added yet
                  </p>
                )}
              </div>

              {/* Add Specialization */}
              <div className="flex gap-2">
                <select
                  value={newSpec}
                  onChange={(e) => setNewSpec(e.target.value)}
                  className="flex-1 px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                >
                  <option value="">Select specialization...</option>
                  {availableSpecializations
                    .filter((s) => !formData.specializations.includes(s))
                    .map((spec) => (
                      <option key={spec} value={spec}>
                        {spec}
                      </option>
                    ))}
                </select>
                <Button
                  variant="secondary"
                  icon={Plus}
                  onClick={() => handleAddSpecialization(newSpec)}
                  disabled={!newSpec}
                >
                  Add
                </Button>
              </div>
            </div>
          </Card>

          {/* Payout Settings */}
          <Card>
            <CardHeader
              title="Payout Settings"
              subtitle="Configure payment structure"
            />
            <div className="mt-6 space-y-4">
              <div>
                <label className="block text-label text-text-secondary mb-2">
                  Payout Type
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleInputChange('payoutType', 'per_class')}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      formData.payoutType === 'per_class'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <p className={`text-body font-medium ${formData.payoutType === 'per_class' ? 'text-sage-deep' : 'text-text-primary'}`}>
                      Per Class
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      Paid based on classes taught
                    </p>
                  </button>
                  <button
                    onClick={() => handleInputChange('payoutType', 'monthly')}
                    className={`p-4 rounded-lg border text-left transition-all ${
                      formData.payoutType === 'monthly'
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <p className={`text-body font-medium ${formData.payoutType === 'monthly' ? 'text-sage-deep' : 'text-text-primary'}`}>
                      Monthly Fixed
                    </p>
                    <p className="text-body-sm text-text-secondary">
                      Fixed monthly salary
                    </p>
                  </button>
                </div>
              </div>

              <Input
                label={formData.payoutType === 'per_class' ? 'Amount Per Class (₹)' : 'Monthly Salary (₹)'}
                type="number"
                value={formData.payoutAmount}
                onChange={(e) => handleInputChange('payoutAmount', parseInt(e.target.value) || 0)}
                placeholder={formData.payoutType === 'per_class' ? '500' : '25000'}
              />

              {formData.payoutType === 'per_class' && (
                <div className="p-3 bg-sage-tint rounded-lg">
                  <p className="text-body-sm text-text-secondary">
                    <span className="font-medium">Estimated monthly:</span>{' '}
                    ₹{(formData.payoutAmount * 48).toLocaleString()} (assuming 48 classes/month)
                  </p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Status */}
          <Card>
            <CardHeader title="Status" />
            <div className="mt-4 space-y-2">
              <button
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
                {formData.status === 'active' && (
                  <Badge variant="success" size="sm">Current</Badge>
                )}
              </button>
              <button
                onClick={() => handleInputChange('status', 'inactive')}
                className={`w-full flex items-center justify-between p-3 rounded-lg border transition-all ${
                  formData.status === 'inactive'
                    ? 'border-status-error bg-status-error/5'
                    : 'border-border hover:border-sage-soft'
                }`}
              >
                <span className={`text-body ${formData.status === 'inactive' ? 'font-medium text-status-error' : 'text-text-secondary'}`}>
                  Inactive
                </span>
                {formData.status === 'inactive' && (
                  <Badge variant="error" size="sm">Current</Badge>
                )}
              </button>
            </div>
          </Card>

          {/* Quick Info */}
          <Card className="bg-sage-tint/30 border-0">
            <h3 className="text-body font-medium text-text-primary mb-3">Quick Info</h3>
            <div className="space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Joined</span>
                <span className="text-text-primary">
                  {new Date(instructor.joinedDate).toLocaleDateString('en-IN', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">ID</span>
                <span className="text-text-primary font-mono">INS-{instructor.id.padStart(4, '0')}</span>
              </div>
            </div>
          </Card>

          {/* Danger Zone */}
          <Card className="border-status-error/30">
            <h3 className="text-body font-medium text-status-error mb-3">Danger Zone</h3>
            <p className="text-body-sm text-text-secondary mb-4">
              Permanently remove this instructor. This action cannot be undone.
            </p>
            {showDeleteConfirm ? (
              <div className="space-y-2">
                <p className="text-body-sm text-status-error font-medium">
                  Are you sure? This will remove all associated data.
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
                Delete Instructor
              </Button>
            )}
          </Card>
        </div>
      </div>
    </div>
  )
}

