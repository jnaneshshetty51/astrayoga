'use client'

import { useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CheckCircle,
  XCircle,
  Calendar,
  TrendingUp,
  Award,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, SkeletonCard, Skeleton } from '@/components/ui'
import { useAttendanceHistory, useAttendanceStats } from '@/hooks/useAttendance'
import { MOCK_CLIENT_ATTENDANCE, MOCK_CLIENT_ATTENDANCE_STATS } from '@/lib/mock-data'

export default function AttendanceHistoryPage() {
  // Fetch attendance data
  const { data: attendanceData, isLoading: attendanceLoading } = useAttendanceHistory()
  const { data: stats, isLoading: statsLoading } = useAttendanceStats()

  const isLoading = attendanceLoading || statsLoading

  // Transform API data
  const attendanceHistory = useMemo(() => {
    const items = attendanceData && (Array.isArray(attendanceData) ? attendanceData : attendanceData.items)
      ? (Array.isArray(attendanceData) ? attendanceData : attendanceData.items)
      : MOCK_CLIENT_ATTENDANCE

    return items.map((attendance: any) => {
      const start = new Date(attendance.class.startTime);
      const timeDisplay = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

      return {
        id: attendance.id,
        date: attendance.date,
        class: attendance.class.name,
        time: timeDisplay,
        status: attendance.status === 'present' ? 'attended' :
          attendance.status === 'absent' ? 'missed' : 'attended',
      }
    })
  }, [attendanceData])

  const attendanceStats = (stats || MOCK_CLIENT_ATTENDANCE_STATS) ? {
    totalClasses: stats?.totalClasses || MOCK_CLIENT_ATTENDANCE_STATS.totalClasses,
    attended: stats?.attendedClasses || MOCK_CLIENT_ATTENDANCE_STATS.attendedClasses,
    missed: (stats?.totalClasses || MOCK_CLIENT_ATTENDANCE_STATS.totalClasses) - (stats?.attendedClasses || MOCK_CLIENT_ATTENDANCE_STATS.attendedClasses),
    attendanceRate: Math.round(stats?.attendanceRate || MOCK_CLIENT_ATTENDANCE_STATS.attendanceRate),
    streak: stats?.streak || MOCK_CLIENT_ATTENDANCE_STATS.streak,
    thisMonth: attendanceHistory.filter((a: any) => {
      const date = new Date(a.date)
      const now = new Date()
      return date.getMonth() === now.getMonth() && date.getFullYear() === now.getFullYear()
    }).length,
  } : null

  // Calculate monthly breakdown (last 5 months)
  const monthlyData = useMemo(() => {
    if (!attendanceHistory.length) return []

    const months: Record<string, { attended: number; total: number }> = {}
    const now = new Date()

    // Initialize last 5 months
    for (let i = 0; i < 5; i++) {
      const date = new Date(now.getFullYear(), now.getMonth() - i, 1)
      const key = date.toLocaleDateString('en-US', { month: 'short' })
      months[key] = { attended: 0, total: 0 }
    }

    // Count attendance by month
    attendanceHistory.forEach((record: any) => {
      const date = new Date(record.date)
      const key = date.toLocaleDateString('en-US', { month: 'short' })
      if (months[key]) {
        months[key].total++
        if (record.status === 'attended') {
          months[key].attended++
        }
      }
    })

    return Object.entries(months)
      .reverse()
      .map(([month, data]) => ({ month, ...data }))
  }, [attendanceHistory])

  const maxAttended = monthlyData.length > 0
    ? Math.max(...monthlyData.map((d) => d.total || 1))
    : 1

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/portal" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-h1 text-text-primary">Attendance History</h1>
          <p className="text-body text-text-secondary mt-1">
            Track your yoga journey and class attendance
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      {isLoading ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Card key={i} className="text-center py-8">
              <Skeleton height={32} width="60%" className="mx-auto mb-2" />
              <Skeleton height={16} width="80%" className="mx-auto" />
            </Card>
          ))}
        </div>
      ) : attendanceStats ? (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <Card className="text-center bg-gradient-to-br from-sage to-sage-deep text-white">
            <p className="text-3xl font-semibold">{attendanceStats.attendanceRate}%</p>
            <p className="text-white/80 text-body-sm mt-1">Attendance Rate</p>
          </Card>
          <Card className="text-center">
            <p className="text-3xl font-semibold text-text-primary">{attendanceStats.totalClasses}</p>
            <p className="text-text-secondary text-body-sm mt-1">Total Classes</p>
          </Card>
          <Card className="text-center bg-status-success/5">
            <div className="flex items-center justify-center gap-1">
              <Award className="h-6 w-6 text-status-success" />
              <p className="text-3xl font-semibold text-status-success">{attendanceStats.streak}</p>
            </div>
            <p className="text-text-secondary text-body-sm mt-1">Current Streak</p>
          </Card>
          <Card className="text-center">
            <p className="text-3xl font-semibold text-text-primary">{attendanceStats.thisMonth}</p>
            <p className="text-text-secondary text-body-sm mt-1">This Month</p>
          </Card>
        </div>
      ) : (
        <Card className="text-center py-12">
          <p className="text-body text-text-secondary">No attendance data available</p>
        </Card>
      )}

      {/* Monthly Trend */}
      <Card>
        <CardHeader title="Monthly Attendance" subtitle="Last 5 months" />
        <div className="mt-6">
          {isLoading ? (
            <div className="h-32 flex items-end justify-between gap-4">
              {[1, 2, 3, 4, 5].map((i) => (
                <Skeleton key={i} height={60} width="100%" />
              ))}
            </div>
          ) : monthlyData.length > 0 ? (
            <div className="flex items-end justify-between gap-4 h-32">
              {monthlyData.map((data) => (
                <div key={data.month} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center">
                    <div
                      className="w-full bg-sage rounded-t relative"
                      style={{ height: `${(data.attended / maxAttended) * 100}px` }}
                    >
                      <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-body-sm font-medium text-text-primary">
                        {data.attended}
                      </span>
                    </div>
                  </div>
                  <span className="text-body-sm text-text-secondary">{data.month}</span>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-text-secondary">
              <p className="text-body">No monthly data available</p>
            </div>
          )}
        </div>
      </Card>

      {/* Attendance History List */}
      <Card padding="none">
        <div className="p-5 border-b border-border">
          <CardHeader title="Recent Attendance" subtitle="Your class history" />
        </div>
        {isLoading ? (
          <div className="p-5 space-y-4">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : attendanceHistory.length === 0 ? (
          <div className="p-12 text-center">
            <Calendar className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <p className="text-body text-text-secondary">No attendance history found</p>
          </div>
        ) : (
          <div className="divide-y divide-border">
            {attendanceHistory.map((record) => (
              <div
                key={record.id}
                className={`p-4 flex items-center justify-between ${record.status === 'missed' ? 'bg-status-error/5' : ''
                  }`}
              >
                <div className="flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${record.status === 'attended' ? 'bg-status-success/10' : 'bg-status-error/10'
                    }`}>
                    {record.status === 'attended' ? (
                      <CheckCircle className="h-5 w-5 text-status-success" />
                    ) : (
                      <XCircle className="h-5 w-5 text-status-error" />
                    )}
                  </div>
                  <div>
                    <h3 className="text-body font-medium text-text-primary">{record.class}</h3>
                    <p className="text-body-sm text-text-secondary">
                      {record.time} • {new Date(record.date).toLocaleDateString('en-US', {
                        weekday: 'short',
                        month: 'short',
                        day: 'numeric',
                      })}
                    </p>
                  </div>
                </div>
                <Badge
                  variant={record.status === 'attended' ? 'success' : 'error'}
                  size="sm"
                >
                  {record.status === 'attended' ? 'Attended' : 'Missed'}
                </Badge>
              </div>
            ))}
          </div>
        )}
      </Card>

      {/* Motivation Card */}
      {attendanceStats && attendanceStats.streak > 0 && (
        <Card className="bg-gradient-to-r from-sage-tint to-sand text-center">
          <div className="max-w-md mx-auto">
            <Award className="h-12 w-12 text-sage-deep mx-auto mb-4" />
            <h3 className="text-h3 text-text-primary">Keep up the great work!</h3>
            <p className="text-body text-text-secondary mt-2">
              You&apos;re on a {attendanceStats.streak}-class streak. Attend {5 - (attendanceStats.streak % 5)} more classes
              to unlock a special badge! 🏆
            </p>
          </div>
        </Card>
      )}
    </div>
  )
}

