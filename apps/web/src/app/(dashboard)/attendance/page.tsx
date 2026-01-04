'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Users,
  Clock,
  CheckCircle,
  XCircle,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Edit,
  BarChart3,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar, StatCard } from '@/components/ui'

// Daily Attendance Summary
const dailyAttendance = {
  date: 'January 2, 2026',
  totalClasses: 4,
  totalEnrolled: 41,
  totalPresent: 36,
  totalAbsent: 5,
  attendanceRate: 88,
}

// Class-wise Attendance
const classAttendance = [
  {
    id: 1,
    name: 'Morning Flow',
    time: '6:00 AM',
    instructor: 'Ananya Sharma',
    enrolled: 12,
    present: 11,
    absent: 1,
    rate: 92,
    status: 'completed',
  },
  {
    id: 2,
    name: 'Power Yoga',
    time: '8:30 AM',
    instructor: 'Rahul Verma',
    enrolled: 8,
    present: 7,
    absent: 1,
    rate: 88,
    status: 'completed',
  },
  {
    id: 3,
    name: 'Gentle Stretch',
    time: '10:00 AM',
    instructor: 'Priya Patel',
    enrolled: 15,
    present: 13,
    absent: 2,
    rate: 87,
    status: 'completed',
  },
  {
    id: 4,
    name: 'Meditation',
    time: '5:30 PM',
    instructor: 'Ananya Sharma',
    enrolled: 6,
    present: 5,
    absent: 1,
    rate: 83,
    status: 'upcoming',
  },
]

// Weekly Trends
const weeklyTrend = [
  { day: 'Mon', rate: 92, classes: 4 },
  { day: 'Tue', rate: 88, classes: 3 },
  { day: 'Wed', rate: 85, classes: 5 },
  { day: 'Thu', rate: 88, classes: 4 },
  { day: 'Fri', rate: 90, classes: 3 },
  { day: 'Sat', rate: 95, classes: 6 },
  { day: 'Sun', rate: 82, classes: 2 },
]

// Instructor Reliability
const instructorReliability = [
  {
    id: 1,
    name: 'Ananya Sharma',
    totalClasses: 48,
    present: 47,
    absent: 1,
    reliability: 98,
    trend: 'stable',
  },
  {
    id: 2,
    name: 'Rahul Verma',
    totalClasses: 32,
    present: 31,
    absent: 1,
    reliability: 97,
    trend: 'up',
  },
  {
    id: 3,
    name: 'Priya Patel',
    totalClasses: 20,
    present: 17,
    absent: 3,
    reliability: 85,
    trend: 'down',
    warning: true,
  },
]

// Recent Adjustments
const recentAdjustments = [
  {
    id: 1,
    client: 'Vikram Joshi',
    class: 'Morning Flow',
    date: 'Dec 30, 2025',
    from: 'Absent',
    to: 'Present',
    reason: 'System error - client was present',
    adjustedBy: 'Owner',
    timestamp: 'Jan 1, 2026 10:30 AM',
  },
  {
    id: 2,
    client: 'Neha Kapoor',
    class: 'Power Yoga',
    date: 'Dec 28, 2025',
    from: 'Present',
    to: 'Absent',
    reason: 'Wrong client marked',
    adjustedBy: 'Instructor',
    timestamp: 'Dec 28, 2025 2:15 PM',
  },
]

type Tab = 'daily' | 'trends' | 'instructors' | 'adjustments'

