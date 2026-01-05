'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  Clock,
  X,
  CheckCircle,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, SkeletonCard } from '@/components/ui'
import { useUpcomingBookings, usePastBookings, useCancelBooking } from '@/hooks/useBookings'
import { toast } from '@/lib/toast'

// Mock booked classes (fallback)
const mockBookedClasses = [
  {
    id: 1,
    name: 'Morning Flow',
    date: '2026-01-03',
    time: '6:00 AM',
    instructor: 'Priya Sharma',
    status: 'upcoming',
    canCancel: true,
  },
  {
    id: 2,
    name: 'Power Yoga',
    date: '2026-01-04',
    time: '7:30 AM',
    instructor: 'Arjun Reddy',
    status: 'upcoming',
    canCancel: true,
  },
  {
    id: 3,
    name: 'Meditation',
    date: '2026-01-05',
    time: '6:30 PM',
    instructor: 'Vikram Joshi',
    status: 'waitlist',
    position: 2,
    canCancel: true,
  },
  {
    id: 4,
    name: 'Morning Flow',
    date: '2026-01-02',
    time: '6:00 AM',
    instructor: 'Priya Sharma',
    status: 'completed',
    canCancel: false,
  },
  {
    id: 5,
    name: 'Gentle Stretch',
    date: '2025-12-30',
    time: '10:00 AM',
    instructor: 'Meera Singh',
    status: 'completed',
    canCancel: false,
  },
]

type FilterType = 'all' | 'upcoming' | 'completed' | 'waitlist'

