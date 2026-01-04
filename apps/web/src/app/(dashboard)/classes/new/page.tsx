'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Clock, Users, Calendar } from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'

const instructors = [
  { id: 1, name: 'Ananya Sharma' },
  { id: 2, name: 'Rahul Verma' },
  { id: 3, name: 'Priya Patel' },
]

const classTypes = [
  'Vinyasa',
  'Hatha',
  'Power',
  'Restorative',
  'Meditation',
  'Prenatal',
  'Yin',
]

const levels = ['Beginner', 'Intermediate', 'Advanced', 'All Levels']

const weekDays = [
  { key: 'mon', label: 'Mon' },
  { key: 'tue', label: 'Tue' },
  { key: 'wed', label: 'Wed' },
  { key: 'thu', label: 'Thu' },
  { key: 'fri', label: 'Fri' },
  { key: 'sat', label: 'Sat' },
  { key: 'sun', label: 'Sun' },
]

export default function NewClassPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    type: '',
    level: 'All Levels',
    instructor: '',
    startTime: '',
    endTime: '',
    capacity: '',
    location: '',
    days: [] as string[],
  })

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
    setLoading(true)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))

    router.push('/classes')
  }

  return (
    <div className="space-y-6 max-w-3xl">
      {/* Back Link */}
      <Link
        href="/classes"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Classes
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Create New Class</h1>
        <p className="text-body text-text-secondary mt-1">
          Set up a new class for your studio schedule
        </p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Info */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Basic Information</h2>
          <div className="space-y-4">
            <Input
              label="Class Name"
              placeholder="e.g., Morning Flow Yoga"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              required
            />

            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Description
              </label>
              <textarea
                placeholder="Describe what students can expect from this class..."
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                rows={3}
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Class Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) => setFormData({ ...formData, type: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  required
                >
                  <option value="">Select type</option>
                  {classTypes.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Level
                </label>
                <select
                  value={formData.level}
                  onChange={(e) => setFormData({ ...formData, level: e.target.value })}
                  className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                >
                  {levels.map((level) => (
                    <option key={level} value={level}>
                      {level}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </Card>

        {/* Schedule */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Schedule</h2>
          <div className="space-y-4">
            {/* Days */}
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-3">
                Repeat on
              </label>
              <div className="flex gap-2">
                {weekDays.map((day) => (
                  <button
                    key={day.key}
                    type="button"
                    onClick={() => handleDayToggle(day.key)}
                    className={`w-12 h-12 rounded-lg text-body font-medium transition-all ${
                      formData.days.includes(day.key)
                        ? 'bg-sage text-white'
                        : 'bg-sage-tint text-text-secondary hover:bg-sage-soft'
                    }`}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Time */}
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Start Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                  <input
                    type="time"
                    value={formData.startTime}
                    onChange={(e) =>
                      setFormData({ ...formData, startTime: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  End Time
                </label>
                <div className="relative">
                  <Clock className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                  <input
                    type="time"
                    value={formData.endTime}
                    onChange={(e) =>
                      setFormData({ ...formData, endTime: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    required
                  />
                </div>
              </div>
            </div>
          </div>
        </Card>

        {/* Instructor & Capacity */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Instructor & Capacity</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Instructor
              </label>
              <select
                value={formData.instructor}
                onChange={(e) =>
                  setFormData({ ...formData, instructor: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                required
              >
                <option value="">Select instructor</option>
                {instructors.map((instructor) => (
                  <option key={instructor.id} value={instructor.id}>
                    {instructor.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Capacity
                </label>
                <div className="relative">
                  <Users className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                  <input
                    type="number"
                    min="1"
                    placeholder="e.g., 15"
                    value={formData.capacity}
                    onChange={(e) =>
                      setFormData({ ...formData, capacity: e.target.value })
                    }
                    className="w-full pl-11 pr-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    required
                  />
                </div>
              </div>

              <Input
                label="Location"
                placeholder="e.g., Main Studio - Room A"
                value={formData.location}
                onChange={(e) =>
                  setFormData({ ...formData, location: e.target.value })
                }
              />
            </div>
          </div>
        </Card>

        {/* Actions */}
        <div className="flex items-center justify-end gap-4 pt-4">
          <Link href="/classes">
            <Button variant="ghost" type="button">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            variant="primary"
            icon={Save}
            loading={loading}
          >
            Create Class
          </Button>
        </div>
      </form>
    </div>
  )
}