export default function AttendancePage() {
  const [activeTab, setActiveTab] = useState<Tab>('daily')
  const [selectedDate, setSelectedDate] = useState('2026-01-02')

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Attendance Overview</h1>
          <p className="text-body text-text-secondary mt-1">
            Track and manage class attendance
          </p>
        </div>
        <Link href="/attendance/adjust">
          <Button variant="secondary" icon={Edit}>
            Manual Adjustment
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="Today's Attendance"
          value={`${dailyAttendance.attendanceRate}%`}
          subtitle={`${dailyAttendance.totalPresent}/${dailyAttendance.totalEnrolled} present`}
          icon={Users}
        />
        <StatCard
          title="Classes Today"
          value={dailyAttendance.totalClasses}
          subtitle="3 completed, 1 upcoming"
          icon={Calendar}
        />
        <StatCard
          title="Weekly Average"
          value="89%"
          icon={BarChart3}
          trend={{ value: 3, label: 'vs last week' }}
        />
        <StatCard
          title="Instructor Reliability"
          value="93%"
          subtitle="This month"
          icon={CheckCircle}
        />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 bg-white rounded-card p-1 shadow-card w-fit">
        <button
          onClick={() => setActiveTab('daily')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'daily'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Daily Summary
        </button>
        <button
          onClick={() => setActiveTab('trends')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'trends'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Trends
        </button>
        <button
          onClick={() => setActiveTab('instructors')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'instructors'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Instructor Reliability
        </button>
        <button
          onClick={() => setActiveTab('adjustments')}
          className={`px-6 py-2.5 rounded-button text-body font-medium transition-all ${
            activeTab === 'adjustments'
              ? 'bg-sage text-white'
              : 'text-text-secondary hover:text-text-primary'
          }`}
        >
          Adjustments Log
        </button>
      </div>

      {/* Daily Summary Tab */}
      {activeTab === 'daily' && (
        <div className="space-y-6">
          {/* Date Selector */}
          <Card className="flex items-center justify-between">
            <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
              <ChevronLeft className="h-5 w-5 text-text-secondary" />
            </button>
            <div className="text-center">
              <h2 className="text-h3 text-text-primary">{dailyAttendance.date}</h2>
              <p className="text-body-sm text-text-secondary">Thursday</p>
            </div>
            <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
              <ChevronRight className="h-5 w-5 text-text-secondary" />
            </button>
          </Card>

          {/* Class-wise Breakdown */}
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader
                title="Class-wise Attendance"
                subtitle={`${dailyAttendance.totalClasses} classes`}
              />
            </div>
            <div className="divide-y divide-border">
              {classAttendance.map((cls, index) => (
                <div
                  key={cls.id}
                  className="p-5 flex items-center justify-between hover:bg-sage-tint/30 transition-colors animate-slide-up"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-lg bg-sage-tint flex flex-col items-center justify-center">
                      <span className="text-body-sm font-medium text-sage-deep">
                        {cls.rate}%
                      </span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-body font-medium text-text-primary">
                          {cls.name}
                        </h3>
                        {cls.status === 'upcoming' && (
                          <Badge variant="neutral">Upcoming</Badge>
                        )}
                      </div>
                      <p className="text-body-sm text-text-secondary mt-0.5">
                        {cls.time} · {cls.instructor}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-6">
                    <div className="flex items-center gap-4">
                      <div className="text-center">
                        <div className="flex items-center gap-1 text-sage-deep">
                          <CheckCircle className="h-4 w-4" />
                          <span className="text-body font-medium">{cls.present}</span>
                        </div>
                        <p className="text-body-sm text-text-secondary">Present</p>
                      </div>
                      <div className="text-center">
                        <div className="flex items-center gap-1 text-status-error">
                          <XCircle className="h-4 w-4" />
                          <span className="text-body font-medium">{cls.absent}</span>
                        </div>
                        <p className="text-body-sm text-text-secondary">Absent</p>
                      </div>
                    </div>
                    <Link href={`/classes/${cls.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Trends Tab */}
      {activeTab === 'trends' && (
        <div className="space-y-6">
          <Card>
            <CardHeader
              title="Weekly Attendance Trend"
              subtitle="Last 7 days"
            />
            <div className="mt-6">
              <div className="flex items-end justify-between gap-4 h-40">
                {weeklyTrend.map((day, index) => (
                  <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex flex-col items-center">
                      <span className={`text-body-sm font-medium mb-2 ${
                        day.rate >= 90 ? 'text-sage-deep' : day.rate >= 85 ? 'text-text-primary' : 'text-status-warning'
                      }`}>
                        {day.rate}%
                      </span>
                      <div
                        className={`w-full rounded-t-md transition-all ${
                          day.rate >= 90
                            ? 'bg-sage'
                            : day.rate >= 85
                            ? 'bg-status-info'
                            : 'bg-status-warning'
                        }`}
                        style={{ height: `${day.rate}px` }}
                      />
                    </div>
                    <div className="text-center">
                      <span className="text-body-sm text-text-secondary">{day.day}</span>
                      <p className="text-xs text-text-disabled">{day.classes} classes</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>

          {/* Class Performance */}
          <Card>
            <CardHeader title="Class Performance" subtitle="Average attendance rate" />
            <div className="mt-4 space-y-4">
              {[
                { name: 'Morning Flow', rate: 92, sessions: 24 },
                { name: 'Power Yoga', rate: 88, sessions: 20 },
                { name: 'Gentle Stretch', rate: 95, sessions: 24 },
                { name: 'Meditation', rate: 72, sessions: 24, warning: true },
              ].map((cls) => (
                <div key={cls.name} className="flex items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <div className="flex items-center gap-2">
                        <span className="text-body text-text-primary">{cls.name}</span>
                        {cls.warning && (
                          <AlertTriangle className="h-4 w-4 text-status-warning" />
                        )}
                      </div>
                      <span className={`text-body font-medium ${
                        cls.rate >= 85 ? 'text-sage-deep' : 'text-status-warning'
                      }`}>
                        {cls.rate}%
                      </span>
                    </div>
                    <div className="w-full h-2 bg-sage-tint rounded-full overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          cls.rate >= 85 ? 'bg-sage' : 'bg-status-warning'
                        }`}
                        style={{ width: `${cls.rate}%` }}
                      />
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {cls.sessions} sessions this month
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      )}

      {/* Instructor Reliability Tab */}
      {activeTab === 'instructors' && (
        <div className="space-y-4">
          {instructorReliability.map((instructor, index) => (
            <Card
              key={instructor.id}
              className={`animate-slide-up ${instructor.warning ? 'border-l-4 border-status-warning' : ''}`}
              style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Avatar name={instructor.name} size="lg" />
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-h3 text-text-primary">{instructor.name}</h3>
                      {instructor.warning && (
                        <Badge variant="warning">Needs Attention</Badge>
                      )}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {instructor.totalClasses} classes this month
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-8">
                  <div className="text-center">
                    <div className="flex items-center gap-1 text-sage-deep">
                      <CheckCircle className="h-4 w-4" />
                      <span className="text-body font-medium">{instructor.present}</span>
                    </div>
                    <p className="text-body-sm text-text-secondary">Present</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-1 text-status-error">
                      <XCircle className="h-4 w-4" />
                      <span className="text-body font-medium">{instructor.absent}</span>
                    </div>
                    <p className="text-body-sm text-text-secondary">Absent</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center gap-2">
                      <span className={`text-2xl font-semibold ${
                        instructor.reliability >= 90 ? 'text-sage-deep' : 'text-status-warning'
                      }`}>
                        {instructor.reliability}%
                      </span>
                      {instructor.trend === 'up' && (
                        <TrendingUp className="h-4 w-4 text-sage" />
                      )}
                      {instructor.trend === 'down' && (
                        <TrendingDown className="h-4 w-4 text-status-error" />
                      )}
                    </div>
                    <p className="text-body-sm text-text-secondary">Reliability</p>
                  </div>
                  <Link href={`/instructors/${instructor.id}`}>
                    <Button variant="ghost" size="sm">
                      View Profile
                    </Button>
                  </Link>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}

      {/* Adjustments Log Tab */}
      {activeTab === 'adjustments' && (
        <Card padding="none">
          <div className="p-5 border-b border-border flex items-center justify-between">
            <CardHeader
              title="Adjustment History"
              subtitle="Audit log of all attendance changes"
            />
            <Link href="/attendance/adjust">
              <Button variant="secondary" size="sm" icon={Edit}>
                New Adjustment
              </Button>
            </Link>
          </div>
          <div className="divide-y divide-border">
            {recentAdjustments.map((adjustment, index) => (
              <div
                key={adjustment.id}
                className="p-5 animate-slide-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <Avatar name={adjustment.client} size="sm" />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-body font-medium text-text-primary">
                          {adjustment.client}
                        </span>
                        <span className="text-body-sm text-text-secondary">
                          · {adjustment.class}
                        </span>
                      </div>
                      <p className="text-body-sm text-text-secondary mt-1">
                        {adjustment.date}
                      </p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="error" size="sm">{adjustment.from}</Badge>
                        <span className="text-text-secondary">→</span>
                        <Badge variant="success" size="sm">{adjustment.to}</Badge>
                      </div>
                      <p className="text-body-sm text-text-secondary mt-2 italic">
                        "{adjustment.reason}"
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm text-text-secondary">
                      Adjusted by {adjustment.adjustedBy}
                    </p>
                    <p className="text-body-sm text-text-disabled">
                      {adjustment.timestamp}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}
    </div>
  )
}

