'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  UserPlus,
  Search,
  Filter,
  Phone,
  Calendar,
  CheckCircle,
  XCircle,
  Clock,
  MoreVertical,
  Plus,
  ArrowRight,
} from 'lucide-react'
import { Button, Card, CardHeader, Badge, Avatar, StatCard } from '@/components/ui'

type LeadStatus = 'all' | 'new' | 'trial' | 'converted' | 'lost'

interface Lead {
  id: number
  name: string
  phone: string
  email?: string
  source: string
  status: LeadStatus
  createdAt: string
  lastContact?: string
  notes?: string
  trialClass?: string
  convertedOn?: string
  lostReason?: string
}

const leads: Lead[] = [
  {
    id: 1,
    name: 'Anita Desai',
    phone: '+91 99887 76655',
    email: 'anita@email.com',
    source: 'Walk-in',
    status: 'new',
    createdAt: 'Jan 2, 2026',
    notes: 'Interested in morning classes',
  },
  {
    id: 2,
    name: 'Rajesh Kumar',
    phone: '+91 88776 65544',
    source: 'Instagram',
    status: 'new',
    createdAt: 'Jan 1, 2026',
  },
  {
    id: 3,
    name: 'Sunita Sharma',
    phone: '+91 77665 54433',
    source: 'Referral',
    status: 'trial',
    createdAt: 'Dec 28, 2025',
    lastContact: 'Dec 30',
    trialClass: 'Morning Flow - Jan 3',
  },
  {
    id: 4,
    name: 'Amit Patel',
    phone: '+91 66554 43322',
    source: 'Google',
    status: 'trial',
    createdAt: 'Dec 26, 2025',
    lastContact: 'Dec 28',
    trialClass: 'Power Yoga - Dec 29',
    notes: 'Attended trial, considering monthly plan',
  },
  {
    id: 5,
    name: 'Kavita Singh',
    phone: '+91 55443 32211',
    source: 'Walk-in',
    status: 'converted',
    createdAt: 'Dec 20, 2025',
    convertedOn: 'Dec 25, 2025',
  },
  {
    id: 6,
    name: 'Mohan Rao',
    phone: '+91 44332 21100',
    source: 'Instagram',
    status: 'converted',
    createdAt: 'Dec 15, 2025',
    convertedOn: 'Dec 22, 2025',
  },
  {
    id: 7,
    name: 'Deepa Nair',
    phone: '+91 33221 10099',
    source: 'Referral',
    status: 'lost',
    createdAt: 'Dec 10, 2025',
    lostReason: 'Too far from home',
  },
]

const statusFilters = [
  { value: 'all', label: 'All Leads', count: leads.length },
  { value: 'new', label: 'New', count: leads.filter((l) => l.status === 'new').length },
  { value: 'trial', label: 'Trial', count: leads.filter((l) => l.status === 'trial').length },
  { value: 'converted', label: 'Converted', count: leads.filter((l) => l.status === 'converted').length },
  { value: 'lost', label: 'Lost', count: leads.filter((l) => l.status === 'lost').length },
]

