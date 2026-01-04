'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Star,
  TrendingUp,
  TrendingDown,
  Calendar,
  Users,
  Clock,
  Award,
  MessageSquare,
  ChevronRight,
  BarChart3,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock instructor performance data
const instructorPerformance = [
  {
    id: 1,
    name: 'Priya Sharma',
    avatar: null,
    specializations: ['Vinyasa', 'Hatha'],
    avgRating: 4.9,
    totalReviews: 128,
    attendanceReliability: 98,
    classPopularity: 94,
    totalClasses: 24,
    clientRetention: 92,
    trend: 'up',
    badges: ['Top Rated', 'Consistent'],
  },
  {
    id: 2,
    name: 'Arjun Reddy',
    avatar: null,
    specializations: ['Power', 'Ashtanga'],
    avgRating: 4.7,
    totalReviews: 96,
    attendanceReliability: 95,
    classPopularity: 82,
    totalClasses: 18,
    clientRetention: 85,
    trend: 'up',
    badges: ['Rising Star'],
  },
  {
    id: 3,
    name: 'Meera Singh',
    avatar: null,
    specializations: ['Restorative', 'Yin'],
    avgRating: 4.5,
    totalReviews: 72,
    attendanceReliability: 100,
    classPopularity: 65,
    totalClasses: 16,
    clientRetention: 78,
    trend: 'stable',
    badges: ['Perfect Attendance'],
  },
  {
    id: 4,
    name: 'Vikram Joshi',
    avatar: null,
    specializations: ['Meditation', 'Pranayama'],
    avgRating: 4.3,
    totalReviews: 45,
    attendanceReliability: 88,
    classPopularity: 54,
    totalClasses: 12,
    clientRetention: 65,
    trend: 'down',
    badges: [],
  },
]

// Summary stats
const summaryStats = {
  avgRating: 4.6,
  avgReliability: 95,
  avgPopularity: 74,
  topPerformer: 'Priya Sharma',
}

// Recent feedback
const recentFeedback = [
  { id: 1, instructor: 'Priya Sharma', client: 'Neha G.', rating: 5, comment: 'Amazing morning class! Priya\'s instructions are so clear.', date: '2026-01-02' },
  { id: 2, instructor: 'Arjun Reddy', client: 'Sanjay K.', rating: 5, comment: 'Best power yoga session. Very energizing!', date: '2026-01-01' },
  { id: 3, instructor: 'Meera Singh', client: 'Riya P.', rating: 4, comment: 'Relaxing class, but started a bit late.', date: '2025-12-30' },
]

