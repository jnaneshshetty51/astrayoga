'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useParams } from 'next/navigation'
import {
  ArrowLeft,
  Edit,
  Phone,
  Mail,
  Calendar,
  Clock,
  IndianRupee,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  Star,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar, StatCard } from '@/components/ui'

// Mock instructor data
const instructor = {
  id: 1,
  name: 'Ananya Sharma',
  phone: '+91 98765 43210',
  email: 'ananya@astrayoga.com',
  status: 'active',
  joinedDate: 'January 15, 2025',
  specializations: ['Vinyasa', 'Meditation', 'Pranayama'],
  bio: 'Certified yoga instructor with 8 years of experience. Specializes in Vinyasa flow and meditation practices.',
  reliability: 98,
  totalClasses: 480,
  thisMonth: {
    classes: 48,
    attendance: 47,
    absent: 1,
    earnings: 24000,
  },
}

// Weekly Schedule
const weeklySchedule = [
  { day: 'Monday', classes: [
    { time: '6:00 AM', name: 'Morning Flow', enrolled: 12, capacity: 15 },
    { time: '5:30 PM', name: 'Meditation', enrolled: 8, capacity: 20 },
  ]},
  { day: 'Tuesday', classes: [] },
  { day: 'Wednesday', classes: [
    { time: '6:00 AM', name: 'Morning Flow', enrolled: 14, capacity: 15 },
    { time: '5:30 PM', name: 'Meditation', enrolled: 10, capacity: 20 },
  ]},
  { day: 'Thursday', classes: [] },
  { day: 'Friday', classes: [
    { time: '6:00 AM', name: 'Morning Flow', enrolled: 11, capacity: 15 },
    { time: '5:30 PM', name: 'Meditation', enrolled: 6, capacity: 20 },
  ]},
  { day: 'Saturday', classes: [
    { time: '8:00 AM', name: 'Weekend Flow', enrolled: 18, capacity: 20 },
  ]},
  { day: 'Sunday', classes: [] },
]

// Payout History
const payoutHistory = [
  { month: 'December 2025', classes: 48, amount: 24000, status: 'paid', paidOn: 'Jan 1, 2026' },
  { month: 'November 2025', classes: 44, amount: 22000, status: 'paid', paidOn: 'Dec 1, 2025' },
  { month: 'October 2025', classes: 46, amount: 23000, status: 'paid', paidOn: 'Nov 1, 2025' },
]

// Attendance Record
const attendanceRecord = [
  { date: 'Jan 2', class: 'Morning Flow', status: 'present' },
  { date: 'Jan 1', class: 'Meditation', status: 'present' },
  { date: 'Dec 30', class: 'Morning Flow', status: 'absent', reason: 'Personal emergency' },
  { date: 'Dec 29', class: 'Weekend Flow', status: 'present' },
  { date: 'Dec 28', class: 'Morning Flow', status: 'present' },
]

type Tab = 'schedule' | 'payouts' | 'attendance'