export default function LeadsPage() {
  const [activeFilter, setActiveFilter] = useState<LeadStatus>('all')
  const [searchQuery, setSearchQuery] = useState('')

  const filteredLeads = leads.filter((lead) => {
    if (activeFilter !== 'all' && lead.status !== activeFilter) return false
    if (searchQuery && !lead.name.toLowerCase().includes(searchQuery.toLowerCase())) return false
    return true
  })

  const conversionRate = Math.round(
    (leads.filter((l) => l.status === 'converted').length /
      leads.filter((l) => l.status !== 'new').length) *
      100
  )

  const getStatusBadge = (status: LeadStatus) => {
    switch (status) {
      case 'new':
        return <Badge variant="info">New</Badge>
      case 'trial':
        return <Badge variant="warning">Trial</Badge>
      case 'converted':
        return <Badge variant="success">Converted</Badge>
      case 'lost':
        return <Badge variant="error">Lost</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Leads</h1>
          <p className="text-body text-text-secondary mt-1">
            Track and convert potential clients
          </p>
        </div>
        <Link href="/leads/new">
          <Button variant="primary" icon={UserPlus}>
            Add Lead
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <StatCard
          title="New Leads"
          value={leads.filter((l) => l.status === 'new').length}
          subtitle="This week"
          icon={UserPlus}
        />
        <StatCard
          title="In Trial"
          value={leads.filter((l) => l.status === 'trial').length}
          subtitle="Awaiting decision"
          icon={Clock}
        />
        <StatCard
          title="Converted"
          value={leads.filter((l) => l.status === 'converted').length}
          subtitle="This month"
          icon={CheckCircle}
        />
        <StatCard
          title="Conversion Rate"
          value={`${conversionRate}%`}
          subtitle="Trial → Client"
          icon={ArrowRight}
          accent
        />
      </div>

      {/* Filters & Search */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {statusFilters.map((filter) => (
            <button
              key={filter.value}
              onClick={() => setActiveFilter(filter.value as LeadStatus)}
              className={`px-4 py-2 rounded-full text-body-sm font-medium transition-all ${
                activeFilter === filter.value
                  ? 'bg-sage text-white'
                  : 'bg-white text-text-secondary hover:bg-sage-tint'
              }`}
            >
              {filter.label}
              <span className={`ml-2 px-1.5 py-0.5 rounded text-xs ${
                activeFilter === filter.value
                  ? 'bg-white/20'
                  : 'bg-sage-tint'
              }`}>
                {filter.count}
              </span>
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
          <input
            type="text"
            placeholder="Search leads..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
          />
        </div>
      </div>

      {/* Leads List */}
      <div className="space-y-4">
        {filteredLeads.map((lead, index) => (
          <Card
            key={lead.id}
            className="animate-slide-up"
            style={{ animationDelay: `${index * 50}ms` } as React.CSSProperties}
          >
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <Avatar name={lead.name} size="lg" />
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-h3 text-text-primary">{lead.name}</h3>
                    {getStatusBadge(lead.status)}
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">
                    {lead.phone} {lead.email && `· ${lead.email}`}
                  </p>
                  <div className="flex items-center gap-4 mt-2">
                    <span className="text-body-sm text-text-secondary">
                      Source: {lead.source}
                    </span>
                    <span className="text-body-sm text-text-secondary">
                      Added: {lead.createdAt}
                    </span>
                    {lead.lastContact && (
                      <span className="text-body-sm text-text-secondary">
                        Last contact: {lead.lastContact}
                      </span>
                    )}
                  </div>
                  {lead.notes && (
                    <p className="text-body-sm text-text-secondary mt-2 italic">
                      "{lead.notes}"
                    </p>
                  )}
                  {lead.trialClass && (
                    <div className="flex items-center gap-2 mt-2">
                      <Calendar className="h-4 w-4 text-sage-deep" />
                      <span className="text-body-sm text-sage-deep font-medium">
                        Trial: {lead.trialClass}
                      </span>
                    </div>
                  )}
                  {lead.convertedOn && (
                    <div className="flex items-center gap-2 mt-2">
                      <CheckCircle className="h-4 w-4 text-status-success" />
                      <span className="text-body-sm text-status-success font-medium">
                        Converted on {lead.convertedOn}
                      </span>
                    </div>
                  )}
                  {lead.lostReason && (
                    <div className="flex items-center gap-2 mt-2">
                      <XCircle className="h-4 w-4 text-status-error" />
                      <span className="text-body-sm text-status-error">
                        {lead.lostReason}
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <div className="flex items-center gap-2">
                {lead.status === 'new' && (
                  <Button variant="secondary" size="sm" icon={Calendar}>
                    Schedule Trial
                  </Button>
                )}
                {lead.status === 'trial' && (
                  <Button variant="primary" size="sm" icon={CheckCircle}>
                    Mark Converted
                  </Button>
                )}
                <a href={`tel:${lead.phone}`}>
                  <Button variant="ghost" size="sm" icon={Phone}>
                    Call
                  </Button>
                </a>
                <Link href={`/leads/${lead.id}`}>
                  <Button variant="ghost" size="sm">
                    Details
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        ))}

        {filteredLeads.length === 0 && (
          <Card className="text-center py-12">
            <UserPlus className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <h3 className="text-h3 text-text-primary mb-2">No leads found</h3>
            <p className="text-body text-text-secondary mb-6">
              {searchQuery
                ? `No leads match "${searchQuery}"`
                : 'Start adding leads to track potential clients'}
            </p>
            <Link href="/leads/new">
              <Button variant="primary" icon={Plus}>
                Add Lead
              </Button>
            </Link>
          </Card>
        )}
      </div>
    </div>
  )
}

