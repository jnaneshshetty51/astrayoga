'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  BarChart3,
  TrendingUp,
  TrendingDown,
  Users,
  Clock,
  Calendar,
  Star,
  AlertTriangle,
  ChevronRight,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock class performance data
const classPerformance = [
  {
    id: 1,
    name: 'Morning Flow',
    instructor: 'Priya Sharma',
    time: '6:00 AM',
    days: ['Mon', 'Wed', 'Fri'],
    avgOccupancy: 94,
    trend: 'up',
    trendValue: 5,
    capacity: 15,
    avgAttendance: 14,
    waitlistCount: 8,
    rating: 4.9,
    isPeak: true,
  },
  {
    id: 2,
    name: 'Power Yoga',
    instructor: 'Arjun Reddy',
    time: '7:30 AM',
    days: ['Tue', 'Thu', 'Sat'],
    avgOccupancy: 82,
    trend: 'up',
    trendValue: 3,
    capacity: 12,
    avgAttendance: 10,
    waitlistCount: 4,
    rating: 4.7,
    isPeak: false,
  },
  {
    id: 3,
    name: 'Gentle Stretch',
    instructor: 'Meera Singh',
    time: '10:00 AM',
    days: ['Mon', 'Wed', 'Fri'],
    avgOccupancy: 65,
    trend: 'stable',
    trendValue: 0,
    capacity: 15,
    avgAttendance: 10,
    waitlistCount: 0,
    rating: 4.5,
    isPeak: false,
  },
  {
    id: 4,
    name: 'Evening Yoga',
    instructor: 'Priya Sharma',
    time: '5:30 PM',
    days: ['Mon', 'Wed'],
    avgOccupancy: 88,
    trend: 'up',
    trendValue: 8,
    capacity: 15,
    avgAttendance: 13,
    waitlistCount: 3,
    rating: 4.8,
    isPeak: true,
  },
  {
    id: 5,
    name: 'Meditation',
    instructor: 'Vikram Joshi',
    time: '6:30 PM',
    days: ['Tue', 'Thu'],
    avgOccupancy: 54,
    trend: 'down',
    trendValue: -8,
    capacity: 12,
    avgAttendance: 6,
    waitlistCount: 0,
    rating: 4.3,
    isPeak: false,
  },
  {
    id: 6,
    name: 'Restorative',
    instructor: 'Meera Singh',
    time: '4:00 PM',
    days: ['Sat', 'Sun'],
    avgOccupancy: 72,
    trend: 'stable',
    trendValue: 2,
    capacity: 10,
    avgAttendance: 7,
    waitlistCount: 1,
    rating: 4.6,
    isPeak: false,
  },
]

// Summary stats
const summaryStats = {
  avgOccupancy: 76,
  peakClasses: 2,
  underperforming: 1,
  totalWaitlist: 16,
}

// Peak time analysis
const peakTimes = [
  { time: '6:00 AM', day: 'Weekdays', occupancy: 94, status: 'peak' },
  { time: '5:30 PM', day: 'Mon-Wed', occupancy: 88, status: 'peak' },
  { time: '8:00 AM', day: 'Saturday', occupancy: 85, status: 'high' },
  { time: '10:00 AM', day: 'Weekdays', occupancy: 65, status: 'moderate' },
  { time: '4:00 PM', day: 'Weekdays', occupancy: 54, status: 'low' },
]

