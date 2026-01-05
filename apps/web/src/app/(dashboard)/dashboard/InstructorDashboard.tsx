'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Calendar,
  Clock,
  Users,
  CheckCircle,
  IndianRupee,
  MapPin,
  TrendingUp,
  TrendingDown,
  Star,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Avatar, Button, StatCard } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { useInstructorDashboardStats } from '@/hooks/useInstructors'
import { useClasses } from '@/hooks/useClasses'
import { format } from 'date-fns'

export default function InstructorDashboard() {
  const { user } = useAuth()
  const today = new Date().toISOString().split('T')[0]

  const { data: stats, isLoading: statsLoading } = useInstructorDashboardStats()
  const { data: todaysClasses, isLoading: classesLoading } = useClasses({
    instructorId: user?.id,
    date: today
  })

  const [selectedClassId, setSelectedClassId] = useState<string | null>(null)

  const isLoading = statsLoading || classesLoading

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 text-sage animate-spin mb-4" />
        <p className="text-body text-text-secondary">Loading your dashboard...</p>
      </div>
    )
  }

  const dashboardStats = {
    todaysClassCount: stats?.todaysClassCount || 0,
    weeklyClassCount: stats?.weeklyClassCount || 0,
    weeklyEarnings: stats?.weeklyEarnings || 0,
    performance: stats?.performance || {
      rating: 0,
      totalReviews: 0,
      reliability: 0,
      popularity: 0,
    }
  }

  const classesList = Array.isArray(todaysClasses) ? todaysClasses : []

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-h1 text-text-primary">Welcome, {user?.name?.split(' ')[0]}</h1>
        <p className="text-body text-text-secondary mt-1">
          {format(new Date(), 'EEEE, MMMM d, yyyy')} · You have {dashboardStats.todaysClassCount} classes today
        </p>
      </div>

      {/* Today's Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Today's Classes"
          value={dashboardStats.todaysClassCount}
          subtitle="Scheduled for today"
          icon={Calendar}
        />
        <StatCard
          title="This Week"
          value={`${dashboardStats.weeklyClassCount} classes`}
          subtitle="Session summary"
          icon={Clock}
        />
        <StatCard
          title="Estimated Earnings"
          value={`₹${dashboardStats.weeklyEarnings.toLocaleString()}`}
          subtitle="This week's estimate"
          icon={IndianRupee}
          accent
        />
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Classes */}
        <div className="lg:col-span-2 space-y-6">
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader title="Today's Classes" subtitle={format(new Date(), 'MMMM d, yyyy')} />
            </div>
            <div className="divide-y divide-border">
              {classesList.length > 0 ? (
                classesList.map((cls) => (
                  <div
                    key={cls.id}
                    className={`p-5 transition-colors ${selectedClassId === cls.id ? 'bg-sage-tint/50' : 'hover:bg-sage-tint/30'
                      }`}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex items-start gap-4">
                        <div className="w-14 h-14 rounded-lg bg-sage-tint flex flex-col items-center justify-center">
                          <Clock className="h-6 w-6 text-sage-deep" />
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <h3 className="text-h3 text-text-primary">{cls.name}</h3>
                            <Badge variant={cls.status === 'COMPLETED' ? 'success' : 'info'}>
                              {cls.status}
                            </Badge>
                          </div>
                          <p className="text-body text-text-secondary mt-1">
                            {format(new Date(cls.startTime), 'h:mm a')} - {format(new Date(cls.endTime), 'h:mm a')}
                          </p>
                          <div className="flex items-center gap-4 mt-2 text-body-sm text-text-secondary">
                            <span className="flex items-center gap-1">
                              <MapPin className="h-4 w-4" />
                              {cls.location?.name || 'Main Studio'}
                            </span>
                            <span className="flex items-center gap-1">
                              <Users className="h-4 w-4" />
                              {cls._count?.bookings || 0}/{cls.capacity} enrolled
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <Link href={`/classes/${cls.id}`}>
                          <Button variant="secondary" size="sm">
                            View Details
                          </Button>
                        </Link>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-10 text-center">
                  <p className="text-body text-text-secondary">No classes scheduled for today.</p>
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Performance Indicators */}
          <Card className="bg-gradient-to-br from-sage-tint to-sand border-0">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-body font-medium text-text-primary">Your Performance</h3>
              <TrendingUp className="h-4 w-4 text-status-success" />
            </div>

            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center gap-1">
                <Star className="h-6 w-6 text-status-warning fill-status-warning" />
                <span className="text-2xl font-semibold text-text-primary">{dashboardStats.performance.rating}</span>
              </div>
              <span className="text-body-sm text-text-secondary">
                from {dashboardStats.performance.totalReviews} reviews
              </span>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm text-text-secondary">Reliability</span>
                  <span className="text-body-sm font-medium text-status-success">{dashboardStats.performance.reliability}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-full">
                  <div className="h-full bg-status-success rounded-full" style={{ width: `${dashboardStats.performance.reliability}%` }} />
                </div>
              </div>
              <div>
                <div className="flex items-center justify-between mb-1">
                  <span className="text-body-sm text-text-secondary">Popularity</span>
                  <span className="text-body-sm font-medium text-sage-deep">{dashboardStats.performance.popularity}%</span>
                </div>
                <div className="w-full h-2 bg-white rounded-full">
                  <div className="h-full bg-sage rounded-full" style={{ width: `${dashboardStats.performance.popularity}%` }} />
                </div>
              </div>
            </div>
          </Card>

          {/* Quick Payout Info */}
          <Card>
            <h3 className="text-body font-medium text-text-primary mb-4">Estimated Payout</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">This Week</span>
                <span className="text-body font-medium text-text-primary">₹{dashboardStats.weeklyEarnings.toLocaleString()}</span>
              </div>
              <p className="text-xs text-text-disabled mt-2">
                * Based on base rate of ₹500 per class. Final payout may vary.
              </p>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <Link href="/payouts">
                <Button variant="secondary" className="w-full" size="sm">
                  View Earnings
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}


