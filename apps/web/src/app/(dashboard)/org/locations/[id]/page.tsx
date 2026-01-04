'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import Link from 'next/link'
import {
  ArrowLeft,
  Building2,
  MapPin,
  Phone,
  Mail,
  Users,
  Calendar,
  IndianRupee,
  Settings,
  TrendingUp,
  TrendingDown,
  Clock,
  ChevronRight,
  Edit2,
  UserCheck,
  BarChart3,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar, StatCard } from '@/components/ui'

// Mock location detail data
const locationData: Record<string, any> = {
  '1': {
    id: 1,
    name: 'Koramangala',
    address: '123 Main Street, Koramangala 4th Block',
    city: 'Bangalore',
    pincode: '560034',
    status: 'active',
    phone: '+91 9876543210',
    email: 'koramangala@astrayoga.com',
    manager: 'Priya Sharma',
    openingSince: '2023-01-15',
    metrics: {
      clients: 180,
      instructors: 5,
      classes: 24,
      revenue: 320000,
      occupancy: 82,
      revenueGrowth: 15,
      clientGrowth: 8,
    },
  },
  '2': {
    id: 2,
    name: 'Indiranagar',
    address: '456 12th Main, Indiranagar',
    city: 'Bangalore',
    pincode: '560038',
    status: 'active',
    phone: '+91 9876543211',
    email: 'indiranagar@astrayoga.com',
    manager: 'Arjun Reddy',
    openingSince: '2023-06-01',
    metrics: {
      clients: 165,
      instructors: 4,
      classes: 20,
      revenue: 285000,
      occupancy: 78,
      revenueGrowth: 18,
      clientGrowth: 12,
    },
  },
  '3': {
    id: 3,
    name: 'HSR Layout',
    address: '789 27th Main, HSR Sector 1',
    city: 'Bangalore',
    pincode: '560102',
    status: 'active',
    phone: '+91 9876543212',
    email: 'hsr@astrayoga.com',
    manager: 'Meera Singh',
    openingSince: '2024-01-01',
    metrics: {
      clients: 140,
      instructors: 3,
      classes: 16,
      revenue: 180000,
      occupancy: 65,
      revenueGrowth: 5,
      clientGrowth: 3,
    },
  },
}

// Mock staff for location
const locationStaff = [
  { id: 1, name: 'Priya Sharma', role: 'Manager', classes: 8, rating: 4.9 },
  { id: 2, name: 'Ananya Kumar', role: 'Instructor', classes: 12, rating: 4.7 },
  { id: 3, name: 'Vikram Joshi', role: 'Instructor', classes: 10, rating: 4.5 },
]

// Mock recent classes
const recentClasses = [
  { id: 1, name: 'Morning Flow', time: '6:00 AM', instructor: 'Priya Sharma', enrolled: 14, capacity: 15 },
  { id: 2, name: 'Power Yoga', time: '7:30 AM', instructor: 'Ananya Kumar', enrolled: 10, capacity: 12 },
  { id: 3, name: 'Evening Yoga', time: '5:30 PM', instructor: 'Vikram Joshi', enrolled: 12, capacity: 15 },
]