export default function MySchedulePage() {
  const [filter, setFilter] = useState<FilterType>('all')
  const [showCancelModal, setShowCancelModal] = useState<string | null>(null)

  // Fetch bookings
  const { data: upcomingBookings, isLoading: upcomingLoading } = useUpcomingBookings()
  const { data: pastBookings, isLoading: pastLoading } = usePastBookings()
  const cancelMutation = useCancelBooking()

  // Transform API data to match UI format
  const bookedClasses = useMemo(() => {
    const allBookings = [
      ...(upcomingBookings || []),
      ...(pastBookings || []),
    ]

    return allBookings.map((booking) => {
      const start = new Date(booking.class.startTime);
      const timeDisplay = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });

      return {
        id: booking.id,
        name: booking.class.name,
        date: booking.class.startTime.split('T')[0],
        time: timeDisplay,
        instructor: booking.class.instructor?.name || 'Instructor',
        status: booking.status === 'confirmed' ? 'upcoming' :
          booking.status === 'waitlist' ? 'waitlist' :
            booking.status === 'completed' ? 'completed' : 'upcoming',
        position: booking.waitlistPosition,
        canCancel: booking.status === 'confirmed' || booking.status === 'waitlist',
      }
    })
  }, [upcomingBookings, pastBookings])

  const isLoading = upcomingLoading || pastLoading

  const filteredClasses = bookedClasses.filter((cls) => {
    if (filter === 'all') return true
    return cls.status === filter
  })

  const getStatusBadge = (status: string, position?: number) => {
    switch (status) {
      case 'upcoming':
        return <Badge variant="success" size="sm">Confirmed</Badge>
      case 'waitlist':
        return <Badge variant="warning" size="sm">Waitlist #{position}</Badge>
      case 'completed':
        return <Badge variant="neutral" size="sm">Completed</Badge>
      default:
        return null
    }
  }

  const handleCancel = async (id: string) => {
    try {
      await cancelMutation.mutateAsync(id)
      setShowCancelModal(null)
      // Toast notification is handled in the hook
    } catch (error: any) {
      // Error toast is handled in the hook
    }
  }

  const classToCancel = showCancelModal
    ? bookedClasses.find((c) => c.id === showCancelModal)
    : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <Link href="/portal" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
            <ArrowLeft className="h-5 w-5 text-text-secondary" />
          </Link>
          <div>
            <h1 className="text-h1 text-text-primary">My Schedule</h1>
            <p className="text-body text-text-secondary mt-1">
              View and manage your booked classes
            </p>
          </div>
        </div>
        <Link href="/portal/book">
          <Button variant="primary">Book New Class</Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        <Card className="text-center">
          <p className="text-2xl font-semibold text-status-success">
            {bookedClasses.filter((c) => c.status === 'upcoming').length}
          </p>
          <p className="text-body-sm text-text-secondary">Upcoming</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-semibold text-status-warning">
            {bookedClasses.filter((c) => c.status === 'waitlist').length}
          </p>
          <p className="text-body-sm text-text-secondary">On Waitlist</p>
        </Card>
        <Card className="text-center">
          <p className="text-2xl font-semibold text-text-primary">
            {bookedClasses.filter((c) => c.status === 'completed').length}
          </p>
          <p className="text-body-sm text-text-secondary">Completed</p>
        </Card>
      </div>

      {/* Filter */}
      <div className="flex gap-2">
        {[
          { key: 'all', label: 'All' },
          { key: 'upcoming', label: 'Upcoming' },
          { key: 'waitlist', label: 'Waitlist' },
          { key: 'completed', label: 'Completed' },
        ].map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key as FilterType)}
            className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${filter === f.key
                ? 'bg-sage text-white'
                : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Classes List */}
      <div className="space-y-4">
        {isLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : filteredClasses.length === 0 ? (
          <Card className="text-center py-12">
            <Calendar className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <p className="text-body text-text-secondary">No classes found</p>
            <Link href="/portal/book">
              <Button variant="primary" className="mt-4">Book a Class</Button>
            </Link>
          </Card>
        ) : (
          filteredClasses.map((cls) => (
            <Card key={cls.id} className={cls.status === 'completed' ? 'opacity-75' : ''}>
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-14 h-14 rounded-xl flex flex-col items-center justify-center ${cls.status === 'upcoming' ? 'bg-status-success/10' :
                      cls.status === 'waitlist' ? 'bg-status-warning/10' : 'bg-sage-tint'
                    }`}>
                    <span className="text-body-sm font-medium text-text-primary">
                      {new Date(cls.date).toLocaleDateString('en-US', { day: 'numeric' })}
                    </span>
                    <span className="text-xs text-text-secondary">
                      {new Date(cls.date).toLocaleDateString('en-US', { month: 'short' })}
                    </span>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{cls.name}</h3>
                      {getStatusBadge(cls.status, cls.position)}
                    </div>
                    <p className="text-body-sm text-text-secondary mt-1">
                      {cls.time} • {cls.instructor}
                    </p>
                    <p className="text-body-sm text-text-disabled mt-1">
                      {new Date(cls.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {cls.status === 'upcoming' && (
                    <CheckCircle className="h-5 w-5 text-status-success" />
                  )}
                  {cls.canCancel && (
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowCancelModal(cls.id)}
                      className="text-status-error hover:bg-status-error/10"
                    >
                      Cancel
                    </Button>
                  )}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      {/* Cancel Modal */}
      {showCancelModal && classToCancel && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <div className="text-center">
              <div className="w-16 h-16 bg-status-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8 text-status-error" />
              </div>
              <h2 className="text-h2 text-text-primary">Cancel Booking?</h2>
              <p className="text-body text-text-secondary mt-2">
                Are you sure you want to cancel this class?
              </p>
            </div>
            <div className="mt-6 p-4 bg-sand rounded-lg">
              <div className="text-center">
                <h3 className="text-body font-medium text-text-primary">{classToCancel.name}</h3>
                <p className="text-body-sm text-text-secondary mt-1">
                  {new Date(classToCancel.date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <p className="text-body-sm text-text-secondary">
                  {classToCancel.time} • {classToCancel.instructor}
                </p>
              </div>
            </div>
            {classToCancel.status === 'waitlist' && (
              <p className="text-body-sm text-text-secondary text-center mt-4">
                You will be removed from the waitlist.
              </p>
            )}
            <div className="flex gap-3 mt-6">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowCancelModal(null)}
              >
                Keep Booking
              </Button>
              <Button
                variant="primary"
                className="flex-1 bg-status-error hover:bg-status-error/90"
                onClick={() => handleCancel(showCancelModal!)}
                disabled={cancelMutation.isPending}
              >
                {cancelMutation.isPending ? 'Cancelling...' : 'Cancel Class'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

