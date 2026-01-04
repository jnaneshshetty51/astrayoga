'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  Star,
  Heart,
  Users,
  Filter,
  Search,
  ChevronRight,
  Activity,
  Calendar,
  DollarSign,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Mock client insights data
const clientInsights = [
  {
    id: 1,
    name: 'Arjun Reddy',
    memberSince: 'Mar 2024',
    attendanceScore: 92,
    trend: 'up',
    lifetimeValue: 54000,
    riskLevel: 'low',
    lastVisit: '2 days ago',
    avgClassesPerWeek: 4.2,
    preferredClasses: ['Morning Flow', 'Power Yoga'],
    renewalProbability: 95,
  },
  {
    id: 2,
    name: 'Meera Singh',
    memberSince: 'Jun 2024',
    attendanceScore: 78,
    trend: 'stable',
    lifetimeValue: 36000,
    riskLevel: 'low',
    lastVisit: '1 day ago',
    avgClassesPerWeek: 3.5,
    preferredClasses: ['Gentle Stretch', 'Meditation'],
    renewalProbability: 88,
  },
  {
    id: 3,
    name: 'Sanjay Kapoor',
    memberSince: 'Sep 2024',
    attendanceScore: 45,
    trend: 'down',
    lifetimeValue: 13500,
    riskLevel: 'high',
    lastVisit: '2 weeks ago',
    avgClassesPerWeek: 1.2,
    preferredClasses: ['Evening Yoga'],
    renewalProbability: 35,
  },
  {
    id: 4,
    name: 'Neha Gupta',
    memberSince: 'Jan 2024',
    attendanceScore: 88,
    trend: 'up',
    lifetimeValue: 72000,
    riskLevel: 'low',
    lastVisit: '3 days ago',
    avgClassesPerWeek: 3.8,
    preferredClasses: ['Morning Flow', 'Meditation'],
    renewalProbability: 92,
  },
  {
    id: 5,
    name: 'Vikram Joshi',
    memberSince: 'Nov 2024',
    attendanceScore: 52,
    trend: 'down',
    lifetimeValue: 9000,
    riskLevel: 'medium',
    lastVisit: '1 week ago',
    avgClassesPerWeek: 2.0,
    preferredClasses: ['Power Yoga'],
    renewalProbability: 55,
  },
  {
    id: 6,
    name: 'Priya Sharma',
    memberSince: 'Feb 2024',
    attendanceScore: 95,
    trend: 'up',
    lifetimeValue: 63000,
    riskLevel: 'low',
    lastVisit: 'Today',
    avgClassesPerWeek: 5.0,
    preferredClasses: ['Morning Flow', 'Power Yoga', 'Meditation'],
    renewalProbability: 98,
  },
]

// Summary stats
const summaryStats = {
  totalClients: 156,
  atRisk: 12,
  highValue: 28,
  avgLifetimeValue: 42500,
}

const riskFilters = ['All', 'Low Risk', 'Medium Risk', 'High Risk']

