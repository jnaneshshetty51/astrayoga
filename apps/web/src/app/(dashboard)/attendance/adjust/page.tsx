'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Search, Calendar, AlertTriangle } from 'lucide-react'
import { Button, Card, Input, Avatar, Badge } from '@/components/ui'

// Mock data
const classes = [
  { id: 1, name: 'Morning Flow', time: '6:00 AM', date: '2026-01-02' },
  { id: 2, name: 'Power Yoga', time: '8:30 AM', date: '2026-01-02' },
  { id: 3, name: 'Gentle Stretch', time: '10:00 AM', date: '2026-01-02' },
  { id: 4, name: 'Morning Flow', time: '6:00 AM', date: '2026-01-01' },
  { id: 5, name: 'Power Yoga', time: '8:30 AM', date: '2026-01-01' },
]

const clients = [
  { id: 1, name: 'Arjun Reddy', currentStatus: 'present' },
  { id: 2, name: 'Meera Singh', currentStatus: 'absent' },
  { id: 3, name: 'Vikram Joshi', currentStatus: 'present' },
  { id: 4, name: 'Neha Kapoor', currentStatus: 'absent' },
]

const reasons = [
  'System error - client was present',
  'System error - client was absent',
  'Wrong client marked',
  'Late arrival (within grace period)',
  'Medical emergency',
  'Other (specify below)',
]