export default function LocationDetailPage() {
  const params = useParams()
  const locationId = params.id as string
  const location = locationData[locationId]

  if (!location) {
    return (
      <div className="space-y-6">
        <Link href="/org/locations" className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary">
          <ArrowLeft className="h-4 w-4" />
          Back to Locations
        </Link>
        <Card className="text-center py-12">
          <Building2 className="h-12 w-12 text-text-disabled mx-auto mb-4" />
          <h2 className="text-h2 text-text-primary mb-2">Location Not Found</h2>
          <p className="text-body text-text-secondary">The location you're looking for doesn't exist.</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/org/locations" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-h1 text-text-primary">{location.name}</h1>
            <Badge variant="success">{location.status}</Badge>
          </div>
          <p className="text-body text-text-secondary mt-1">{location.address}</p>
        </div>
        <div className="flex items-center gap-2">
          <Link href={`/org/locations/${locationId}/edit`}>
            <Button variant="secondary" icon={Edit2}>
              Edit Location
            </Button>
          </Link>
          <Link href={`/org/locations/${locationId}/settings`}>
            <Button variant="secondary" icon={Settings}>
              Settings
            </Button>
          </Link>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Monthly Revenue"
          value={`₹${(location.metrics.revenue / 1000).toFixed(0)}k`}
          subtitle={`+${location.metrics.revenueGrowth}% vs last month`}
          icon={IndianRupee}
          accent
        />
        <StatCard
          title="Active Clients"
          value={location.metrics.clients}
          subtitle={`+${location.metrics.clientGrowth}% growth`}
          icon={Users}
        />
        <StatCard
          title="Weekly Classes"
          value={location.metrics.classes}
          subtitle={`${location.metrics.instructors} instructors`}
          icon={Calendar}
        />
        <StatCard
          title="Avg. Occupancy"
          value={`${location.metrics.occupancy}%`}
          subtitle="This month"
          icon={BarChart3}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Content */}
        <div className="lg:col-span-2 space-y-6">
          {/* Today's Classes */}
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader
                title="Today's Classes"
                action={
                  <Link href="/classes">
                    <Button variant="ghost" size="sm">View All</Button>
                  </Link>
                }
              />
            </div>
            <div className="divide-y divide-border">
              {recentClasses.map((cls) => (
                <div key={cls.id} className="p-4 hover:bg-sage-tint/30 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-sage-tint rounded-lg flex items-center justify-center">
                        <Clock className="h-5 w-5 text-sage-deep" />
                      </div>
                      <div>
                        <h3 className="text-body font-medium text-text-primary">{cls.name}</h3>
                        <p className="text-body-sm text-text-secondary">
                          {cls.time} · {cls.instructor}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-body font-medium text-text-primary">
                          {cls.enrolled}/{cls.capacity}
                        </p>
                        <p className="text-body-sm text-text-secondary">enrolled</p>
                      </div>
                      <div className="w-16 h-2 bg-sage-tint rounded-full">
                        <div
                          className={`h-full rounded-full ${
                            cls.enrolled / cls.capacity >= 0.9 ? 'bg-status-success' : 'bg-sage'
                          }`}
                          style={{ width: `${(cls.enrolled / cls.capacity) * 100}%` }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Performance Chart Placeholder */}
          <Card>
            <CardHeader
              title="Revenue Trend"
              subtitle="Last 6 months"
              action={
                <Link href="/analytics">
                  <Button variant="ghost" size="sm">View Analytics</Button>
                </Link>
              }
            />
            <div className="mt-4 h-48 bg-sand rounded-lg flex items-center justify-center">
              <div className="text-center">
                <BarChart3 className="h-12 w-12 text-text-disabled mx-auto mb-2" />
                <p className="text-body-sm text-text-secondary">Revenue chart visualization</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Location Info */}
          <Card>
            <CardHeader title="Location Details" />
            <div className="mt-4 space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-text-secondary flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-body text-text-primary">{location.address}</p>
                  <p className="text-body-sm text-text-secondary">{location.city} - {location.pincode}</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-text-secondary" />
                <p className="text-body text-text-primary">{location.phone}</p>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-text-secondary" />
                <p className="text-body text-text-primary">{location.email}</p>
              </div>
              <div className="pt-4 border-t border-border">
                <p className="text-body-sm text-text-secondary">Location Manager</p>
                <div className="flex items-center gap-3 mt-2">
                  <Avatar name={location.manager} size="sm" />
                  <p className="text-body font-medium text-text-primary">{location.manager}</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Staff */}
          <Card>
            <CardHeader
              title="Staff"
              action={
                <Link href="/instructors">
                  <Button variant="ghost" size="sm">View All</Button>
                </Link>
              }
            />
            <div className="mt-4 space-y-3">
              {locationStaff.map((staff) => (
                <div key={staff.id} className="flex items-center justify-between p-3 bg-sand rounded-lg">
                  <div className="flex items-center gap-3">
                    <Avatar name={staff.name} size="sm" />
                    <div>
                      <p className="text-body font-medium text-text-primary">{staff.name}</p>
                      <Badge variant="neutral" size="sm">{staff.role}</Badge>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-body-sm text-text-primary">{staff.classes} classes</p>
                    <p className="text-body-sm text-text-secondary">⭐ {staff.rating}</p>
                  </div>
                </div>
              ))}
            </div>
          </Card>

          {/* Quick Actions */}
          <Card className="bg-sage-tint border-0">
            <h3 className="text-body font-medium text-text-primary mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Link href="/classes/new">
                <Button variant="secondary" className="w-full justify-start" icon={Calendar}>
                  Add New Class
                </Button>
              </Link>
              <Link href="/instructors/new">
                <Button variant="secondary" className="w-full justify-start" icon={UserCheck}>
                  Add Instructor
                </Button>
              </Link>
              <Link href="/reports">
                <Button variant="secondary" className="w-full justify-start" icon={BarChart3}>
                  View Reports
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