export default function ClientInsightsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<'risk' | 'value' | 'attendance'>('risk')

  const getRiskBadge = (risk: string) => {
    const variants: Record<string, 'success' | 'warning' | 'error'> = {
      low: 'success',
      medium: 'warning',
      high: 'error',
    }
    return <Badge variant={variants[risk]} size="sm">{risk} risk</Badge>
  }

  const filteredClients = clientInsights
    .filter((client) => {
      const riskMatch =
        activeFilter === 'All' ||
        (activeFilter === 'Low Risk' && client.riskLevel === 'low') ||
        (activeFilter === 'Medium Risk' && client.riskLevel === 'medium') ||
        (activeFilter === 'High Risk' && client.riskLevel === 'high')
      const searchMatch = client.name.toLowerCase().includes(searchQuery.toLowerCase())
      return riskMatch && searchMatch
    })
    .sort((a, b) => {
      if (sortBy === 'risk') {
        const riskOrder = { high: 0, medium: 1, low: 2 }
        return riskOrder[a.riskLevel as keyof typeof riskOrder] - riskOrder[b.riskLevel as keyof typeof riskOrder]
      }
      if (sortBy === 'value') return b.lifetimeValue - a.lifetimeValue
      return b.attendanceScore - a.attendanceScore
    })

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/clients" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Client Insights</h1>
          <p className="text-body text-text-secondary mt-1">
            Analyze client engagement, risk, and lifetime value
          </p>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Total Clients</p>
              <p className="text-2xl font-semibold text-text-primary">{summaryStats.totalClients}</p>
            </div>
            <div className="p-2 bg-sage-tint rounded-lg">
              <Users className="h-6 w-6 text-sage-deep" />
            </div>
          </div>
        </Card>

        <Card className="bg-status-error/5 border-status-error/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-error">At Risk</p>
              <p className="text-2xl font-semibold text-status-error">{summaryStats.atRisk}</p>
              <p className="text-body-sm text-text-secondary">Need attention</p>
            </div>
            <div className="p-2 bg-status-error/10 rounded-lg">
              <AlertTriangle className="h-6 w-6 text-status-error" />
            </div>
          </div>
        </Card>

        <Card className="bg-status-success/5 border-status-success/20">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-status-success">High Value</p>
              <p className="text-2xl font-semibold text-status-success">{summaryStats.highValue}</p>
              <p className="text-body-sm text-text-secondary">LTV &gt; ₹50k</p>
            </div>
            <div className="p-2 bg-status-success/10 rounded-lg">
              <Star className="h-6 w-6 text-status-success" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Avg. Lifetime Value</p>
              <p className="text-2xl font-semibold text-text-primary">
                ₹{summaryStats.avgLifetimeValue.toLocaleString()}
              </p>
            </div>
            <div className="p-2 bg-sage-tint rounded-lg">
              <DollarSign className="h-6 w-6 text-sage-deep" />
            </div>
          </div>
        </Card>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between">
        <div className="flex flex-wrap gap-2">
          {riskFilters.map((filter) => (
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
        <div className="flex items-center gap-3">
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as any)}
            className="px-4 py-2 bg-white border border-border rounded-button text-body-sm focus:outline-none focus:ring-2 focus:ring-sage"
          >
            <option value="risk">Sort by Risk</option>
            <option value="value">Sort by Value</option>
            <option value="attendance">Sort by Attendance</option>
          </select>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
            <input
              type="text"
              placeholder="Search clients..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 pr-4 py-2 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
            />
          </div>
        </div>
      </div>

      {/* Client List */}
      <div className="space-y-4">
        {filteredClients.map((client) => (
          <Link key={client.id} href={`/clients/${client.id}`}>
            <Card className="hover:shadow-card-hover transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <Avatar name={client.name} size="lg" />
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{client.name}</h3>
                    {getRiskBadge(client.riskLevel)}
                    {client.lifetimeValue >= 50000 && (
                      <Badge variant="warning" size="sm">
                        <Star className="h-3 w-3 mr-1" />
                        VIP
                      </Badge>
                    )}
                  </div>
                  <p className="text-body-sm text-text-secondary mt-1">
                    Member since {client.memberSince} • Last visit: {client.lastVisit}
                  </p>
                </div>

                <div className="hidden md:flex items-center gap-8">
                  {/* Attendance Score */}
                  <div className="text-center">
                    <div className="flex items-center gap-1">
                      <span className="text-h3 text-text-primary">{client.attendanceScore}%</span>
                      {client.trend === 'up' && <TrendingUp className="h-4 w-4 text-status-success" />}
                      {client.trend === 'down' && <TrendingDown className="h-4 w-4 text-status-error" />}
                    </div>
                    <p className="text-body-sm text-text-secondary">Attendance</p>
                  </div>

                  {/* Lifetime Value */}
                  <div className="text-center">
                    <p className="text-h3 text-text-primary">₹{(client.lifetimeValue / 1000).toFixed(0)}k</p>
                    <p className="text-body-sm text-text-secondary">Lifetime Value</p>
                  </div>

                  {/* Renewal Probability */}
                  <div className="text-center">
                    <p className={`text-h3 ${
                      client.renewalProbability >= 80 ? 'text-status-success' :
                      client.renewalProbability >= 50 ? 'text-status-warning' : 'text-status-error'
                    }`}>
                      {client.renewalProbability}%
                    </p>
                    <p className="text-body-sm text-text-secondary">Renewal Prob.</p>
                  </div>
                </div>

                <ChevronRight className="h-5 w-5 text-text-disabled" />
              </div>

              {/* Mobile stats */}
              <div className="md:hidden grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-border">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1">
                    <span className="text-body font-medium">{client.attendanceScore}%</span>
                    {client.trend === 'up' && <TrendingUp className="h-3 w-3 text-status-success" />}
                    {client.trend === 'down' && <TrendingDown className="h-3 w-3 text-status-error" />}
                  </div>
                  <p className="text-body-sm text-text-secondary">Attendance</p>
                </div>
                <div className="text-center">
                  <p className="text-body font-medium">₹{(client.lifetimeValue / 1000).toFixed(0)}k</p>
                  <p className="text-body-sm text-text-secondary">LTV</p>
                </div>
                <div className="text-center">
                  <p className="text-body font-medium">{client.renewalProbability}%</p>
                  <p className="text-body-sm text-text-secondary">Renewal</p>
                </div>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {/* Insight Tips */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-start gap-4">
          <div className="p-3 bg-white rounded-lg">
            <Activity className="h-6 w-6 text-sage-deep" />
          </div>
          <div>
            <h3 className="text-body font-medium text-text-primary">Understanding Risk Levels</h3>
            <p className="text-body-sm text-text-secondary mt-1">
              Risk is calculated based on attendance consistency, last visit date, and engagement patterns.
              High-risk clients should be contacted with win-back offers before they churn.
            </p>
            <Link href="/communications" className="text-body-sm text-sage-deep font-medium mt-2 inline-block hover:underline">
              Send win-back messages →
            </Link>
          </div>
        </div>
      </Card>
    </div>
  )
}

