'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  XCircle,
  IndianRupee,
  ChevronLeft,
  ChevronRight,
  MapPin,
  TrendingUp,
  TrendingDown,
  Star,
  Activity,
} from 'lucide-react'
import { Card, CardHeader, Badge, Avatar, Button, StatCard } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'

// Today's Classes for Instructor
const todaysClasses = [
  {
    id: 1,
    name: 'Morning Flow',
    time: '6:00 AM - 7:00 AM',
    location: 'Main Studio - Room A',
    enrolled: 12,
    capacity: 15,
    status: 'completed',
    attendanceMarked: true,
    present: 11,
    absent: 1,
  },
  {
    id: 2,
    name: 'Meditation',
    time: '5:30 PM - 6:30 PM',
    location: 'Main Studio - Room B',
    enrolled: 8,
    capacity: 20,
    status: 'upcoming',
    attendanceMarked: false,
    present: 0,
    absent: 0,
  },
]

// Weekly Schedule
const weeklySchedule = [
  { day: 'Mon', date: '30', classes: 2, earnings: 1000 },
  { day: 'Tue', date: '31', classes: 0, earnings: 0 },
  { day: 'Wed', date: '1', classes: 2, earnings: 1000 },
  { day: 'Thu', date: '2', classes: 2, earnings: 1000, isToday: true },
  { day: 'Fri', date: '3', classes: 2, earnings: 1000 },
  { day: 'Sat', date: '4', classes: 1, earnings: 500 },
  { day: 'Sun', date: '5', classes: 0, earnings: 0 },
]

// Enrolled Students for Next Class
const enrolledStudents = [
  { id: 1, name: 'Arjun Reddy', status: null },
  { id: 2, name: 'Meera Singh', status: null },
  { id: 3, name: 'Vikram Joshi', status: null },
  { id: 4, name: 'Neha Kapoor', status: null },
  { id: 5, name: 'Aditya Kumar', status: null },
  { id: 6, name: 'Riya Sharma', status: null },
  { id: 7, name: 'Karan Mehta', status: null },
  { id: 8, name: 'Pooja Gupta', status: null },
]

// Phase 3: Performance Indicators
const performanceMetrics = {
  rating: 4.8,
  totalReviews: 96,
  reliability: 98,
  popularity: 85,
  trend: 'up' as const,
  trendValue: 5,
}

// Class popularity indicators
const classPopularity = [
  { name: 'Morning Flow', popularity: 94, trend: 'up', waitlist: 4 },
  { name: 'Meditation', popularity: 72, trend: 'stable', waitlist: 0 },
]

// Recent feedback (non-anonymous, simple)
const recentFeedback = [
  { id: 1, client: 'Neha G.', rating: 5, comment: 'Great energy in today\'s class!', date: '2 days ago' },
  { id: 2, client: 'Arjun R.', rating: 5, comment: 'Clear instructions, loved the session', date: '4 days ago' },
  { id: 3, client: 'Meera S.', rating: 4, comment: 'Good class, a bit fast paced', date: '1 week ago' },
]