export default function ClassPerformancePage() {
  const [sortBy, setSortBy] = useState<'occupancy' | 'waitlist' | 'rating'>('occupancy')
  const [filter, setFilter] = useState<'all' | 'peak' | 'underperforming'>('all')

  const sortedClasses = [...classPerformance]
    .filter((c) => {
      if (filter === 'peak') return c.isPeak
      if (filter === 'underperforming') return c.avgOccupancy < 60
      return true
    })
    .sort((a, b) => {
      if (sortBy === 'occupancy') return b.avgOccupancy - a.avgOccupancy
      if (sortBy === 'waitlist') return b.waitlistCount - a.waitlistCount
      return b.rating - a.rating
    })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/classes" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Class Performance</h1>
          <p className="text-body text-text-secondary mt-1">
            Analyze occupancy, waitlists, and peak times
          </p>
        </div>
        <Link href="/classes/waitlist">
          <Button variant="secondary">Manage Waitlist</Button>
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Avg. Occupancy</p>
              <p className="text-2xl font-semibold text-sage-deep">{summaryStats.avgOccupancy}%</p>
            </div>
            <BarChart3 className="h-8 w-8 text-sage" />
          </div>
        </Card>
        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-success">Peak Classes</p>
              <p className="text-2xl font-semibold text-status-success">{summaryStats.peakClasses}</p>
              <p className="text-body-sm text-text-secondary">90%+ occupancy</p>
            </div>
            <TrendingUp className="h-8 w-8 text-status-success" />
          </div>
        </Card>
        <Card className="bg-status-warning/5 border-status-warning/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-warning">On Waitlist</p>
              <p className="text-2xl font-semibold text-status-warning">{summaryStats.totalWaitlist}</p>
              <p className="text-body-sm text-text-secondary">Across all classes</p>
            </div>
            <Users className="h-8 w-8 text-status-warning" />
          </div>
        </Card>
        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-error">Underperforming</p>
              <p className="text-2xl font-semibold text-status-error">{summaryStats.underperforming}</p>
              <p className="text-body-sm text-text-secondary">&lt;60% occupancy</p>
            </div>
            <AlertTriangle className="h-8 w-8 text-status-error" />
          </div>
        </Card>
      </div>

      {/* Peak Times Analysis */}
      <Card>
        <CardHeader title="Peak vs Off-Peak Analysis" subtitle="Occupancy by time slot" />
        <div className="mt-4 grid grid-cols-1 md:grid-cols-5 gap-3">
          {peakTimes.map((slot, index) => (
            <div
              key={index}
              className={`p-4 rounded-lg text-center ${
                slot.status === 'peak' ? 'bg-status-success/10 border border-status-success/30' :
                slot.status === 'high' ? 'bg-sage-tint' :
                slot.status === 'moderate' ? 'bg-sand' : 'bg-status-warning/10'
              }`}
            >
              <p className="text-h3 text-text-primary">{slot.occupancy}%</p>
              <p className="text-body font-medium text-text-primary mt-1">{slot.time}</p>
              <p className="text-body-sm text-text-secondary">{slot.day}</p>
              <Badge
                variant={slot.status === 'peak' ? 'success' : slot.status === 'low' ? 'warning' : 'neutral'}
                size="sm"
                className="mt-2"
              >
                {slot.status}
              </Badge>
            </div>
          ))}
        </div>
      </Card>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {[
            { key: 'all', label: 'All Classes' },
            { key: 'peak', label: 'Peak Only' },
            { key: 'underperforming', label: 'Underperforming' },
          ].map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key as any)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                filter === f.key
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 bg-white border border-border rounded-button text-body-sm focus:outline-none focus:ring-2 focus:ring-sage"
        >
          <option value="occupancy">Sort by Occupancy</option>
          <option value="waitlist">Sort by Waitlist</option>
          <option value="rating">Sort by Rating</option>
        </select>
      </div>

      {/* Class Performance List */}
      <div className="space-y-4">
        {sortedClasses.map((cls) => (
          <Card key={cls.id} className="hover:shadow-card-hover transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-lg ${
                  cls.avgOccupancy >= 85 ? 'bg-status-success/10' :
                  cls.avgOccupancy >= 60 ? 'bg-sage-tint' : 'bg-status-warning/10'
                }`}>
                  <Calendar className={`h-6 w-6 ${
                    cls.avgOccupancy >= 85 ? 'text-status-success' :
                    cls.avgOccupancy >= 60 ? 'text-sage-deep' : 'text-status-warning'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{cls.name}</h3>
                    {cls.isPeak && <Badge variant="success" size="sm">Peak</Badge>}
                    {cls.avgOccupancy < 60 && <Badge variant="warning" size="sm">Low</Badge>}
                  </div>
                  <p className="text-body-sm text-text-secondary">
                    {cls.instructor} • {cls.time} • {cls.days.join(', ')}
                  </p>
                </div>
              </div>

              <div className="hidden md:flex items-center gap-8">
                {/* Occupancy */}
                <div className="text-center w-24">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-h3 text-text-primary">{cls.avgOccupancy}%</span>
                    {cls.trend === 'up' && <TrendingUp className="h-4 w-4 text-status-success" />}
                    {cls.trend === 'down' && <TrendingDown className="h-4 w-4 text-status-error" />}
                  </div>
                  <p className="text-body-sm text-text-secondary">Occupancy</p>
                  <div className="w-full h-1.5 bg-sage-tint rounded-full mt-1">
                    <div
                      className={`h-full rounded-full ${
                        cls.avgOccupancy >= 85 ? 'bg-status-success' :
                        cls.avgOccupancy >= 60 ? 'bg-sage' : 'bg-status-warning'
                      }`}
                      style={{ width: `${cls.avgOccupancy}%` }}
                    />
                  </div>
                </div>

                {/* Capacity */}
                <div className="text-center w-24">
                  <p className="text-h3 text-text-primary">{cls.avgAttendance}/{cls.capacity}</p>
                  <p className="text-body-sm text-text-secondary">Avg. Attend.</p>
                </div>

                {/* Waitlist */}
                <div className="text-center w-24">
                  <p className={`text-h3 ${cls.waitlistCount > 0 ? 'text-status-warning' : 'text-text-secondary'}`}>
                    {cls.waitlistCount}
                  </p>
                  <p className="text-body-sm text-text-secondary">Waitlist</p>
                </div>

                {/* Rating */}
                <div className="text-center w-24">
                  <div className="flex items-center justify-center gap-1">
                    <Star className="h-4 w-4 text-status-warning fill-status-warning" />
                    <span className="text-h3 text-text-primary">{cls.rating}</span>
                  </div>
                  <p className="text-body-sm text-text-secondary">Rating</p>
                </div>
              </div>

              <Link href={`/classes/${cls.id}`}>
                <ChevronRight className="h-5 w-5 text-text-disabled" />
              </Link>
            </div>
          </Card>
        ))}
      </div>

      {/* Recommendations */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <h3 className="text-body font-medium text-text-primary mb-3">💡 Optimization Suggestions</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 bg-white rounded-lg">
            <p className="text-body text-text-primary">Consider adding another Morning Flow session</p>
            <p className="text-body-sm text-text-secondary mt-1">
              High waitlist ({summaryStats.totalWaitlist} people) indicates demand
            </p>
          </div>
          <div className="p-4 bg-white rounded-lg">
            <p className="text-body text-text-primary">Review 4:00 PM Meditation slot</p>
            <p className="text-body-sm text-text-secondary mt-1">
              Low occupancy may need time change or promotion
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

