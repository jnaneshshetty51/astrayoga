'use client'

import { useState } from 'react'
import {
  Building2,
  Clock,
  CreditCard,
  Users,
  FileText,
  Download,
  Shield,
  Calendar,
  Save,
  AlertTriangle,
} from 'lucide-react'
import { Button, Card, CardHeader, Input, Badge } from '@/components/ui'

const tabs = [
  { id: 'studio', label: 'Studio Info', icon: Building2 },
  { id: 'hours', label: 'Working Hours', icon: Clock },
  { id: 'payments', label: 'Payment Settings', icon: CreditCard },
  { id: 'users', label: 'User Management', icon: Users },
  { id: 'business', label: 'Business Rules', icon: Shield },
  { id: 'classes', label: 'Class Types', icon: Calendar },
  { id: 'export', label: 'Export & Backup', icon: Download },
]

const workingHours = [
  { day: 'Monday', open: '06:00', close: '21:00', isOpen: true },
  { day: 'Tuesday', open: '06:00', close: '21:00', isOpen: true },
  { day: 'Wednesday', open: '06:00', close: '21:00', isOpen: true },
  { day: 'Thursday', open: '06:00', close: '21:00', isOpen: true },
  { day: 'Friday', open: '06:00', close: '21:00', isOpen: true },
  { day: 'Saturday', open: '07:00', close: '18:00', isOpen: true },
  { day: 'Sunday', open: '08:00', close: '14:00', isOpen: false },
]

const paymentModes = [
  { id: 'cash', label: 'Cash', enabled: true },
  { id: 'upi', label: 'UPI', enabled: true },
  { id: 'card', label: 'Card', enabled: true },
  { id: 'bank', label: 'Bank Transfer', enabled: false },
]

const users = [
  { id: 1, name: 'Astra Studio', email: 'owner@astrayoga.com', role: 'Owner', status: 'active' },
  { id: 2, name: 'Ananya Sharma', email: 'ananya@astrayoga.com', role: 'Instructor', status: 'active' },
  { id: 3, name: 'Rahul Verma', email: 'rahul@astrayoga.com', role: 'Instructor', status: 'active' },
]

// Phase 2: Class Types
const classTypes = [
  { id: 1, name: 'Vinyasa', description: 'Dynamic flow yoga', color: '#7FAF9B' },
  { id: 2, name: 'Hatha', description: 'Traditional yoga practice', color: '#A7C7E7' },
  { id: 3, name: 'Power', description: 'Intense strength-building', color: '#E8C07D' },
  { id: 4, name: 'Restorative', description: 'Gentle, relaxing practice', color: '#9BC4B1' },
  { id: 5, name: 'Meditation', description: 'Mindfulness and breathing', color: '#C97A5A' },
  { id: 6, name: 'Prenatal', description: 'For expecting mothers', color: '#E6A5A5' },
]

