'use client'

import { useState, useEffect, useMemo } from 'react'
import Link from 'next/link'
import { useSearchParams, useRouter } from 'next/navigation'
import {
  Calendar,
  Plus,
  Filter,
  Search,
  Clock,
  Users,
  MoreVertical,
  ChevronLeft,
  ChevronRight,
  X,
  UserPlus,
  CheckCircle,
  AlertTriangle,
} from 'lucide-react'
import { Button, Card, Badge, Avatar, Input, SkeletonCard } from '@/components/ui'
import { useClasses } from '@/hooks/useClasses'
import { toast } from '@/lib/toast'

// Mock lead data for trial scheduling
const leadsData: Record<string, { id: string; name: string; phone: string; interest: string }> = {
  '1': { id: '1', name: 'Sanjay Kapoor', phone: '9876512345', interest: 'Morning yoga classes' },
  '2': { id: '2', name: 'Divya Menon', phone: '9876523456', interest: 'Prenatal yoga' },
  '3': { id: '3', name: 'Rohit Verma', phone: '9876534567', interest: 'Power yoga, weight loss' },
}

const filters = ['All Classes', 'Today', 'This Week', 'Active', 'Full']

// Upcoming dates for trial scheduling
const getUpcomingDates = () => {
  const dates = []
  const today = new Date()
  for (let i = 1; i <= 7; i++) {
    const date = new Date(today)
    date.setDate(today.getDate() + i)
    dates.push({
      date: date.toISOString().split('T')[0],
      display: date.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }),
      dayName: date.toLocaleDateString('en-IN', { weekday: 'short' }),
    })
  }
  return dates
}