export default function InstructorDetailPage() {
  const params = useParams()
  const [activeTab, setActiveTab] = useState<Tab>('schedule')

  const weeklyEarnings = weeklySchedule.reduce(
    (sum, day) => sum + day.classes.length * 500,
    0
  )

  return (
    <div className="space-y-6">
      {/* Back Link */}
      <Link
        href="/instructors"
        className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Instructors
      </Link>

      {/* Profile Header */}
      <Card>
        <div className="flex items-start justify-between">
          <div className="flex items-start gap-6">
            <Avatar name={instructor.name} size="lg" />
            <div>
              <div className="flex items-center gap-3">
                <h1 className="text-h1 text-text-primary">{instructor.name}</h1>
                <Badge variant={instructor.status === 'active' ? 'success' : 'neutral'}>
                  {instructor.status}
                </Badge>
              </div>
              <div className="flex items-center gap-4 mt-2 text-body-sm text-text-secondary">
                <span className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {instructor.phone}
                </span>
                <span className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  {instructor.email}
                </span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {instructor.specializations.map((spec) => (
                  <span
                    key={spec}
                    className="px-2.5 py-1 bg-sage-tint text-sage-deep text-body-sm rounded-full"
                  >
                    {spec}
                  </span>
                ))}
              </div>
              <p className="text-body text-text-secondary mt-3 max-w-xl">
                {instructor.bio}
              </p>
            </div>
          </div>
          <Link href={`/instructors/${params.id}/edit`}>
            <Button variant="secondary" icon={Edit}>
              Edit Profile
            </Button>
          </Link>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-center gap-2 mb-2">
            <Star className="h-5 w-5 text-sage-deep" />
            <span className="text-body-sm text-text-secondary">Reliability Score</span>
          </div>
          <p className="text-3xl font-semibold text-sage-deep">{instructor.reliability}%</p>
          <p className="text-body-sm text-text-secondary mt-1">
            {instructor.thisMonth.attendance}/{instructor.thisMonth.classes} classes attended
          </p>
        </Card>
        <StatCard
          title="Classes This Month"
          value={instructor.thisMonth.classes}
          icon={Calendar}
        />
        <StatCard
          title="Total Classes"
          value={instructor.totalClasses}
          subtitle={`Since ${instructor.joinedDate}`}
          icon={Clock}
        />
        <StatCard
          title="This Month's Earnings"
          value={`₹${instructor.thisMonth.earnings.toLocaleString()}`}
          icon={IndianRupee}
          accent
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-card p-1 shadow-card w-fit">
        <button
          onClick={() => setActiveTab('schedule')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'schedule'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Weekly Schedule
        </button>
        <button
          onClick={() => setActiveTab('payouts')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'payouts'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Payout History
        </button>
        <button
          onClick={() => setActiveTab('attendance')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'attendance'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Attendance Record
        </button>
      </div>

      {/* Schedule Tab */}
      {activeTab === 'schedule' && (
        <div className="space-y-6">
          {/* Week Navigation */}
          <Card className="flex items-center justify-between">
            <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
              <ChevronLeft className="h-5 w-5 text-text-secondary" />
            </button>
            <div className="text-center">
              <h2 className="text-h3 text-text-primary">This Week</h2>
              <p className="text-body-sm text-text-secondary">
                Jan 1 - Jan 7, 2026 · {weeklySchedule.reduce((sum, d) => sum + d.classes.length, 0)} classes
              </p>
            </div>
            <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
              <ChevronRight className="h-5 w-5 text-text-secondary" />
            </button>
          </Card>

          {/* Estimated Earnings */}
          <Card className="bg-terracotta/10 border-0">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-body-sm text-text-secondary">Estimated Weekly Earnings</p>
                <p className="text-2xl font-semibold text-terracotta">
                  ₹{weeklyEarnings.toLocaleString()}
                </p>
              </div>
              <p className="text-body-sm text-text-secondary">
                {weeklySchedule.reduce((sum, d) => sum + d.classes.length, 0)} classes × ₹500/class
              </p>
            </div>
          </Card>

          {/* Schedule Grid */}
          <div className="grid grid-cols-7 gap-4">
            {weeklySchedule.map((day, index) => (
              <Card
                key={day.day}
                className={`min-h-[200px] ${day.classes.length === 0 ? 'bg-sand' : ''}`}
                padding="sm"
              >
                <p className={`text-body-sm font-medium mb-3 ${
                  index === new Date().getDay() - 1
                    ? 'text-sage-deep'
                    : 'text-text-secondary'
                }`}>
                  {day.day}
                </p>
                {day.classes.length > 0 ? (
                  <div className="space-y-2">
                    {day.classes.map((cls, i) => (
                      <div
                        key={i}
                        className="p-2 bg-sage-tint rounded text-center"
                      >
                        <p className="text-body-sm font-medium text-sage-deep">
                          {cls.time}
                        </p>
                        <p className="text-xs text-text-secondary truncate">
                          {cls.name}
                        </p>
                        <p className="text-xs text-text-disabled">
                          {cls.enrolled}/{cls.capacity}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-body-sm text-text-disabled text-center mt-8">
                    No classes
                  </p>
                )}
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Payouts Tab */}
      {activeTab === 'payouts' && (
        <Card padding="none">
          <div className="p-5 border-b border-border">
            <CardHeader
              title="Payout History"
              subtitle="Historical earnings summary"
            />
          </div>
          <div className="divide-y divide-border">
            {payoutHistory.map((payout, index) => (
              <div
                key={payout.month}
                className="p-5 flex items-center justify-between hover:bg-sage-tint/30 transition-colors"
              >
                <div>
                  <h3 className="text-body font-medium text-text-primary">
                    {payout.month}
                  </h3>
                  <p className="text-body-sm text-text-secondary">
                    {payout.classes} classes conducted
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  <p className="text-financial text-text-primary">
                    ₹{payout.amount.toLocaleString()}
                  </p>
                  <div className="text-right">
                    <Badge variant="success">Paid</Badge>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {payout.paidOn}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Attendance Tab */}
      {activeTab === 'attendance' && (
        <Card padding="none">
          <div className="p-5 border-b border-border">
            <CardHeader
              title="Attendance Record"
              subtitle="Recent class attendance"
            />
          </div>
          <div className="divide-y divide-border">
            {attendanceRecord.map((record, index) => (
              <div
                key={index}
                className={`p-5 flex items-center justify-between ${
                  record.status === 'absent' ? 'bg-status-error/5' : ''
                }`}
              >
                <div className="flex items-center gap-4">
                  {record.status === 'present' ? (
                    <div className="w-10 h-10 rounded-full bg-status-success/20 flex items-center justify-center">
                      <CheckCircle className="h-5 w-5 text-status-success" />
                    </div>
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-status-error/20 flex items-center justify-center">
                      <XCircle className="h-5 w-5 text-status-error" />
                    </div>
                  )}
                  <div>
                    <p className="text-body font-medium text-text-primary">
                      {record.class}
                    </p>
                    <p className="text-body-sm text-text-secondary">{record.date}</p>
                  </div>
                </div>
                <div className="text-right">
                  <Badge variant={record.status === 'present' ? 'success' : 'error'}>
                    {record.status}
                  </Badge>
                  {record.reason && (
                    <p className="text-body-sm text-text-secondary mt-1 italic">
                      {record.reason}
                    </p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

