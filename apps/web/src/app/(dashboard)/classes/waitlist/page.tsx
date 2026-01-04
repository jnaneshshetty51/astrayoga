'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Users,
  UserPlus,
  Clock,
  CheckCircle,
  XCircle,
  Bell,
  Phone,
  Mail,
  ChevronRight,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock waitlist data
const waitlistEntries = [
  {
    id: 1,
    clientName: 'Sanjay Kapoor',
    phone: '9876512345',
    class: 'Morning Flow',
    classTime: '6:00 AM, Mon',
    addedDate: '2026-01-01',
    position: 1,
    status: 'waiting',
    notified: false,
  },
  {
    id: 2,
    clientName: 'Neha Gupta',
    phone: '9876500008',
    class: 'Morning Flow',
    classTime: '6:00 AM, Wed',
    addedDate: '2026-01-02',
    position: 2,
    status: 'waiting',
    notified: false,
  },
  {
    id: 3,
    clientName: 'Amit Kumar',
    phone: '9876500010',
    class: 'Morning Flow',
    classTime: '6:00 AM, Fri',
    addedDate: '2025-12-28',
    position: 3,
    status: 'waiting',
    notified: true,
  },
  {
    id: 4,
    clientName: 'Riya Patel',
    phone: '9876500011',
    class: 'Evening Yoga',
    classTime: '5:30 PM, Mon',
    addedDate: '2026-01-01',
    position: 1,
    status: 'promoted',
    notified: true,
  },
  {
    id: 5,
    clientName: 'Vikram Singh',
    phone: '9876500012',
    class: 'Power Yoga',
    classTime: '7:30 AM, Tue',
    addedDate: '2025-12-30',
    position: 1,
    status: 'waiting',
    notified: false,
  },
]

// Class waitlist summary
const waitlistSummary = [
  { class: 'Morning Flow', count: 8, nextAvailable: 'Jan 10' },
  { class: 'Evening Yoga', count: 3, nextAvailable: 'Jan 5' },
  { class: 'Power Yoga', count: 4, nextAvailable: 'Jan 6' },
  { class: 'Restorative', count: 1, nextAvailable: 'Jan 4' },
]