export default function InstructorPerformancePage() {
  const [sortBy, setSortBy] = useState<'rating' | 'reliability' | 'popularity'>('rating')

  const sortedInstructors = [...instructorPerformance].sort((a, b) => {
    if (sortBy === 'rating') return b.avgRating - a.avgRating
    if (sortBy === 'reliability') return b.attendanceReliability - a.attendanceReliability
    return b.classPopularity - a.classPopularity
  })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/instructors" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Instructor Performance</h1>
          <p className="text-body text-text-secondary mt-1">
            Track reliability, ratings, and class popularity
          </p>
        </div>
        <Link href="/instructors">
          <Button variant="secondary">Manage Instructors</Button>
        </Link>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-status-warning/5 border-status-warning/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Avg. Rating</p>
              <div className="flex items-center gap-1 mt-1">
                <Star className="h-5 w-5 text-status-warning fill-status-warning" />
                <span className="text-2xl font-semibold text-text-primary">{summaryStats.avgRating}</span>
              </div>
            </div>
            <Star className="h-8 w-8 text-status-warning/50" />
          </div>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Avg. Reliability</p>
          <p className="text-2xl font-semibold text-status-success">{summaryStats.avgReliability}%</p>
          <p className="text-body-sm text-text-secondary mt-1">Attendance rate</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Avg. Popularity</p>
          <p className="text-2xl font-semibold text-text-primary">{summaryStats.avgPopularity}%</p>
          <p className="text-body-sm text-text-secondary mt-1">Class occupancy</p>
        </Card>
        <Card className="bg-gradient-to-br from-sage-tint to-sage-soft">
          <p className="text-body-sm text-text-secondary">Top Performer</p>
          <p className="text-xl font-semibold text-sage-deep">{summaryStats.topPerformer}</p>
          <div className="flex items-center gap-1 mt-1">
            <Award className="h-4 w-4 text-sage-deep" />
            <span className="text-body-sm text-sage-deep">This month</span>
          </div>
        </Card>
      </div>

      {/* Sort Options */}
      <div className="flex items-center gap-4">
        <span className="text-body-sm text-text-secondary">Sort by:</span>
        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value as any)}
          className="px-4 py-2 bg-white border border-border rounded-button text-body-sm focus:outline-none focus:ring-2 focus:ring-sage"
        >
          <option value="rating">Rating</option>
          <option value="reliability">Reliability</option>
          <option value="popularity">Popularity</option>
        </select>
      </div>

      {/* Instructor Cards */}
      <div className="space-y-4">
        {sortedInstructors.map((instructor, index) => (
          <Card key={instructor.id} className="hover:shadow-card-hover transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className="relative">
                  <Avatar name={instructor.name} size="lg" />
                  {index === 0 && (
                    <div className="absolute -top-1 -right-1 w-6 h-6 bg-status-warning rounded-full flex items-center justify-center">
                      <Award className="h-3.5 w-3.5 text-white" />
                    </div>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{instructor.name}</h3>
                    {instructor.trend === 'up' && (
                      <TrendingUp className="h-4 w-4 text-status-success" />
                    )}
                    {instructor.trend === 'down' && (
                      <TrendingDown className="h-4 w-4 text-status-error" />
                    )}
                  </div>
                  <p className="text-body-sm text-text-secondary">
                    {instructor.specializations.join(' • ')}
                  </p>
                  <div className="flex items-center gap-2 mt-2">
                    {instructor.badges.map((badge) => (
                      <Badge key={badge} variant="success" size="sm">
                        {badge}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>

              <Link href={`/instructors/${instructor.id}`}>
                <ChevronRight className="h-5 w-5 text-text-disabled" />
              </Link>
            </div>

            {/* Performance Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t border-border">
              <div className="text-center">
                <div className="flex items-center justify-center gap-1">
                  <Star className="h-4 w-4 text-status-warning fill-status-warning" />
                  <span className="text-h3 text-text-primary">{instructor.avgRating}</span>
                </div>
                <p className="text-body-sm text-text-secondary">Rating</p>
                <p className="text-body-sm text-text-disabled">{instructor.totalReviews} reviews</p>
              </div>

              <div className="text-center">
                <p className={`text-h3 ${
                  instructor.attendanceReliability >= 95 ? 'text-status-success' :
                  instructor.attendanceReliability >= 85 ? 'text-status-warning' : 'text-status-error'
                }`}>
                  {instructor.attendanceReliability}%
                </p>
                <p className="text-body-sm text-text-secondary">Reliability</p>
              </div>

              <div className="text-center">
                <p className={`text-h3 ${
                  instructor.classPopularity >= 80 ? 'text-status-success' :
                  instructor.classPopularity >= 60 ? 'text-status-warning' : 'text-status-error'
                }`}>
                  {instructor.classPopularity}%
                </p>
                <p className="text-body-sm text-text-secondary">Popularity</p>
              </div>

              <div className="text-center">
                <p className="text-h3 text-text-primary">{instructor.totalClasses}</p>
                <p className="text-body-sm text-text-secondary">Classes/month</p>
              </div>

              <div className="text-center">
                <p className={`text-h3 ${
                  instructor.clientRetention >= 85 ? 'text-status-success' : 'text-status-warning'
                }`}>
                  {instructor.clientRetention}%
                </p>
                <p className="text-body-sm text-text-secondary">Retention</p>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {/* Recent Feedback */}
      <Card>
        <CardHeader
          title="Recent Client Feedback"
          icon={<MessageSquare className="h-5 w-5 text-sage-deep" />}
          action={
            <Link href="/instructors">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          }
        />
        <div className="mt-4 space-y-4">
          {recentFeedback.map((feedback) => (
            <div key={feedback.id} className="p-4 bg-sand rounded-lg">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-body font-medium text-text-primary">{feedback.instructor}</span>
                    <div className="flex items-center gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <Star
                          key={i}
                          className={`h-3.5 w-3.5 ${
                            i < feedback.rating ? 'text-status-warning fill-status-warning' : 'text-gray-300'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">{feedback.comment}</p>
                </div>
                <div className="text-right">
                  <p className="text-body-sm text-text-secondary">{feedback.client}</p>
                  <p className="text-body-sm text-text-disabled">{feedback.date}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}