export default function AttendanceAdjustPage() {
  const router = useRouter()
  const [loading, setLoading] = useState(false)
  const [formData, setFormData] = useState({
    classId: '',
    clientId: '',
    newStatus: '',
    reason: '',
    customReason: '',
  })

  const selectedClass = classes.find((c) => c.id.toString() === formData.classId)
  const selectedClient = clients.find((c) => c.id.toString() === formData.clientId)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.push('/attendance')
  }

  return (
    <div className="space-y-6 max-w-2xl">
      {/* Back Link */}
      <Link
        href="/attendance"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Attendance
      </Link>

      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Manual Adjustment</h1>
        <p className="text-body text-text-secondary mt-1">
          Edit attendance records with required reason for audit trail
        </p>
      </div>

      {/* Warning Notice */}
      <div className="flex items-start gap-3 p-4 bg-status-warning/10 border border-status-warning/30 rounded-card">
        <AlertTriangle className="h-5 w-5 text-status-warning flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-body font-medium text-text-primary">
            Attendance adjustments are logged
          </p>
          <p className="text-body-sm text-text-secondary mt-1">
            All changes are recorded with timestamp, reason, and your identity for audit purposes.
          </p>
        </div>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Select Class */}
        <Card>
          <h2 className="text-h3 text-text-primary mb-4">Select Class</h2>
          <div className="space-y-3">
            {classes.slice(0, 5).map((cls) => (
              <label
                key={cls.id}
                className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                  formData.classId === cls.id.toString()
                    ? 'border-sage bg-sage-tint'
                    : 'border-border hover:border-sage-soft'
                }`}
              >
                <div className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="class"
                    value={cls.id}
                    checked={formData.classId === cls.id.toString()}
                    onChange={(e) =>
                      setFormData({ ...formData, classId: e.target.value, clientId: '' })
                    }
                    className="w-4 h-4 text-sage border-border focus:ring-sage"
                  />
                  <div>
                    <p className="text-body font-medium text-text-primary">{cls.name}</p>
                    <p className="text-body-sm text-text-secondary">{cls.time}</p>
                  </div>
                </div>
                <span className="text-body-sm text-text-secondary">{cls.date}</span>
              </label>
            ))}
          </div>
        </Card>

        {/* Select Client */}
        {formData.classId && (
          <Card className="animate-fade-in">
            <h2 className="text-h3 text-text-primary mb-4">Select Client</h2>
            <div className="space-y-3">
              {clients.map((client) => (
                <label
                  key={client.id}
                  className={`flex items-center justify-between p-4 rounded-lg border-2 cursor-pointer transition-all ${
                    formData.clientId === client.id.toString()
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="client"
                      value={client.id}
                      checked={formData.clientId === client.id.toString()}
                      onChange={(e) =>
                        setFormData({ ...formData, clientId: e.target.value })
                      }
                      className="w-4 h-4 text-sage border-border focus:ring-sage"
                    />
                    <Avatar name={client.name} size="sm" />
                    <span className="text-body text-text-primary">{client.name}</span>
                  </div>
                  <Badge
                    variant={client.currentStatus === 'present' ? 'success' : 'error'}
                  >
                    Currently: {client.currentStatus}
                  </Badge>
                </label>
              ))}
            </div>
          </Card>
        )}

        {/* New Status */}
        {formData.clientId && selectedClient && (
          <Card className="animate-fade-in">
            <h2 className="text-h3 text-text-primary mb-4">Change Status</h2>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setFormData({ ...formData, newStatus: 'present' })}
                disabled={selectedClient.currentStatus === 'present'}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  formData.newStatus === 'present'
                    ? 'border-sage bg-sage-tint'
                    : selectedClient.currentStatus === 'present'
                    ? 'border-border bg-sand opacity-50 cursor-not-allowed'
                    : 'border-border hover:border-sage-soft'
                }`}
              >
                <p className="text-body font-medium text-sage-deep">Present</p>
                {selectedClient.currentStatus === 'present' && (
                  <p className="text-body-sm text-text-secondary">Current status</p>
                )}
              </button>
              <button
                type="button"
                onClick={() => setFormData({ ...formData, newStatus: 'absent' })}
                disabled={selectedClient.currentStatus === 'absent'}
                className={`p-4 rounded-lg border-2 text-center transition-all ${
                  formData.newStatus === 'absent'
                    ? 'border-status-error bg-status-error/10'
                    : selectedClient.currentStatus === 'absent'
                    ? 'border-border bg-sand opacity-50 cursor-not-allowed'
                    : 'border-border hover:border-sage-soft'
                }`}
              >
                <p className="text-body font-medium text-status-error">Absent</p>
                {selectedClient.currentStatus === 'absent' && (
                  <p className="text-body-sm text-text-secondary">Current status</p>
                )}
              </button>
            </div>
          </Card>
        )}

        {/* Reason */}
        {formData.newStatus && (
          <Card className="animate-fade-in">
            <h2 className="text-h3 text-text-primary mb-4">
              Reason for Change <span className="text-status-error">*</span>
            </h2>
            <div className="space-y-3">
              {reasons.map((reason) => (
                <label
                  key={reason}
                  className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-all ${
                    formData.reason === reason
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <input
                    type="radio"
                    name="reason"
                    value={reason}
                    checked={formData.reason === reason}
                    onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                    className="w-4 h-4 text-sage border-border focus:ring-sage"
                  />
                  <span className="text-body text-text-primary">{reason}</span>
                </label>
              ))}

              {formData.reason === 'Other (specify below)' && (
                <textarea
                  placeholder="Please provide a detailed reason..."
                  value={formData.customReason}
                  onChange={(e) =>
                    setFormData({ ...formData, customReason: e.target.value })
                  }
                  rows={3}
                  className="w-full mt-2 px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
                  required
                />
              )}
            </div>
          </Card>
        )}

        {/* Summary */}
        {formData.reason && selectedClass && selectedClient && (
          <Card className="bg-sage-tint border-0 animate-fade-in">
            <h3 className="text-body font-medium text-text-primary mb-3">
              Adjustment Summary
            </h3>
            <div className="space-y-2 text-body-sm">
              <div className="flex justify-between">
                <span className="text-text-secondary">Class:</span>
                <span className="text-text-primary">
                  {selectedClass.name} ({selectedClass.date})
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Client:</span>
                <span className="text-text-primary">{selectedClient.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Change:</span>
                <span className="text-text-primary">
                  {selectedClient.currentStatus} → {formData.newStatus}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-text-secondary">Reason:</span>
                <span className="text-text-primary">
                  {formData.reason === 'Other (specify below)'
                    ? formData.customReason
                    : formData.reason}
                </span>
              </div>
            </div>
          </Card>
        )}

        {/* Actions */}
        <div className="flex items-center justify-end gap-4">
          <Link href="/attendance">
            <Button variant="ghost" type="button">
              Cancel
            </Button>
          </Link>
          <Button
            type="submit"
            variant="primary"
            icon={Save}
            loading={loading}
            disabled={!formData.reason || (formData.reason === 'Other (specify below)' && !formData.customReason)}
          >
            Save Adjustment
          </Button>
        </div>
      </form>
    </div>
  )
}

