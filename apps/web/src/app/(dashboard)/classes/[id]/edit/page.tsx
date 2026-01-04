'use client'

import { useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Save,
  Trash2,
  Clock,
  Users,
  AlertCircle,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Avatar, Badge } from '@/components/ui'

// Mock class data
const classesData: Record<string, {
  id: string
  name: string
  type: string
  time: string
  duration: number
  instructorId: string
  instructorName: string
  capacity: number
  days: string[]
  description: string
  status: 'active' | 'inactive'
}> = {
  '1': {
    id: '1',
    name: 'Morning Flow',
    type: 'Vinyasa',
    time: '06:00',
    duration: 60,
    instructorId: '1',
    instructorName: 'Ananya Sharma',
    capacity: 15,
    days: ['Mon', 'Wed', 'Fri'],
    description: 'Start your day with an energizing vinyasa flow sequence.',
    status: 'active',
  },
  '2': {
    id: '2',
    name: 'Power Yoga',
    type: 'Power',
    time: '08:30',
    duration: 60,
    instructorId: '2',
    instructorName: 'Rahul Verma',
    capacity: 12,
    days: ['Mon', 'Tue', 'Thu'],
    description: 'High-intensity yoga for strength and endurance.',
    status: 'active',
  },
}

const classTypes = ['Vinyasa', 'Hatha', 'Power', 'Restorative', 'Meditation', 'Pranayama', 'Yin Yoga']
const allDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']

const instructors = [
  { id: '1', name: 'Ananya Sharma' },
  { id: '2', name: 'Rahul Verma' },
  { id: '3', name: 'Priya Patel' },
]

