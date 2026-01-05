'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Calendar,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Loader2,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar, SkeletonCard } from '@/components/ui'
import { useClasses, useBookClass, useJoinWaitlist } from '@/hooks/useClasses'
import { toast } from '@/lib/toast'

// Mock available classes (fallback)
const mockAvailableClasses = [
  {
    id: 1,
    name: 'Morning Flow',
    instructor: 'Priya Sharma',
    time: '6:00 AM',
    duration: 60,
    capacity: 15,
    booked: 12,
    level: 'All Levels',
    status: 'available',
  },
  {
    id: 2,
    name: 'Power Yoga',
    instructor: 'Arjun Reddy',
    time: '7:30 AM',
    duration: 75,
    capacity: 12,
    booked: 12,
    level: 'Intermediate',
    status: 'full',
    waitlistCount: 3,
  },
  {
    id: 3,
    name: 'Gentle Stretch',
    instructor: 'Meera Singh',
    time: '10:00 AM',
    duration: 45,
    capacity: 15,
    booked: 8,
    level: 'Beginner',
    status: 'available',
  },
  {
    id: 4,
    name: 'Evening Yoga',
    instructor: 'Priya Sharma',
    time: '5:30 PM',
    duration: 60,
    capacity: 15,
    booked: 14,
    level: 'All Levels',
    status: 'available',
  },
  {
    id: 5,
    name: 'Meditation',
    instructor: 'Vikram Joshi',
    time: '6:30 PM',
    duration: 30,
    capacity: 12,
    booked: 6,
    level: 'All Levels',
    status: 'available',
  },
]

// Generate week dates
const generateWeekDates = (startDate: Date) => {
  const dates = []
  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate)
    date.setDate(startDate.getDate() + i)
    dates.push(date)
  }
  return dates
}