export default function SettingsPage() {
  const [activeTab, setActiveTab] = useState('studio')
  const [studioInfo, setStudioInfo] = useState({
    name: 'Astra Yoga Studio',
    address: '123 Wellness Street, Koramangala',
    city: 'Bangalore',
    phone: '+91 98765 43210',
    email: 'hello@astrayoga.com',
  })

  // Phase 2: Business Rules
  const [businessRules, setBusinessRules] = useState({
    latePaymentGraceDays: 3,
    attendanceCutoffMinutes: 15,
    membershipGraceDays: 7,
    autoMarkAbsentAfterMinutes: 30,
    allowInstructorAttendance: true,
    requirePaymentForTrial: false,
  })

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Settings</h1>
        <p className="text-body text-text-secondary mt-1">
          Manage your studio settings and preferences
        </p>
      </div>

      <div className="flex gap-6">
        {/* Sidebar */}
        <div className="w-64 flex-shrink-0">
          <Card padding="sm">
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-button text-left transition-all ${
                    activeTab === tab.id
                      ? 'bg-sage-tint text-sage-deep font-medium'
                      : 'text-text-secondary hover:bg-sage-tint/50 hover:text-text-primary'
                  }`}
                >
                  <tab.icon className="h-5 w-5" />
                  <span className="text-body">{tab.label}</span>
                </button>
              ))}
            </nav>
          </Card>
        </div>

        {/* Content */}
        <div className="flex-1">
          {activeTab === 'studio' && (
            <Card>
              <CardHeader
                title="Studio Information"
                subtitle="Basic details about your yoga studio"
              />
              <div className="space-y-4 mt-6">
                <Input
                  label="Studio Name"
                  value={studioInfo.name}
                  onChange={(e) =>
                    setStudioInfo({ ...studioInfo, name: e.target.value })
                  }
                />
                <Input
                  label="Address"
                  value={studioInfo.address}
                  onChange={(e) =>
                    setStudioInfo({ ...studioInfo, address: e.target.value })
                  }
                />
                <div className="grid grid-cols-2 gap-4">
                  <Input
                    label="City"
                    value={studioInfo.city}
                    onChange={(e) =>
                      setStudioInfo({ ...studioInfo, city: e.target.value })
                    }
                  />
                  <Input
                    label="Phone"
                    value={studioInfo.phone}
                    onChange={(e) =>
                      setStudioInfo({ ...studioInfo, phone: e.target.value })
                    }
                  />
                </div>
                <Input
                  label="Email"
                  type="email"
                  value={studioInfo.email}
                  onChange={(e) =>
                    setStudioInfo({ ...studioInfo, email: e.target.value })
                  }
                />
                <div className="pt-4">
                  <Button variant="primary" icon={Save}>
                    Save Changes
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'hours' && (
            <Card>
              <CardHeader
                title="Working Hours"
                subtitle="Set your studio's operating hours"
              />
              <div className="mt-6 space-y-4">
                {workingHours.map((day) => (
                  <div
                    key={day.day}
                    className="flex items-center justify-between py-3 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-4">
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          defaultChecked={day.isOpen}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-sage-soft rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
                      </label>
                      <span
                        className={`text-body w-28 ${
                          day.isOpen ? 'text-text-primary' : 'text-text-disabled'
                        }`}
                      >
                        {day.day}
                      </span>
                    </div>
                    {day.isOpen ? (
                      <div className="flex items-center gap-4">
                        <input
                          type="time"
                          defaultValue={day.open}
                          className="px-3 py-2 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                        <span className="text-text-secondary">to</span>
                        <input
                          type="time"
                          defaultValue={day.close}
                          className="px-3 py-2 bg-white border border-border rounded-input text-body text-text-primary focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                      </div>
                    ) : (
                      <span className="text-body-sm text-text-disabled">Closed</span>
                    )}
                  </div>
                ))}
                <div className="pt-4">
                  <Button variant="primary" icon={Save}>
                    Save Hours
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'payments' && (
            <Card>
              <CardHeader
                title="Payment Settings"
                subtitle="Configure accepted payment methods"
              />
              <div className="mt-6 space-y-4">
                {paymentModes.map((mode) => (
                  <div
                    key={mode.id}
                    className="flex items-center justify-between py-4 border-b border-border last:border-0"
                  >
                    <div className="flex items-center gap-3">
                      <CreditCard className="h-5 w-5 text-text-secondary" />
                      <span className="text-body text-text-primary">{mode.label}</span>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        defaultChecked={mode.enabled}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-sage-soft rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
                    </label>
                  </div>
                ))}
                <div className="pt-4">
                  <Button variant="primary" icon={Save}>
                    Save Settings
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {activeTab === 'users' && (
            <Card>
              <CardHeader
                title="User Management"
                subtitle="Manage access for studio staff"
                action={
                  <Button variant="secondary" size="sm">
                    Invite User
                  </Button>
                }
              />
              <div className="mt-6">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border">
                      <th className="pb-3 text-left text-body-sm font-medium text-text-secondary">
                        User
                      </th>
                      <th className="pb-3 text-left text-body-sm font-medium text-text-secondary">
                        Role
                      </th>
                      <th className="pb-3 text-left text-body-sm font-medium text-text-secondary">
                        Status
                      </th>
                      <th className="pb-3 text-right text-body-sm font-medium text-text-secondary">
                        Actions
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {users.map((user) => (
                      <tr key={user.id}>
                        <td className="py-4">
                          <div>
                            <p className="text-body font-medium text-text-primary">
                              {user.name}
                            </p>
                            <p className="text-body-sm text-text-secondary">
                              {user.email}
                            </p>
                          </div>
                        </td>
                        <td className="py-4">
                          <Badge
                            variant={user.role === 'Owner' ? 'info' : 'neutral'}
                          >
                            {user.role}
                          </Badge>
                        </td>
                        <td className="py-4">
                          <Badge variant="success">Active</Badge>
                        </td>
                        <td className="py-4 text-right">
                          {user.role !== 'Owner' && (
                            <Button variant="ghost" size="sm">
                              Edit
                            </Button>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
          )}

          {/* Phase 2: Business Rules */}
          {activeTab === 'business' && (
            <Card>
              <CardHeader
                title="Business Rules"
                subtitle="Configure operational policies"
              />
              <div className="mt-6 space-y-6">
                {/* Late Payment */}
                <div className="p-4 bg-sage-tint/50 rounded-lg">
                  <h3 className="text-body font-medium text-text-primary mb-4">
                    Payment Rules
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-body text-text-primary">Late Payment Grace Period</p>
                        <p className="text-body-sm text-text-secondary">
                          Days before payment is marked overdue
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          max="30"
                          value={businessRules.latePaymentGraceDays}
                          onChange={(e) =>
                            setBusinessRules({
                              ...businessRules,
                              latePaymentGraceDays: parseInt(e.target.value),
                            })
                          }
                          className="w-20 px-3 py-2 bg-white border border-border rounded-input text-body text-center focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                        <span className="text-body-sm text-text-secondary">days</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-body text-text-primary">Require Payment for Trial</p>
                        <p className="text-body-sm text-text-secondary">
                          Collect payment before trial class
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={businessRules.requirePaymentForTrial}
                          onChange={(e) =>
                            setBusinessRules({
                              ...businessRules,
                              requirePaymentForTrial: e.target.checked,
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-sage-soft rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Attendance Rules */}
                <div className="p-4 bg-sage-tint/50 rounded-lg">
                  <h3 className="text-body font-medium text-text-primary mb-4">
                    Attendance Rules
                  </h3>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-body text-text-primary">Attendance Cutoff</p>
                        <p className="text-body-sm text-text-secondary">
                          Minutes after class start to mark late
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          max="60"
                          value={businessRules.attendanceCutoffMinutes}
                          onChange={(e) =>
                            setBusinessRules({
                              ...businessRules,
                              attendanceCutoffMinutes: parseInt(e.target.value),
                            })
                          }
                          className="w-20 px-3 py-2 bg-white border border-border rounded-input text-body text-center focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                        <span className="text-body-sm text-text-secondary">mins</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-body text-text-primary">Auto-mark Absent After</p>
                        <p className="text-body-sm text-text-secondary">
                          Automatically mark absent if not checked in
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        <input
                          type="number"
                          min="0"
                          max="120"
                          value={businessRules.autoMarkAbsentAfterMinutes}
                          onChange={(e) =>
                            setBusinessRules({
                              ...businessRules,
                              autoMarkAbsentAfterMinutes: parseInt(e.target.value),
                            })
                          }
                          className="w-20 px-3 py-2 bg-white border border-border rounded-input text-body text-center focus:outline-none focus:ring-2 focus:ring-sage"
                        />
                        <span className="text-body-sm text-text-secondary">mins</span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-body text-text-primary">Allow Instructor Attendance</p>
                        <p className="text-body-sm text-text-secondary">
                          Let instructors mark client attendance
                        </p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={businessRules.allowInstructorAttendance}
                          onChange={(e) =>
                            setBusinessRules({
                              ...businessRules,
                              allowInstructorAttendance: e.target.checked,
                            })
                          }
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-sage-soft rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
                      </label>
                    </div>
                  </div>
                </div>

                {/* Membership Rules */}
                <div className="p-4 bg-sage-tint/50 rounded-lg">
                  <h3 className="text-body font-medium text-text-primary mb-4">
                    Membership Rules
                  </h3>
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body text-text-primary">Membership Grace Period</p>
                      <p className="text-body-sm text-text-secondary">
                        Days to attend after expiry before blocking
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min="0"
                        max="30"
                        value={businessRules.membershipGraceDays}
                        onChange={(e) =>
                          setBusinessRules({
                            ...businessRules,
                            membershipGraceDays: parseInt(e.target.value),
                          })
                        }
                        className="w-20 px-3 py-2 bg-white border border-border rounded-input text-body text-center focus:outline-none focus:ring-2 focus:ring-sage"
                      />
                      <span className="text-body-sm text-text-secondary">days</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4">
                  <Button variant="primary" icon={Save}>
                    Save Rules
                  </Button>
                </div>
              </div>
            </Card>
          )}

          {/* Phase 2: Class Types */}
          {activeTab === 'classes' && (
            <Card>
              <CardHeader
                title="Custom Class Types"
                subtitle="Define your studio's class categories"
                action={
                  <Button variant="secondary" size="sm">
                    Add Type
                  </Button>
                }
              />
              <div className="mt-6 space-y-4">
                {classTypes.map((type) => (
                  <div
                    key={type.id}
                    className="flex items-center justify-between p-4 border border-border rounded-lg"
                  >
                    <div className="flex items-center gap-4">
                      <div
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: type.color }}
                      />
                      <div>
                        <p className="text-body font-medium text-text-primary">
                          {type.name}
                        </p>
                        <p className="text-body-sm text-text-secondary">
                          {type.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        Edit
                      </Button>
                      <Button variant="ghost" size="sm" className="text-status-error">
                        Delete
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}

          {/* Phase 2: Export & Backup */}
          {activeTab === 'export' && (
            <div className="space-y-6">
              <Card>
                <CardHeader
                  title="Export Data"
                  subtitle="Download your studio data"
                />
                <div className="mt-6 space-y-4">
                  <div className="flex items-center justify-between p-4 bg-sage-tint/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-sage-deep" />
                      <div>
                        <p className="text-body font-medium text-text-primary">
                          Client Data
                        </p>
                        <p className="text-body-sm text-text-secondary">
                          All clients with contact info and membership details
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm">
                        CSV
                      </Button>
                      <Button variant="secondary" size="sm">
                        Excel
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-sage-tint/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-sage-deep" />
                      <div>
                        <p className="text-body font-medium text-text-primary">
                          Payment History
                        </p>
                        <p className="text-body-sm text-text-secondary">
                          All payment transactions with client details
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm">
                        CSV
                      </Button>
                      <Button variant="secondary" size="sm">
                        Excel
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between p-4 bg-sage-tint/50 rounded-lg">
                    <div className="flex items-center gap-3">
                      <FileText className="h-5 w-5 text-sage-deep" />
                      <div>
                        <p className="text-body font-medium text-text-primary">
                          Attendance Records
                        </p>
                        <p className="text-body-sm text-text-secondary">
                          Class attendance history
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="secondary" size="sm">
                        CSV
                      </Button>
                      <Button variant="secondary" size="sm">
                        Excel
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>

              <Card>
                <CardHeader
                  title="Backup & Restore"
                  subtitle="Manage your data backups"
                />
                <div className="mt-6 space-y-4">
                  <div className="flex items-start gap-3 p-4 bg-status-info/10 border border-status-info/30 rounded-lg">
                    <AlertTriangle className="h-5 w-5 text-status-info flex-shrink-0 mt-0.5" />
                    <div>
                      <p className="text-body font-medium text-text-primary">
                        Automatic Backups Enabled
                      </p>
                      <p className="text-body-sm text-text-secondary mt-1">
                        Your data is automatically backed up daily. Last backup: Jan 2, 2026, 3:00 AM
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-body text-text-primary">Manual Backup</p>
                      <p className="text-body-sm text-text-secondary">
                        Create a backup of all your data now
                      </p>
                    </div>
                    <Button variant="secondary" icon={Download}>
                      Create Backup
                    </Button>
                  </div>
                </div>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