export default function WaitlistPage() {
  const [selectedClass, setSelectedClass] = useState<string>('all')
  const [showPromoteModal, setShowPromoteModal] = useState<number | null>(null)

  const filteredEntries = waitlistEntries.filter(
    (e) => selectedClass === 'all' || e.class === selectedClass
  )

  const handlePromote = (id: number) => {
    // In a real app, this would call an API
    console.log('Promoting entry:', id)
    setShowPromoteModal(null)
  }

  const handleNotify = (id: number) => {
    // In a real app, this would send a notification
    console.log('Notifying entry:', id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/classes/performance" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Waitlist Management</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage class waitlists and promote clients
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {waitlistSummary.map((item) => (
          <Card
            key={item.class}
            className={`cursor-pointer transition-all ${
              selectedClass === item.class ? 'ring-2 ring-sage' : 'hover:shadow-card-hover'
            }`}
            onClick={() => setSelectedClass(selectedClass === item.class ? 'all' : item.class)}
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body font-medium text-text-primary">{item.class}</p>
                <p className="text-body-sm text-text-secondary mt-1">
                  Next available: {item.nextAvailable}
                </p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-semibold text-status-warning">{item.count}</p>
                <p className="text-body-sm text-text-secondary">waiting</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Bulk Actions */}
      <Card className="bg-sage-tint/50">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-body font-medium text-text-primary">Bulk Actions</h3>
            <p className="text-body-sm text-text-secondary">
              Notify all waitlisted clients or manage capacity
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="secondary" icon={Bell}>
              Notify All Waiting
            </Button>
            <Link href="/classes/new">
              <Button variant="primary" icon={UserPlus}>
                Add New Class
              </Button>
            </Link>
          </div>
        </div>
      </Card>

      {/* Filter */}
      <div className="flex items-center gap-2">
        <span className="text-body-sm text-text-secondary">Filter:</span>
        <button
          onClick={() => setSelectedClass('all')}
          className={`px-3 py-1.5 rounded-full text-body-sm font-medium transition-all ${
            selectedClass === 'all'
              ? 'bg-sage text-white'
              : 'bg-white text-text-secondary hover:bg-sage-tint'
          }`}
        >
          All Classes
        </button>
        {waitlistSummary.map((item) => (
          <button
            key={item.class}
            onClick={() => setSelectedClass(item.class)}
            className={`px-3 py-1.5 rounded-full text-body-sm font-medium transition-all ${
              selectedClass === item.class
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
            }`}
          >
            {item.class} ({item.count})
          </button>
        ))}
      </div>

      {/* Waitlist Entries */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader
            title="Waitlist Queue"
            subtitle={`${filteredEntries.length} entries`}
          />
        </div>
        <div className="divide-y divide-border">
          {filteredEntries.map((entry) => (
            <div key={entry.id} className="p-5 hover:bg-sage-tint/30 transition-colors">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center text-body font-semibold ${
                    entry.status === 'promoted' ? 'bg-status-success text-white' : 'bg-sage-tint text-sage-deep'
                  }`}>
                    {entry.status === 'promoted' ? <CheckCircle className="h-5 w-5" /> : `#${entry.position}`}
                  </div>
                  <Avatar name={entry.clientName} size="md" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{entry.clientName}</h3>
                      {entry.status === 'promoted' && (
                        <Badge variant="success" size="sm">Promoted</Badge>
                      )}
                      {entry.notified && entry.status !== 'promoted' && (
                        <Badge variant="info" size="sm">Notified</Badge>
                      )}
                    </div>
                    <p className="text-body-sm text-text-secondary">
                      {entry.class} • {entry.classTime}
                    </p>
                    <p className="text-body-sm text-text-disabled flex items-center gap-1 mt-1">
                      <Clock className="h-3.5 w-3.5" />
                      Added {entry.addedDate}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {entry.status === 'waiting' && (
                    <>
                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Bell}
                        onClick={() => handleNotify(entry.id)}
                        disabled={entry.notified}
                      >
                        {entry.notified ? 'Notified' : 'Notify'}
                      </Button>
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => setShowPromoteModal(entry.id)}
                      >
                        Promote
                      </Button>
                    </>
                  )}
                  {entry.status === 'promoted' && (
                    <span className="text-body-sm text-status-success flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" />
                      Added to class
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Promote Modal */}
      {showPromoteModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <Card className="w-full max-w-md mx-4">
            <CardHeader
              title="Promote to Class"
              action={
                <button
                  onClick={() => setShowPromoteModal(null)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              }
            />
            <div className="mt-4">
              <p className="text-body text-text-secondary">
                This will add the client to the class and send them a confirmation notification.
              </p>
              <div className="flex justify-end gap-3 mt-6">
                <Button variant="secondary" onClick={() => setShowPromoteModal(null)}>
                  Cancel
                </Button>
                <Button variant="primary" onClick={() => handlePromote(showPromoteModal)}>
                  Confirm Promotion
                </Button>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Auto-Waitlist Settings */}
      <Card>
        <CardHeader title="Auto-Waitlist Settings" />
        <div className="mt-4 space-y-4">
          <div className="flex items-center justify-between p-4 bg-sand rounded-lg">
            <div>
              <p className="text-body font-medium text-text-primary">Auto-add to waitlist</p>
              <p className="text-body-sm text-text-secondary">
                Automatically add clients when class is full
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" defaultChecked />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sage rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
            </label>
          </div>
          <div className="flex items-center justify-between p-4 bg-sand rounded-lg">
            <div>
              <p className="text-body font-medium text-text-primary">Auto-promote when spot opens</p>
              <p className="text-body-sm text-text-secondary">
                Automatically promote first person in queue
              </p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input type="checkbox" className="sr-only peer" />
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-sage rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-sage"></div>
            </label>
          </div>
        </div>
      </Card>
    </div>
  )
}

