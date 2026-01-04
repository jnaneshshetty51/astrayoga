'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  ArrowLeft,
  Edit,
  Trash2,
  Clock,
  Users,
  Calendar,
  MapPin,
  CheckCircle,
  XCircle,
  UserPlus,
  MoreVertical,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar } from '@/components/ui'

// Mock data for a single class
const classData = {
  id: 1,
  name: 'Morning Flow',
  description:
    'A gentle yet invigorating practice to start your day. This class focuses on breath-synchronized movement, building heat gradually while maintaining mindfulness.',
  time: '6:00 AM - 7:00 AM',
  instructor: {
    name: 'Ananya Sharma',
    phone: '+91 98765 43210',
    image: null,
  },
  enrolled: 12,
  capacity: 15,
  status: 'active',
  days: ['Mon', 'Wed', 'Fri'],
  type: 'Vinyasa',
  location: 'Main Studio - Room A',
  duration: 60,
  level: 'All Levels',
}

const enrolledClients = [
  { id: 1, name: 'Arjun Reddy', status: 'confirmed', attendance: 'present' },
  { id: 2, name: 'Meera Singh', status: 'confirmed', attendance: 'present' },
  { id: 3, name: 'Vikram Joshi', status: 'confirmed', attendance: 'absent' },
  { id: 4, name: 'Neha Kapoor', status: 'confirmed', attendance: 'present' },
  { id: 5, name: 'Aditya Kumar', status: 'waitlist', attendance: null },
  { id: 6, name: 'Riya Sharma', status: 'confirmed', attendance: 'present' },
  { id: 7, name: 'Karan Mehta', status: 'confirmed', attendance: 'present' },
  { id: 8, name: 'Pooja Gupta', status: 'confirmed', attendance: null },
]

const upcomingSessions = [
  { date: 'Today', time: '6:00 AM', enrolled: 12, status: 'upcoming' },
  { date: 'Wed, Jan 4', time: '6:00 AM', enrolled: 10, status: 'scheduled' },
  { date: 'Fri, Jan 6', time: '6:00 AM', enrolled: 8, status: 'scheduled' },
  { date: 'Mon, Jan 9', time: '6:00 AM', enrolled: 5, status: 'scheduled' },
]