export default function BookClassPage() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [weekStart, setWeekStart] = useState(new Date())
  const [selectedClass, setSelectedClass] = useState<string | null>(null)
  const [showConfirmation, setShowConfirmation] = useState(false)

  // Fetch classes for selected date
  const selectedDateStr = selectedDate.toISOString().split('T')[0]
  const { data: classesData, isLoading: classesLoading } = useClasses({
    date: selectedDateStr,
  })

  const bookMutation = useBookClass()
  const waitlistMutation = useJoinWaitlist()

  const weekDates = generateWeekDates(weekStart)

  // Transform API data to match UI format
  const availableClasses = useMemo(() => {
    if (!classesData) return []

    // Handle both array and paginated response
    const classes = Array.isArray(classesData) ? classesData : classesData.items

    return classes.map((cls) => {
      const start = new Date(cls.startTime);
      const end = new Date(cls.endTime);
      const timeDisplay = start.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
      const duration = Math.round((end.getTime() - start.getTime()) / (1000 * 60));

      return {
        id: cls.id,
        name: cls.name,
        instructor: cls.instructor?.name || 'Instructor',
        time: timeDisplay,
        duration: duration,
        capacity: cls.capacity,
        booked: cls._count?.bookings || 0,
        level: cls.level || 'All Levels',
        status: (cls._count?.bookings || 0) >= cls.capacity ? 'full' : 'available',
        waitlistCount: cls.waitlistCount || 0,
      }
    })
  }, [classesData])

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short' })
  }

  const formatDateNumber = (date: Date) => {
    return date.getDate()
  }

  const isToday = (date: Date) => {
    const today = new Date()
    return date.toDateString() === today.toDateString()
  }

  const isSelected = (date: Date) => {
    return date.toDateString() === selectedDate.toDateString()
  }

  const nextWeek = () => {
    const newStart = new Date(weekStart)
    newStart.setDate(weekStart.getDate() + 7)
    setWeekStart(newStart)
  }

  const prevWeek = () => {
    const newStart = new Date(weekStart)
    newStart.setDate(weekStart.getDate() - 7)
    setWeekStart(newStart)
  }

  const handleBook = (classId: string) => {
    setSelectedClass(classId)
    setShowConfirmation(true)
  }

  const handleJoinWaitlist = async (classId: string) => {
    try {
      await waitlistMutation.mutateAsync(classId)
      // Toast notification is handled in the hook
    } catch (error: any) {
      // Error toast is handled in the hook
    }
  }

  const confirmBooking = async () => {
    if (!selectedClass) return

    try {
      await bookMutation.mutateAsync({ classId: selectedClass })
      setShowConfirmation(false)
      setSelectedClass(null)
      // Toast notification is handled in the hook
    } catch (error: any) {
      // Error toast is handled in the hook
    }
  }

  const selectedClassData = selectedClass
    ? availableClasses.find((c) => c.id === selectedClass)
    : null

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/portal" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-h1 text-text-primary">Book a Class</h1>
          <p className="text-body text-text-secondary mt-1">
            Select a date and class to book your spot
          </p>
        </div>
      </div>

      {/* Date Selector */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <button
            onClick={prevWeek}
            className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
          >
            <ChevronLeft className="h-5 w-5 text-text-secondary" />
          </button>
          <span className="text-body font-medium text-text-primary">
            {weekDates[0].toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
          </span>
          <button
            onClick={nextWeek}
            className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
          >
            <ChevronRight className="h-5 w-5 text-text-secondary" />
          </button>
        </div>
        <div className="grid grid-cols-7 gap-2">
          {weekDates.map((date) => (
            <button
              key={date.toISOString()}
              onClick={() => setSelectedDate(date)}
              className={`flex flex-col items-center py-3 rounded-xl transition-all ${isSelected(date)
                  ? 'bg-sage text-white'
                  : isToday(date)
                    ? 'bg-sage-tint text-sage-deep'
                    : 'hover:bg-sand text-text-secondary'
                }`}
            >
              <span className="text-body-sm">{formatDate(date)}</span>
              <span className="text-h3 mt-1">{formatDateNumber(date)}</span>
              {isToday(date) && !isSelected(date) && (
                <div className="w-1.5 h-1.5 bg-sage rounded-full mt-1" />
              )}
            </button>
          ))}
        </div>
      </Card>

      {/* Available Classes */}
      <div>
        <h2 className="text-h3 text-text-primary mb-4">
          Available on {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
        </h2>
        {classesLoading ? (
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <SkeletonCard key={i} />
            ))}
          </div>
        ) : availableClasses.length === 0 ? (
          <Card className="text-center py-12">
            <Calendar className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <p className="text-body text-text-secondary">No classes available on this date</p>
          </Card>
        ) : (
          <div className="space-y-4">
            {availableClasses.map((cls) => (
              <Card
                key={cls.id}
                className={`transition-all ${cls.status === 'full' ? 'opacity-75' : 'hover:shadow-card-hover cursor-pointer'
                  }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-4">
                    <div className="w-16 h-16 bg-sage-tint rounded-xl flex flex-col items-center justify-center">
                      <Clock className="h-5 w-5 text-sage-deep mb-1" />
                      <span className="text-body-sm font-medium text-sage-deep">{cls.time}</span>
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 className="text-body font-medium text-text-primary">{cls.name}</h3>
                        <Badge variant="neutral" size="sm">{cls.level}</Badge>
                      </div>
                      <p className="text-body-sm text-text-secondary mt-1">
                        {cls.instructor} • {cls.duration} min
                      </p>
                      <div className="flex items-center gap-1 mt-2">
                        <Users className="h-4 w-4 text-text-secondary" />
                        <span className={`text-body-sm ${cls.status === 'full' ? 'text-status-error' : 'text-text-secondary'
                          }`}>
                          {cls.booked}/{cls.capacity} booked
                        </span>
                        {cls.status === 'full' && (
                          <Badge variant="error" size="sm" className="ml-2">Full</Badge>
                        )}
                      </div>
                    </div>
                  </div>
                  <div>
                    {cls.status === 'available' ? (
                      <Button
                        variant="primary"
                        size="sm"
                        onClick={() => handleBook(cls.id)}
                        disabled={bookMutation.isPending}
                      >
                        {bookMutation.isPending ? 'Booking...' : 'Book Now'}
                      </Button>
                    ) : (
                      <Button
                        variant="secondary"
                        size="sm"
                        onClick={() => handleJoinWaitlist(cls.id)}
                        disabled={waitlistMutation.isPending}
                      >
                        {waitlistMutation.isPending ? 'Joining...' : `Join Waitlist (${cls.waitlistCount})`}
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Booking Rules */}
      <Card className="bg-sand">
        <h3 className="text-body font-medium text-text-primary mb-2">📋 Booking Rules</h3>
        <ul className="text-body-sm text-text-secondary space-y-1">
          <li>• Bookings can be made up to 7 days in advance</li>
          <li>• Cancellations must be made at least 4 hours before class</li>
          <li>• No-shows may affect future booking privileges</li>
          <li>• Waitlist members will be notified via SMS when a spot opens</li>
        </ul>
      </Card>

      {/* Confirmation Modal */}
      {showConfirmation && selectedClassData && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-tint rounded-full flex items-center justify-center mx-auto mb-4">
                <Calendar className="h-8 w-8 text-sage-deep" />
              </div>
              <h2 className="text-h2 text-text-primary">Confirm Booking</h2>
              <p className="text-body text-text-secondary mt-2">
                You&apos;re about to book:
              </p>
            </div>
            <div className="mt-6 p-4 bg-sand rounded-lg">
              <div className="text-center">
                <h3 className="text-body font-medium text-text-primary">{selectedClassData.name}</h3>
                <p className="text-body-sm text-text-secondary mt-1">
                  {selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
                </p>
                <p className="text-body-sm text-text-secondary">
                  {selectedClassData.time} • {selectedClassData.instructor}
                </p>
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowConfirmation(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1"
                onClick={confirmBooking}
                disabled={bookMutation.isPending}
              >
                {bookMutation.isPending ? 'Booking...' : 'Confirm Booking'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