export default function InstructorDashboard() {
  const { user } = useAuth()
  const [selectedClass, setSelectedClass] = useState(todaysClasses[1])
  const [attendance, setAttendance] = useState<Record<number, 'present' | 'absent'>>({})

  const weeklyEarnings = weeklySchedule.reduce((sum, d) => sum + d.earnings, 0)
  const weeklyClasses = weeklySchedule.reduce((sum, d) => sum + d.classes, 0)

  const handleMarkAttendance = (studentId: number, status: 'present' | 'absent') => {
    setAttendance((prev) => ({ ...prev, [studentId]: status }))
  }

  const handleSubmitAttendance = () => {
    // In real app, this would submit to API
    alert('Attendance submitted successfully!')
  }

  const markedCount = Object.keys(attendance).length
  const canSubmit = markedCount === enrolledStudents.length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Welcome, {user?.name?.split(' ')[0]}</h1>
        <p className="text-body text-text-secondary mt-1">
          Thursday, January 2, 2026 · You have {todaysClasses.length} classes today
        </p>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Today's Classes"
          value={todaysClasses.length}
          subtitle={`${todaysClasses.filter((c) => c.status === 'completed').length} completed`}
          icon={Calendar}
        />
        <StatCard
          title="This Week"
          value={`${weeklyClasses} classes`}
          subtitle="Mon - Sun"
          icon={Clock}
        />
        <StatCard
          title="Estimated Earnings"
          value={`₹${weeklyEarnings.toLocaleString()}`}
          subtitle="This week (₹500/class)"
          icon={IndianRupee}
          accent
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <div className="lg:col-span-2 space-y-6">
          {/* Class List */}
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader title="Today's Classes" subtitle="January 2, 2026" />
            </div>
            <div className="divide-y divide-border">
              {todaysClasses.map((cls) => (
                <div
                  key={cls.id}
                  className={`p-5 transition-colors ${
                    selectedClass?.id === cls.id ? 'bg-sage-tint/50' : 'hover:bg-sage-tint/30'
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-4">
                      <div
                        className={`w-14 h-14 rounded-lg flex flex-col items-center justify-center ${
                          cls.status === 'completed' ? 'bg-status-success/10' : 'bg-sage-tint'
                        }`}
                      >
                        {cls.status === 'completed' ? (
                          <CheckCircle className="h-6 w-6 text-status-success" />
                        ) : (
                          <Clock className="h-6 w-6 text-sage-deep" />
                        )}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <h3 className="text-h3 text-text-primary">{cls.name}</h3>
                          {cls.status === 'completed' ? (
                            <Badge variant="success">Completed</Badge>
                          ) : (
                            <Badge variant="info">Upcoming</Badge>
                          )}
                        </div>
                        <p className="text-body text-text-secondary mt-1">{cls.time}</p>
                        <div className="flex items-center gap-4 mt-2 text-body-sm text-text-secondary">
                          <span className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            {cls.location}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-4 w-4" />
                            {cls.enrolled}/{cls.capacity} enrolled
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {cls.status === 'completed' ? (
                        <div>
                          <p className="text-body-sm text-text-secondary">Attendance</p>
                          <p className="text-body font-medium">
                            <span className="text-status-success">{cls.present}P</span>
                            {' / '}
                            <span className="text-status-error">{cls.absent}A</span>
                          </p>
                        </div>
                      ) : (
                        <Button
                          variant="primary"
                          size="sm"
                          onClick={() => setSelectedClass(cls)}
                        >
                          Mark Attendance
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Mark Attendance Panel */}
          {selectedClass && selectedClass.status === 'upcoming' && (
            <Card>
              <CardHeader
                title={`Mark Attendance: ${selectedClass.name}`}
                subtitle={`${selectedClass.time} · ${enrolledStudents.length} students enrolled`}
              />
              <div className="mt-4 space-y-3">
                {enrolledStudents.map((student) => (
                  <div
                    key={student.id}
                    className={`flex items-center justify-between p-3 rounded-lg border transition-all ${
                      attendance[student.id]
                        ? attendance[student.id] === 'present'
                          ? 'border-status-success bg-status-success/5'
                          : 'border-status-error bg-status-error/5'
                        : 'border-border'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <Avatar name={student.name} size="sm" />
                      <span className="text-body text-text-primary">{student.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleMarkAttendance(student.id, 'present')}
                        className={`p-2 rounded-lg transition-all ${
                          attendance[student.id] === 'present'
                            ? 'bg-status-success text-white'
                            : 'bg-status-success/10 text-status-success hover:bg-status-success/20'
                        }`}
                      >
                        <CheckCircle className="h-5 w-5" />
                      </button>
                      <button
                        onClick={() => handleMarkAttendance(student.id, 'absent')}
                        className={`p-2 rounded-lg transition-all ${
                          attendance[student.id] === 'absent'
                            ? 'bg-status-error text-white'
                            : 'bg-status-error/10 text-status-error hover:bg-status-error/20'
                        }`}
                      >
                        <XCircle className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 flex items-center justify-between pt-4 border-t border-border">
                <p className="text-body-sm text-text-secondary">
                  {markedCount}/{enrolledStudents.length} marked
                </p>
                <Button
                  variant="primary"
                  disabled={!canSubmit}
                  onClick={handleSubmitAttendance}
                >
                  Submit Attendance
                </Button>
              </div>
            </Card>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Weekly Schedule */}
          <Card>
            <CardHeader title="This Week" subtitle="Your schedule" />
            <div className="mt-4 grid grid-cols-7 gap-1">
              {weeklySchedule.map((day) => (
                <div
                  key={day.day}
                  className={`text-center p-2 rounded-lg ${
                    day.isToday
                      ? 'bg-sage text-white'
                      : day.classes > 0
                      ? 'bg-sage-tint'
                      : 'bg-sand'
                  }`}
                >
                  <p className={`text-xs ${day.isToday ? 'text-white/80' : 'text-text-secondary'}`}>
                    {day.day}
                  </p>
                  <p className={`text-body font-medium ${day.isToday ? 'text-white' : 'text-text-primary'}`}>
                    {day.date}
                  </p>
                  {day.classes > 0 && (
                    <p className={`text-xs mt-1 ${day.isToday ? 'text-white/80' : 'text-sage-deep'}`}>
                      {day.classes}c
                    </p>
                  )}
                </div>
              ))}
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <div className="flex items-center justify-between text-body-sm">
                <span className="text-text-secondary">Total this week</span>
                <span className="font-medium text-text-primary">{weeklyClasses} classes</span>
              </div>
              <div className="flex items-center justify-between text-body-sm mt-2">
                <span className="text-text-secondary">Estimated earnings</span>
                <span className="font-medium text-sage-deep">₹{weeklyEarnings.toLocaleString()}</span>
              </div>
            </div>
          </Card>

          {/* Performance Indicators - Phase 3 */}
          <Card className="bg-gradient-to-br from-sage-tint to-sand border-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-body font-medium text-text-primary">Your Performance</h3>
              <div className="flex items-center gap-1">
                {performanceMetrics.trend === 'up' ? (
                  <TrendingUp className="h-4 w-4 text-status-success" />
                ) : (
                  <TrendingDown className="h-4 w-4 text-status-error" />
                )}
                <span className="text-body-sm text-status-success">
                  +{performanceMetrics.trendValue}%
                </span>
              </div>
            </div>
            
            {/* Rating */}
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                <Star className="h-6 w-6 text-status-warning fill-status-warning" />
                <span className="text-2xl font-semibold text-text-primary">{performanceMetrics.rating}</span>
              </div>
              <span className="text-body-sm text-text-secondary">
                from {performanceMetrics.totalReviews} reviews
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm text-text-secondary">Reliability</span>
                  <span className="text-body-sm font-medium text-status-success">{performanceMetrics.reliability}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-full">
                  <div className="h-full bg-status-success rounded-full" style={{ width: `${performanceMetrics.reliability}%` }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm text-text-secondary">Class Popularity</span>
                  <span className="text-body-sm font-medium text-sage-deep">{performanceMetrics.popularity}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-full">
                  <div className="h-full bg-sage rounded-full" style={{ width: `${performanceMetrics.popularity}%` }} />
                </div>
              </div>
            </div>
          </Card>

          {/* Class Popularity */}
          <Card>
            <CardHeader title="Class Popularity" subtitle="Your classes this week" />
            <div className="mt-4 space-y-3">
              {classPopularity.map((cls) => (
                <div key={cls.name} className="flex items-center justify-between p-3 bg-sage-tint/50 rounded-lg">
                  <div>
                    <p className="text-body font-medium text-text-primary">{cls.name}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className={`text-body-sm ${
                        cls.popularity >= 80 ? 'text-status-success' : 'text-text-secondary'
                      }`}>
                        {cls.popularity}% occupancy
                      </span>
                      {cls.waitlist > 0 && (
                        <Badge variant="warning" size="sm">{cls.waitlist} waitlist</Badge>
                      )}
                    </div>
                  </div>
                  {cls.trend === 'up' && <TrendingUp className="h-4 w-4 text-status-success" />}
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Stats */}
          <Card className="bg-white">
            <h3 className="text-body font-medium text-text-primary mb-4">This Month</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Classes Taught</span>
                <span className="text-body font-medium text-text-primary">48</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Attendance Rate</span>
                <span className="text-body font-medium text-sage-deep">98%</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Total Earnings</span>
                <span className="text-body font-medium text-terracotta">₹24,000</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <Link href="/payouts">
                <Button variant="secondary" className="w-full" size="sm">
                  View Earnings Details
                </Button>
              </Link>
            </div>
          </Card>

          {/* Recent Feedback */}
          <Card>
            <CardHeader title="Recent Feedback" />
            <div className="mt-4 space-y-3">
              {recentFeedback.map((feedback) => (
                <div key={feedback.id} className="p-3 bg-sand rounded-lg">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-body-sm font-medium text-text-primary">{feedback.client}</span>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3 w-3 ${
                            i < feedback.rating ? 'text-status-warning fill-status-warning' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-body-sm text-text-secondary">{feedback.comment}</p>
                  <p className="text-body-sm text-text-disabled mt-1">{feedback.date}</p>
                </div>
              ))}
            </div>
          </Card>

          {/* Attendance Reminder */}
          {todaysClasses.some((c) => c.status === 'upcoming' && !c.attendanceMarked) && (
            <Card className="bg-status-info/10 border border-status-info/30">
              <div className="flex items-start gap-3">
                <Clock className="h-5 w-5 text-status-info flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body font-medium text-text-primary">
                    Attendance Reminder
                  </p>
                  <p className="text-body-sm text-text-secondary mt-1">
                    Remember to mark attendance after your upcoming class
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  )
}