export default function ClassDetailPage() {
  const params = useParams()
  const [activeTab, setActiveTab] = useState<'enrolled' | 'sessions'>('enrolled')

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/classes"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Classes
      </Link>

      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-h1 text-text-primary">{classData.name}</h1>
            <Badge variant="success">Active</Badge>
            <Badge variant="neutral">{classData.type}</Badge>
          </div>
          <p className="text-body text-text-secondary mt-2 max-w-2xl">
            {classData.description}
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href={`/classes/${params.id}/edit`}>
            <Button variant="secondary" icon={Edit}>
              Edit Class
            </Button>
          </Link>
          <Button variant="ghost" className="text-status-error hover:bg-status-error/10">
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sage-tint rounded-lg">
            <Clock className="h-5 w-5 text-sage-deep" />
          </div>
          <div>
            <p className="text-body-sm text-text-secondary">Time</p>
            <p className="text-body font-medium text-text-primary">{classData.time}</p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sage-tint rounded-lg">
            <Users className="h-5 w-5 text-sage-deep" />
          </div>
          <div>
            <p className="text-body-sm text-text-secondary">Capacity</p>
            <p className="text-body font-medium text-text-primary">
              {classData.enrolled}/{classData.capacity} enrolled
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sage-tint rounded-lg">
            <Calendar className="h-5 w-5 text-sage-deep" />
          </div>
          <div>
            <p className="text-body-sm text-text-secondary">Schedule</p>
            <p className="text-body font-medium text-text-primary">
              {classData.days.join(', ')}
            </p>
          </div>
        </Card>

        <Card className="flex items-center gap-4">
          <div className="p-3 bg-sage-tint rounded-lg">
            <MapPin className="h-5 w-5 text-sage-deep" />
          </div>
          <div>
            <p className="text-body-sm text-text-secondary">Location</p>
            <p className="text-body font-medium text-text-primary">{classData.location}</p>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Tabs */}
        <div className="lg:col-span-2">
          <Card padding="none">
            {/* Tab Header */}
            <div className="flex border-b border-border">
              <button
                onClick={() => setActiveTab('enrolled')}
                className={`flex-1 py-4 text-body font-medium transition-colors ${
                  activeTab === 'enrolled'
                    ? 'text-sage-deep border-b-2 border-sage'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Enrolled Clients ({enrolledClients.filter((c) => c.status === 'confirmed').length})
              </button>
              <button
                onClick={() => setActiveTab('sessions')}
                className={`flex-1 py-4 text-body font-medium transition-colors ${
                  activeTab === 'sessions'
                    ? 'text-sage-deep border-b-2 border-sage'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                Upcoming Sessions ({upcomingSessions.length})
              </button>
            </div>

            {/* Tab Content */}
            <div className="p-5">
              {activeTab === 'enrolled' && (
                <div className="space-y-1">
                  {/* Actions */}
                  <div className="flex justify-between items-center mb-4">
                    <p className="text-body-sm text-text-secondary">
                      {enrolledClients.filter((c) => c.attendance === 'present').length} present today
                    </p>
                    <Button variant="secondary" size="sm" icon={UserPlus}>
                      Add Client
                    </Button>
                  </div>

                  {/* Client List */}
                  <div className="divide-y divide-border">
                    {enrolledClients.map((client) => (
                      <div
                        key={client.id}
                        className="flex items-center justify-between py-3"
                      >
                        <div className="flex items-center gap-3">
                          <Avatar name={client.name} size="sm" />
                          <div>
                            <p className="text-body text-text-primary">{client.name}</p>
                            {client.status === 'waitlist' && (
                              <Badge variant="warning" size="sm">
                                Waitlist
                              </Badge>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          {client.attendance === 'present' && (
                            <span className="flex items-center gap-1 text-body-sm text-status-success">
                              <CheckCircle className="h-4 w-4" />
                              Present
                            </span>
                          )}
                          {client.attendance === 'absent' && (
                            <span className="flex items-center gap-1 text-body-sm text-status-error">
                              <XCircle className="h-4 w-4" />
                              Absent
                            </span>
                          )}
                          {client.attendance === null && client.status === 'confirmed' && (
                            <div className="flex gap-2">
                              <button className="p-1.5 bg-status-success/10 text-status-success rounded hover:bg-status-success/20 transition-colors">
                                <CheckCircle className="h-4 w-4" />
                              </button>
                              <button className="p-1.5 bg-status-error/10 text-status-error rounded hover:bg-status-error/20 transition-colors">
                                <XCircle className="h-4 w-4" />
                              </button>
                            </div>
                          )}
                          <button className="p-1.5 hover:bg-sage-tint rounded transition-colors">
                            <MoreVertical className="h-4 w-4 text-text-secondary" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'sessions' && (
                <div className="divide-y divide-border">
                  {upcomingSessions.map((session, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between py-4"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-16 h-16 bg-sage-tint rounded-lg flex flex-col items-center justify-center">
                          <p className="text-body-sm font-medium text-sage-deep">
                            {session.date === 'Today' ? 'TODAY' : session.date.split(',')[0]}
                          </p>
                          <p className="text-h3 text-sage-deep">
                            {session.date === 'Today' ? '' : session.date.split(' ')[1]}
                          </p>
                        </div>
                        <div>
                          <p className="text-body font-medium text-text-primary">
                            {session.date}
                          </p>
                          <p className="text-body-sm text-text-secondary">
                            {session.time} · {session.enrolled} enrolled
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        {session.status === 'upcoming' ? (
                          <Badge variant="success">Upcoming</Badge>
                        ) : (
                          <Badge variant="neutral">Scheduled</Badge>
                        )}
                        <Button variant="ghost" size="sm">
                          View
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column - Instructor & Details */}
        <div className="space-y-6">
          {/* Instructor Card */}
          <Card>
            <CardHeader title="Instructor" />
            <div className="flex items-center gap-4">
              <Avatar name={classData.instructor.name} size="lg" />
              <div>
                <p className="text-body font-medium text-text-primary">
                  {classData.instructor.name}
                </p>
                <p className="text-body-sm text-text-secondary">
                  {classData.instructor.phone}
                </p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <Link href="/instructors/1">
                <Button variant="ghost" size="sm" className="w-full">
                  View Profile
                </Button>
              </Link>
            </div>
          </Card>

          {/* Class Details */}
          <Card>
            <CardHeader title="Class Details" />
            <div className="space-y-4">
              <div className="flex justify-between">
                <span className="text-body-sm text-text-secondary">Duration</span>
                <span className="text-body text-text-primary">
                  {classData.duration} minutes
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-body-sm text-text-secondary">Level</span>
                <span className="text-body text-text-primary">{classData.level}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body-sm text-text-secondary">Type</span>
                <span className="text-body text-text-primary">{classData.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-body-sm text-text-secondary">Location</span>
                <span className="text-body text-text-primary">{classData.location}</span>
              </div>
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-sage-tint border-0">
            <h4 className="text-body font-medium text-text-primary mb-4">
              This Month
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-2xl font-semibold text-sage-deep">24</p>
                <p className="text-body-sm text-text-secondary">Sessions</p>
              </div>
              <div>
                <p className="text-2xl font-semibold text-sage-deep">92%</p>
                <p className="text-body-sm text-text-secondary">Attendance</p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

