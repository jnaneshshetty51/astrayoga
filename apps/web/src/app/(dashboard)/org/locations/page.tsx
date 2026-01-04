'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Building2,
  MapPin,
  Plus,
  Search,
  Settings,
  Users,
  IndianRupee,
  TrendingUp,
  TrendingDown,
  MoreVertical,
  Edit2,
  Trash2,
  Eye,
  CheckCircle,
  XCircle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input } from '@/components/ui'

// Mock locations data
const locations = [
  {
    id: 1,
    name: 'Koramangala',
    address: '123 Main Street, Koramangala 4th Block',
    city: 'Bangalore',
    status: 'active',
    clients: 180,
    instructors: 5,
    classes: 24,
    revenue: 320000,
    occupancy: 82,
    trend: 'up',
    phone: '+91 9876543210',
    email: 'koramangala@astrayoga.com',
    manager: 'Priya Sharma',
  },
  {
    id: 2,
    name: 'Indiranagar',
    address: '456 12th Main, Indiranagar',
    city: 'Bangalore',
    status: 'active',
    clients: 165,
    instructors: 4,
    classes: 20,
    revenue: 285000,
    occupancy: 78,
    trend: 'up',
    phone: '+91 9876543211',
    email: 'indiranagar@astrayoga.com',
    manager: 'Arjun Reddy',
  },
  {
    id: 3,
    name: 'HSR Layout',
    address: '789 27th Main, HSR Sector 1',
    city: 'Bangalore',
    status: 'active',
    clients: 140,
    instructors: 3,
    classes: 16,
    revenue: 180000,
    occupancy: 65,
    trend: 'stable',
    phone: '+91 9876543212',
    email: 'hsr@astrayoga.com',
    manager: 'Meera Singh',
  },
]

export default function LocationsPage() {
  const [searchQuery, setSearchQuery] = useState('')
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'inactive'>('all')

  const filteredLocations = locations.filter((loc) => {
    const matchesSearch = loc.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      loc.city.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === 'all' || loc.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const totalRevenue = locations.reduce((sum, loc) => sum + loc.revenue, 0)
  const totalClients = locations.reduce((sum, loc) => sum + loc.clients, 0)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/org" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Locations</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage all your studio locations
          </p>
        </div>
        <Link href="/org/locations/new">
          <Button variant="primary" icon={Plus}>
            Add Location
          </Button>
        </Link>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Locations</p>
              <p className="text-2xl font-semibold text-sage-deep">{locations.length}</p>
            </div>
            <Building2 className="h-8 w-8 text-sage" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Clients</p>
              <p className="text-2xl font-semibold text-text-primary">{totalClients}</p>
            </div>
            <Users className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Revenue</p>
              <p className="text-2xl font-semibold text-text-primary">₹{(totalRevenue / 100000).toFixed(1)}L</p>
            </div>
            <IndianRupee className="h-8 w-8 text-sage/50" />
          </div>
        </Card>
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active</p>
              <p className="text-2xl font-semibold text-status-success">
                {locations.filter((l) => l.status === 'active').length}
              </p>
            </div>
            <CheckCircle className="h-8 w-8 text-status-success/50" />
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex gap-2">
          {(['all', 'active', 'inactive'] as const).map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all capitalize ${
                statusFilter === status
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search locations..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
          />
        </div>
      </div>

      {/* Locations List */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredLocations.map((location) => (
          <Card key={location.id} className="hover:shadow-card-hover transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-sage-tint rounded-lg">
                  <MapPin className="h-5 w-5 text-sage-deep" />
                </div>
                <div>
                  <h3 className="text-body font-medium text-text-primary">{location.name}</h3>
                  <Badge variant={location.status === 'active' ? 'success' : 'neutral'} size="sm">
                    {location.status}
                  </Badge>
                </div>
              </div>
              <div className="relative group">
                <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                  <MoreVertical className="h-4 w-4 text-text-secondary" />
                </button>
                <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-border z-10 w-40">
                  <Link href={`/org/locations/${location.id}`}>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Eye className="h-4 w-4" /> View Details
                    </button>
                  </Link>
                  <Link href={`/org/locations/${location.id}/edit`}>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Edit2 className="h-4 w-4" /> Edit
                    </button>
                  </Link>
                  <Link href={`/org/locations/${location.id}/settings`}>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Settings className="h-4 w-4" /> Settings
                    </button>
                  </Link>
                </div>
              </div>
            </div>

            <p className="text-body-sm text-text-secondary mb-4">{location.address}</p>

            <div className="grid grid-cols-3 gap-3 mb-4">
              <div className="text-center p-2 bg-sand rounded-lg">
                <p className="text-h3 text-text-primary">{location.clients}</p>
                <p className="text-body-sm text-text-secondary">Clients</p>
              </div>
              <div className="text-center p-2 bg-sand rounded-lg">
                <p className="text-h3 text-text-primary">{location.classes}</p>
                <p className="text-body-sm text-text-secondary">Classes</p>
              </div>
              <div className="text-center p-2 bg-sand rounded-lg">
                <div className="flex items-center justify-center gap-1">
                  <p className={`text-h3 ${
                    location.occupancy >= 75 ? 'text-status-success' : 'text-status-warning'
                  }`}>
                    {location.occupancy}%
                  </p>
                  {location.trend === 'up' && <TrendingUp className="h-3 w-3 text-status-success" />}
                </div>
                <p className="text-body-sm text-text-secondary">Occupancy</p>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex items-center justify-between">
              <div>
                <p className="text-body-sm text-text-secondary">Revenue</p>
                <p className="text-body font-medium text-text-primary">₹{(location.revenue / 1000).toFixed(0)}k</p>
              </div>
              <Link href={`/org/locations/${location.id}`}>
                <Button variant="secondary" size="sm">
                  Switch to Location
                </Button>
              </Link>
            </div>
          </Card>
        ))}

        {/* Add New Location Card */}
        <Link href="/org/locations/new">
          <Card className="border-2 border-dashed border-sage-soft hover:border-sage hover:bg-sage-tint/30 transition-all cursor-pointer h-full min-h-[300px] flex items-center justify-center">
            <div className="text-center">
              <div className="w-16 h-16 bg-sage-tint rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Plus className="h-8 w-8 text-sage-deep" />
              </div>
              <h3 className="text-body font-medium text-text-primary">Add New Location</h3>
              <p className="text-body-sm text-text-secondary mt-1">Expand your studio network</p>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  )
}