export default function EditClassPage() {
  const params = useParams()
  const router = useRouter()
  const classId = params.id as string
  const classData = classesData[classId]

  const [isSaving, setIsSaving] = useState(false)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    name: classData?.name || '',
    type: classData?.type || '',
    time: classData?.time || '',
    duration: classData?.duration || 60,
    instructorId: classData?.instructorId || '',
    capacity: classData?.capacity || 15,
    days: classData?.days || [],
    description: classData?.description || '',
    status: classData?.status || 'active',
  })

  if (!classData) {
    return (
      <div className="space-y-6">
        <Link
          href="/classes"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Classes
        </Link>
        <Card className="text-center py-12">
          <AlertCircle className="h-12 w-12 text-status-warning mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Class Not Found</h2>
          <p className="text-body text-text-secondary mb-4">
            The class you're trying to edit doesn't exist.
          </p>
          <Link href="/classes">
            <Button variant="primary">View All Classes</Button>
          </Link>
        </Card>
      </div>
    )
  }

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleDayToggle = (day: string) => {
    setFormData((prev) => ({
      ...prev,
      days: prev.days.includes(day)
        ? prev.days.filter((d) => d !== day)
        : [...prev.days, day],
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSaving(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    console.log('Updating class:', formData)
    setIsSaving(false)
    router.push(`/classes/${classId}`)
  }

  const handleDelete = async () => {
    await new Promise((resolve) => setTimeout(resolve, 500))
    console.log('Deleting class:', classId)
    router.push('/classes')
  }

  const isValid = formData.name && formData.type && formData.time && formData.instructorId && formData.days.length > 0

  return (
    <div className="space-y-6">
      <Link
        href={`/classes/${classId}`}
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Class
      </Link>

      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Edit Class</h1>
          <p className="text-body text-text-secondary mt-1">{classData.name}</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" onClick={() => router.push(`/classes/${classId}`)}>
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
              <CardHeader title="Basic Information" />
              <div className="mt-6 space-y-4">
                <Input
                  label="Class Name"
                  value={formData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  placeholder="e.g., Morning Flow"
                  required
                />
                <div>
                  <label className="block text-label text-text-secondary mb-2">Class Type</label>
                  <select
                    value={formData.type}
                    onChange={(e) => handleInputChange('type', e.target.value)}
                    className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  >
                    <option value="">Select type...</option>
                    {classTypes.map((type) => (
                      <option key={type} value={type}>{type}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-label text-text-secondary mb-2">Description</label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => handleInputChange('description', e.target.value)}
                    placeholder="Brief description of the class..."
                    rows={3}
                    className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                  />
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Schedule" />
              <div className="mt-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="Start Time"
                    type="time"
                    value={formData.time}
                    onChange={(e) => handleInputChange('time', e.target.value)}
                    required
                  />
                  <div>
                    <label className="block text-label text-text-secondary mb-2">Duration</label>
                    <select
                      value={formData.duration}
                      onChange={(e) => handleInputChange('duration', parseInt(e.target.value))}
                      className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    >
                      <option value={45}>45 minutes</option>
                      <option value={60}>60 minutes</option>
                      <option value={75}>75 minutes</option>
                      <option value={90}>90 minutes</option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="block text-label text-text-secondary mb-2">Days</label>
                  <div className="flex gap-2">
                    {allDays.map((day) => (
                      <button
                        key={day}
                        type="button"
                        onClick={() => handleDayToggle(day)}
                        className={`w-10 h-10 rounded-full text-body-sm font-medium transition-all ${
                          formData.days.includes(day)
                            ? 'bg-sage text-white'
                            : 'bg-sage-tint text-text-secondary hover:bg-sage-soft'
                        }`}
                      >
                        {day.charAt(0)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </Card>

            <Card>
              <CardHeader title="Instructor & Capacity" />
              <div className="mt-6 space-y-4">
                <div>
                  <label className="block text-label text-text-secondary mb-2">Instructor</label>
                  <div className="space-y-2">
                    {instructors.map((instructor) => (
                      <button
                        key={instructor.id}
                        type="button"
                        onClick={() => handleInputChange('instructorId', instructor.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-lg border transition-all ${
                          formData.instructorId === instructor.id
                            ? 'border-sage bg-sage-tint'
                            : 'border-border hover:border-sage-soft'
                        }`}
                      >
                        <Avatar name={instructor.name} size="sm" />
                        <span className={`text-body ${formData.instructorId === instructor.id ? 'text-sage-deep font-medium' : 'text-text-primary'}`}>
                          {instructor.name}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
                <Input
                  label="Capacity"
                  type="number"
                  value={formData.capacity}
                  onChange={(e) => handleInputChange('capacity', parseInt(e.target.value) || 0)}
                  min={1}
                  max={50}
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
                      ? 'border-status-error bg-status-error/5'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <span className={`text-body ${formData.status === 'inactive' ? 'font-medium text-status-error' : 'text-text-secondary'}`}>
                    Inactive
                  </span>
                  {formData.status === 'inactive' && <Badge variant="error" size="sm">Current</Badge>}
                </button>
              </div>
            </Card>

            <Card className="bg-sage-tint/30 border-0">
              <h3 className="text-body font-medium text-text-primary mb-3">Summary</h3>
              <div className="space-y-2 text-body-sm">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-text-secondary" />
                  <span className="text-text-secondary">
                    {formData.time || '--:--'} · {formData.duration} min
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-text-secondary" />
                  <span className="text-text-secondary">Max {formData.capacity} students</span>
                </div>
                <div className="flex gap-1 mt-2">
                  {allDays.map((day) => (
                    <span
                      key={day}
                      className={`w-6 h-6 rounded-full text-xs flex items-center justify-center ${
                        formData.days.includes(day)
                          ? 'bg-sage text-white'
                          : 'bg-white text-text-disabled'
                      }`}
                    >
                      {day.charAt(0)}
                    </span>
                  ))}
                </div>
              </div>
            </Card>

            <Card className="border-status-error/30">
              <h3 className="text-body font-medium text-status-error mb-3">Danger Zone</h3>
              <p className="text-body-sm text-text-secondary mb-4">
                Permanently delete this class. Enrolled students will be notified.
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
                  Delete Class
                </Button>
              )}
            </Card>
          </div>
        </div>
      </form>
    </div>
  )
}