export default function ClassesPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const [activeFilter, setActiveFilter] = useState('All Classes')
  const [searchQuery, setSearchQuery] = useState('')
  
  // Trial scheduling state
  const [showTrialModal, setShowTrialModal] = useState(false)
  const [selectedLead, setSelectedLead] = useState<{ id: string; name: string; phone: string; interest: string } | null>(null)
  const [selectedClass, setSelectedClass] = useState<any>(null)
  const [selectedDate, setSelectedDate] = useState('')
  const [trialScheduled, setTrialScheduled] = useState(false)

  // Fetch classes from API
  const { data: classesData, isLoading: classesLoading, error: classesError } = useClasses()

  const upcomingDates = getUpcomingDates()

  // Transform API data to match UI format
  const classes = useMemo(() => {
    if (!classesData) return []
    
    // Handle both array and paginated response
    const classList = Array.isArray(classesData) ? classesData : classesData.items
    
    return classList.map((cls) => {
      // Extract time range from time string (e.g., "06:00" -> "6:00 AM")
      const timeStr = cls.time || '00:00'
      const [hours, minutes] = timeStr.split(':')
      const hour = parseInt(hours)
      const ampm = hour >= 12 ? 'PM' : 'AM'
      const displayHour = hour % 12 || 12
      const endHour = (hour + Math.floor(cls.duration / 60)) % 24
      const endAmpm = endHour >= 12 ? 'PM' : 'AM'
      const displayEndHour = endHour % 12 || 12
      
      // Get day of week from date
      const classDate = new Date(cls.date)
      const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']
      const dayName = dayNames[classDate.getDay()]
      
      return {
        id: cls.id,
        name: cls.name,
        time: `${displayHour}:${minutes} ${ampm} - ${displayEndHour}:${minutes} ${endAmpm}`,
        instructor: typeof cls.instructor === 'string' ? cls.instructor : cls.instructor.name || '',
        enrolled: cls.booked || 0,
        capacity: cls.capacity,
        status: cls.booked >= cls.capacity ? 'full' : cls.status === 'cancelled' ? 'cancelled' : 'active',
        days: [dayName], // Single day for now (API returns individual instances)
        type: cls.type,
        date: cls.date,
      }
    })
  }, [classesData])

  // Check for schedule_trial param on mount
  useEffect(() => {
    const leadId = searchParams.get('schedule_trial')
    if (leadId && leadsData[leadId]) {
      setSelectedLead(leadsData[leadId])
      setShowTrialModal(true)
    }
  }, [searchParams])

  const getStatusBadge = (status: string, enrolled: number, capacity: number) => {
    if (status === 'full' || enrolled >= capacity) {
      return <Badge variant="warning">Full</Badge>
    }
    if (enrolled >= capacity * 0.8) {
      return <Badge variant="info">Filling Up</Badge>
    }
    return <Badge variant="success">Active</Badge>
  }

  const filteredClasses = classes.filter((c) =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.instructor.toLowerCase().includes(searchQuery.toLowerCase())
  )

  const handleScheduleTrial = () => {
    if (!selectedClass || !selectedDate || !selectedLead) return
    
    // In real app, this would save to API
    console.log('Scheduling trial:', {
      lead: selectedLead,
      class: selectedClass,
      date: selectedDate,
    })
    
    setTrialScheduled(true)
  }

  const handleCloseModal = () => {
    setShowTrialModal(false)
    setSelectedLead(null)
    setSelectedClass(null)
    setSelectedDate('')
    setTrialScheduled(false)
    // Remove query param
    router.push('/classes')
  }

  const getAvailableClasses = () => {
    if (!selectedDate) return []
    // Filter classes that match the selected date
    return classes.filter((c) => c.date === selectedDate && c.enrolled < c.capacity)
  }

  return (
    <div className="space-y-6">
      {/* Trial Scheduling Modal */}
      {showTrialModal && selectedLead && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-card max-w-lg w-full max-h-[90vh] overflow-y-auto shadow-xl animate-scale-in">
            {/* Modal Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <h2 className="text-h2 text-text-primary">Schedule Trial Class</h2>
                <p className="text-body-sm text-text-secondary mt-1">
                  For {selectedLead.name}
                </p>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-2 hover:bg-sage-tint rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-text-secondary" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-5">
              {trialScheduled ? (
                // Success State
                <div className="text-center py-6">
                  <div className="w-16 h-16 rounded-full bg-status-success/10 mx-auto flex items-center justify-center mb-4">
                    <CheckCircle className="h-8 w-8 text-status-success" />
                  </div>
                  <h3 className="text-h3 text-text-primary mb-2">Trial Scheduled!</h3>
                  <p className="text-body text-text-secondary mb-4">
                    {selectedLead.name} has been scheduled for a trial at<br />
                    <span className="font-medium text-text-primary">{selectedClass?.name}</span> on{' '}
                    <span className="font-medium text-text-primary">
                      {upcomingDates.find((d) => d.date === selectedDate)?.display}
                    </span>
                  </p>
                  <div className="flex gap-3 justify-center">
                    <Link href={`/leads/${selectedLead.id}`}>
                      <Button variant="secondary">View Lead</Button>
                    </Link>
                    <Button variant="primary" onClick={handleCloseModal}>
                      Done
                    </Button>
                  </div>
                </div>
              ) : (
                // Scheduling Form
                <div className="space-y-6">
                  {/* Lead Info */}
                  <div className="p-4 bg-sage-tint rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar name={selectedLead.name} size="md" />
                      <div>
                        <p className="text-body font-medium text-text-primary">{selectedLead.name}</p>
                        <p className="text-body-sm text-text-secondary">{selectedLead.phone}</p>
                      </div>
                    </div>
                    {selectedLead.interest && (
                      <p className="text-body-sm text-text-secondary mt-3">
                        <span className="font-medium">Interest:</span> {selectedLead.interest}
                      </p>
                    )}
                  </div>

                  {/* Step 1: Select Date */}
                  <div>
                    <label className="text-label text-text-secondary block mb-3">
                      1. Select Date
                    </label>
                    <div className="grid grid-cols-4 gap-2">
                      {upcomingDates.map((dateOption) => (
                        <button
                          key={dateOption.date}
                          onClick={() => {
                            setSelectedDate(dateOption.date)
                            setSelectedClass(null)
                          }}
                          className={`p-3 rounded-lg border text-center transition-all ${
                            selectedDate === dateOption.date
                              ? 'border-sage bg-sage-tint'
                              : 'border-border hover:border-sage-soft'
                          }`}
                        >
                          <p className={`text-body-sm font-medium ${selectedDate === dateOption.date ? 'text-sage-deep' : 'text-text-primary'}`}>
                            {dateOption.dayName}
                          </p>
                          <p className={`text-xs ${selectedDate === dateOption.date ? 'text-sage-deep' : 'text-text-secondary'}`}>
                            {dateOption.display.split(', ')[0]}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Step 2: Select Class */}
                  {selectedDate && (
                    <div>
                      <label className="text-label text-text-secondary block mb-3">
                        2. Select Class
                      </label>
                      {getAvailableClasses().length === 0 ? (
                        <div className="p-4 bg-status-warning/10 rounded-lg text-center">
                          <p className="text-body text-text-secondary">
                            No classes available on this day. Try another date.
                          </p>
                        </div>
                      ) : (
                        <div className="space-y-2">
                          {getAvailableClasses().map((classOption) => (
                            <button
                              key={classOption.id}
                              onClick={() => setSelectedClass(classOption)}
                              className={`w-full p-4 rounded-lg border text-left transition-all ${
                                selectedClass?.id === classOption.id
                                  ? 'border-sage bg-sage-tint'
                                  : 'border-border hover:border-sage-soft'
                              }`}
                            >
                              <div className="flex items-center justify-between">
                                <div>
                                  <p className={`text-body font-medium ${selectedClass?.id === classOption.id ? 'text-sage-deep' : 'text-text-primary'}`}>
                                    {classOption.name}
                                  </p>
                                  <p className="text-body-sm text-text-secondary">
                                    {classOption.time} · {classOption.instructor}
                                  </p>
                                </div>
                                <Badge variant={classOption.enrolled < classOption.capacity * 0.8 ? 'success' : 'warning'} size="sm">
                                  {classOption.capacity - classOption.enrolled} spots
                                </Badge>
                              </div>
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {/* Actions */}
                  <div className="flex gap-3 pt-4 border-t border-border">
                    <Button variant="secondary" onClick={handleCloseModal} className="flex-1">
                      Cancel
                    </Button>
                    <Button
                      variant="primary"
                      onClick={handleScheduleTrial}
                      disabled={!selectedClass || !selectedDate}
                      className="flex-1"
                      icon={UserPlus}
                    >
                      Schedule Trial
                    </Button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Classes</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage your studio's class schedule
          </p>
        </div>
        <Link href="/classes/new">
          <Button variant="primary" icon={Plus}>
            Add Class
          </Button>
        </Link>
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        {/* Filter Pills */}
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                activeFilter === filter
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Search */}
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search classes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Calendar View Toggle */}
      <div className="flex items-center justify-between bg-white rounded-card p-4 shadow-card">
        <div className="flex items-center gap-4">
          <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
            <ChevronLeft className="h-5 w-5 text-text-secondary" />
          </button>
          <h2 className="text-h3 text-text-primary">January 2026</h2>
          <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
            <ChevronRight className="h-5 w-5 text-text-secondary" />
          </button>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm">
            Today
          </Button>
          <div className="flex bg-sage-tint rounded-button p-1">
            <button className="px-3 py-1.5 bg-white rounded text-body-sm font-medium text-text-primary shadow-sm">
              List
            </button>
            <button className="px-3 py-1.5 text-body-sm text-text-secondary hover:text-text-primary">
              Calendar
            </button>
          </div>
        </div>
      </div>

      {/* Classes List */}
      {classesLoading ? (
        <div className="space-y-4">
          {[1, 2, 3, 4, 5].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : classesError ? (
        <Card className="text-center py-12">
          <AlertTriangle className="h-12 w-12 text-status-error mx-auto mb-4" />
          <h3 className="text-h3 text-text-primary mb-2">Error loading classes</h3>
          <p className="text-body text-text-secondary mb-6">
            {classesError instanceof Error ? classesError.message : 'Failed to load classes'}
          </p>
          <Button variant="primary" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </Card>
      ) : (
        <div className="space-y-4">
          {filteredClasses.map((classItem, index) => (
          <Card
            key={classItem.id}
            className="animate-slide-up"
            hover
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                {/* Time Block */}
                <div className="w-24 h-20 bg-sage-tint rounded-lg flex flex-col items-center justify-center">
                  <Clock className="h-4 w-4 text-sage-deep mb-1" />
                  <p className="text-body-sm font-medium text-sage-deep">
                    {classItem.time.split(' - ')[0]}
                  </p>
                </div>

                {/* Class Info */}
                <div>
                  <div className="flex items-center gap-3">
                    <h3 className="text-h3 text-text-primary">{classItem.name}</h3>
                    {getStatusBadge(classItem.status, classItem.enrolled, classItem.capacity)}
                    <Badge variant="neutral">{classItem.type}</Badge>
                  </div>
                  <p className="text-body text-text-secondary mt-1">
                    {classItem.time}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <div className="flex items-center gap-2">
                      <Avatar name={classItem.instructor} size="sm" />
                      <span className="text-body-sm text-text-secondary">
                        {classItem.instructor}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5 text-body-sm text-text-secondary">
                      <Users className="h-4 w-4" />
                      {classItem.enrolled}/{classItem.capacity} enrolled
                    </div>
                  </div>
                </div>
              </div>

              {/* Days & Actions */}
              <div className="flex items-center gap-6">
                {/* Days */}
                <div className="flex gap-1.5">
                  {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day) => (
                    <span
                      key={day}
                      className={`w-8 h-8 rounded-full text-xs font-medium flex items-center justify-center ${
                        classItem.days.includes(day)
                          ? 'bg-sage text-white'
                          : 'bg-sage-tint/50 text-text-disabled'
                      }`}
                    >
                      {day.charAt(0)}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <Link href={`/classes/${classItem.id}`}>
                    <Button variant="secondary" size="sm">
                      View Details
                    </Button>
                  </Link>
                  <button className="p-2 hover:bg-sage-tint rounded-button transition-colors">
                    <MoreVertical className="h-5 w-5 text-text-secondary" />
                  </button>
                </div>
              </div>
            </div>
          </Card>
          ))}
        </div>
      )}

      {/* Empty State */}
      {!classesLoading && !classesError && filteredClasses.length === 0 && (
        <Card className="text-center py-12">
          <Calendar className="h-12 w-12 text-text-disabled mx-auto mb-4" />
          <h3 className="text-h3 text-text-primary mb-2">No classes found</h3>
          <p className="text-body text-text-secondary mb-6">
            {searchQuery
              ? `No classes match "${searchQuery}"`
              : 'Get started by creating your first class'}
          </p>
          <Link href="/classes/new">
            <Button variant="primary" icon={Plus}>
              Add Class
            </Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
