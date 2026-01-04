'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Plus, Search, UserCircle, Calendar, IndianRupee, MoreVertical, AlertTriangle } from 'lucide-react'
import { Button, Card, Badge, Avatar, StatCard, SkeletonCard } from '@/components/ui'
import { useInstructors } from '@/hooks/useInstructors'

export default function InstructorsPage() {
  const [searchQuery, setSearchQuery] = useState('')

  // Fetch instructors from API
  const { data: instructorsData, isLoading: instructorsLoading, error: instructorsError } = useInstructors({
    search: searchQuery || undefined,
  })

  // Transform API data to match UI format
  const instructors = useMemo(() => {
    if (!instructorsData) return []
    
    // Handle both array and paginated response
    const instructorList = Array.isArray(instructorsData) ? instructorsData : instructorsData.items
    
    return instructorList.map((instructor) => ({
      id: instructor.id,
      name: instructor.name,
      phone: instructor.phone,
      email: instructor.email,
      status: 'active', // API doesn't have status, defaulting to active
      classes: 0, // API doesn't have weekly classes, will need separate API
      monthlyClasses: 0, // API doesn't have monthly classes, will need separate API
      earnings: 0, // API doesn't have earnings, will need separate API
      specializations: instructor.specializations || [],
      joinedDate: 'N/A', // API doesn't have joinedDate
    }))
  }, [instructorsData])

  const filteredInstructors = instructors.filter(
    (i) =>
      i.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      i.phone.includes(searchQuery)
  )

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Instructors</h1>
          <p className="text-body text-text-secondary mt-1">
            {instructors.length} instructors · {instructors.filter((i) => i.status === 'active').length} active
          </p>
        </div>
        <Link href="/instructors/new">
          <Button variant="primary" icon={Plus}>
            Add Instructor
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard
          title="Active Instructors"
          value={instructors.filter((i) => i.status === 'active').length}
          icon={UserCircle}
        />
        <StatCard
          title="Classes This Month"
          value={instructors.reduce((sum, i) => sum + i.monthlyClasses, 0)}
          icon={Calendar}
        />
        <StatCard
          title="Total Payouts"
          value={`₹${instructors.reduce((sum, i) => sum + i.earnings, 0).toLocaleString()}`}
          icon={IndianRupee}
        />
      </div>

      {/* Search */}
      <div className="flex justify-between items-center">
        <div className="relative w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search instructors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Instructors Grid */}
      {instructorsLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <SkeletonCard key={i} />
          ))}
        </div>
      ) : instructorsError ? (
        <Card className="text-center py-12">
          <AlertTriangle className="h-12 w-12 text-status-error mx-auto mb-4" />
          <h3 className="text-h3 text-text-primary mb-2">Error loading instructors</h3>
          <p className="text-body text-text-secondary mb-6">
            {instructorsError instanceof Error ? instructorsError.message : 'Failed to load instructors'}
          </p>
          <Button variant="primary" onClick={() => window.location.reload()}>
            Retry
          </Button>
        </Card>
      ) : filteredInstructors.length === 0 ? (
        <Card className="text-center py-12">
          <UserCircle className="h-12 w-12 text-text-disabled mx-auto mb-4" />
          <h3 className="text-h3 text-text-primary mb-2">No instructors found</h3>
          <p className="text-body text-text-secondary mb-6">
            {searchQuery
              ? `No instructors match "${searchQuery}"`
              : 'Get started by adding your first instructor'}
          </p>
          <Link href="/instructors/new">
            <Button variant="primary" icon={Plus}>
              Add Instructor
            </Button>
          </Link>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredInstructors.map((instructor, index) => (
          <Card
            key={instructor.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 100}ms` } as React.CSSProperties}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <Avatar name={instructor.name} size="lg" />
                <div>
                  <h3 className="text-h3 text-text-primary">{instructor.name}</h3>
                  <p className="text-body-sm text-text-secondary">{instructor.phone}</p>
                </div>
              </div>
              <Badge variant={instructor.status === 'active' ? 'success' : 'neutral'}>
                {instructor.status === 'active' ? 'Active' : 'Inactive'}
              </Badge>
            </div>

            {/* Specializations */}
            <div className="flex flex-wrap gap-2 mb-4">
              {instructor.specializations.map((spec) => (
                <span
                  key={spec}
                  className="px-2.5 py-1 bg-sage-tint text-sage-deep text-body-sm rounded-full"
                >
                  {spec}
                </span>
              ))}
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 py-4 border-t border-b border-border">
              <div className="text-center">
                <p className="text-h3 text-text-primary">{instructor.classes}</p>
                <p className="text-body-sm text-text-secondary">This Week</p>
              </div>
              <div className="text-center">
                <p className="text-h3 text-text-primary">{instructor.monthlyClasses}</p>
                <p className="text-body-sm text-text-secondary">This Month</p>
              </div>
              <div className="text-center">
                <p className="text-h3 text-sage-deep">₹{(instructor.earnings / 1000).toFixed(0)}K</p>
                <p className="text-body-sm text-text-secondary">Earnings</p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center justify-between mt-4">
              <p className="text-body-sm text-text-secondary">
                Joined {instructor.joinedDate}
              </p>
              <Link href={`/instructors/${instructor.id}`}>
                <Button variant="secondary" size="sm">
                  View Profile
                </Button>
              </Link>
            </div>
          </Card>
        ))}
      </div>
      )}
    </div>
  )
}

