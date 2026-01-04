'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  Megaphone,
  Plus,
  Play,
  Pause,
  BarChart3,
  Users,
  UserPlus,
  TrendingUp,
  TrendingDown,
  Calendar,
  Edit2,
  Copy,
  Trash2,
  MoreVertical,
  Eye,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock campaigns data
const campaigns = [
  {
    id: 1,
    name: 'New Year Resolution',
    status: 'active',
    type: 'Acquisition',
    startDate: '2026-01-01',
    endDate: '2026-01-31',
    leads: 45,
    conversions: 12,
    conversionRate: 27,
    budget: 15000,
    spent: 8500,
    channel: 'Instagram + Facebook',
  },
  {
    id: 2,
    name: 'Win-back December',
    status: 'completed',
    type: 'Retention',
    startDate: '2025-12-01',
    endDate: '2025-12-31',
    leads: 28,
    conversions: 18,
    conversionRate: 64,
    budget: 5000,
    spent: 4800,
    channel: 'SMS + WhatsApp',
  },
  {
    id: 3,
    name: 'Referral Bonus Q1',
    status: 'active',
    type: 'Referral',
    startDate: '2026-01-01',
    endDate: '2026-03-31',
    leads: 32,
    conversions: 22,
    conversionRate: 69,
    budget: 20000,
    spent: 6000,
    channel: 'In-Studio + Email',
  },
  {
    id: 4,
    name: 'Summer Yoga Challenge',
    status: 'draft',
    type: 'Engagement',
    startDate: '2026-04-01',
    endDate: '2026-04-30',
    leads: 0,
    conversions: 0,
    conversionRate: 0,
    budget: 10000,
    spent: 0,
    channel: 'All Channels',
  },
]

// Summary stats
const summaryStats = {
  activeCampaigns: 2,
  totalLeads: 105,
  totalConversions: 52,
  avgConversionRate: 50,
  totalSpent: 19300,
}

const statusFilters = ['All', 'Active', 'Draft', 'Completed']

export default function CampaignsPage() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [showCreateForm, setShowCreateForm] = useState(false)

  const getStatusBadge = (status: string) => {
    const variants: Record<string, 'success' | 'warning' | 'neutral'> = {
      active: 'success',
      draft: 'warning',
      completed: 'neutral',
    }
    return <Badge variant={variants[status]} size="sm">{status}</Badge>
  }

  const filteredCampaigns = campaigns.filter(
    (c) => activeFilter === 'All' || c.status.toLowerCase() === activeFilter.toLowerCase()
  )

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Campaign Tracking</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage marketing campaigns and track performance
          </p>
        </div>
        <Button variant="primary" icon={Plus} onClick={() => setShowCreateForm(true)}>
          New Campaign
        </Button>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="bg-sage-tint border-0">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active Campaigns</p>
              <p className="text-2xl font-semibold text-sage-deep">{summaryStats.activeCampaigns}</p>
            </div>
            <Megaphone className="h-8 w-8 text-sage" />
          </div>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Total Leads</p>
          <p className="text-2xl font-semibold text-text-primary">{summaryStats.totalLeads}</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Conversions</p>
          <p className="text-2xl font-semibold text-text-primary">{summaryStats.totalConversions}</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Avg. Conversion</p>
          <p className="text-2xl font-semibold text-status-success">{summaryStats.avgConversionRate}%</p>
        </Card>
        <Card>
          <p className="text-body-sm text-text-secondary">Total Spent</p>
          <p className="text-2xl font-semibold text-text-primary">₹{summaryStats.totalSpent.toLocaleString()}</p>
        </Card>
      </div>

      {/* Create Campaign Form */}
      {showCreateForm && (
        <Card className="border-2 border-sage">
          <CardHeader
            title="Create New Campaign"
            action={
              <button onClick={() => setShowCreateForm(false)} className="text-text-secondary hover:text-text-primary">
                ✕
              </button>
            }
          />
          <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-label text-text-secondary mb-2">Campaign Name</label>
              <input
                type="text"
                placeholder="e.g., Valentine's Special"
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">Campaign Type</label>
              <select className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage">
                <option>Acquisition</option>
                <option>Retention</option>
                <option>Referral</option>
                <option>Engagement</option>
              </select>
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">Start Date</label>
              <input
                type="date"
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">End Date</label>
              <input
                type="date"
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">Budget (₹)</label>
              <input
                type="number"
                placeholder="10000"
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>
            <div>
              <label className="block text-label text-text-secondary mb-2">Channel</label>
              <select className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body focus:outline-none focus:ring-2 focus:ring-sage">
                <option>Instagram</option>
                <option>Facebook</option>
                <option>SMS + WhatsApp</option>
                <option>Email</option>
                <option>In-Studio</option>
                <option>All Channels</option>
              </select>
            </div>
            <div className="md:col-span-2">
              <label className="block text-label text-text-secondary mb-2">Description</label>
              <textarea
                placeholder="Campaign description and goals..."
                rows={3}
                className="w-full px-4 py-2.5 bg-white border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage resize-none"
              />
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-4">
            <Button variant="secondary" onClick={() => setShowCreateForm(false)}>Cancel</Button>
            <Button variant="secondary">Save as Draft</Button>
            <Button variant="primary" icon={Play}>Create & Launch</Button>
          </div>
        </Card>
      )}

      {/* Filters */}
      <div className="flex gap-2">
        {statusFilters.map((filter) => (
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

      {/* Campaigns List */}
      <div className="space-y-4">
        {filteredCampaigns.map((campaign) => (
          <Card key={campaign.id} className="hover:shadow-card-hover transition-shadow">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-4">
                <div className={`p-3 rounded-lg ${
                  campaign.status === 'active' ? 'bg-status-success/10' :
                  campaign.status === 'draft' ? 'bg-status-warning/10' : 'bg-sage-tint'
                }`}>
                  <Megaphone className={`h-6 w-6 ${
                    campaign.status === 'active' ? 'text-status-success' :
                    campaign.status === 'draft' ? 'text-status-warning' : 'text-sage-deep'
                  }`} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{campaign.name}</h3>
                    {getStatusBadge(campaign.status)}
                    <Badge variant="neutral" size="sm">{campaign.type}</Badge>
                  </div>
                  <div className="flex items-center gap-4 mt-1 text-body-sm text-text-secondary">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" />
                      {campaign.startDate} - {campaign.endDate}
                    </span>
                    <span>{campaign.channel}</span>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {campaign.status === 'active' && (
                  <Button variant="secondary" size="sm" icon={Pause}>
                    Pause
                  </Button>
                )}
                {campaign.status === 'draft' && (
                  <Button variant="primary" size="sm" icon={Play}>
                    Launch
                  </Button>
                )}
                <div className="relative group">
                  <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                    <MoreVertical className="h-5 w-5 text-text-secondary" />
                  </button>
                  <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-border z-10 w-40">
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Eye className="h-4 w-4" /> View Details
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Edit2 className="h-4 w-4" /> Edit
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Copy className="h-4 w-4" /> Duplicate
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-status-error hover:bg-status-error/5">
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Campaign Stats */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-6 pt-6 border-t border-border">
              <div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-text-secondary" />
                  <span className="text-body-sm text-text-secondary">Leads</span>
                </div>
                <p className="text-h3 text-text-primary mt-1">{campaign.leads}</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4 text-text-secondary" />
                  <span className="text-body-sm text-text-secondary">Conversions</span>
                </div>
                <p className="text-h3 text-text-primary mt-1">{campaign.conversions}</p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <TrendingUp className="h-4 w-4 text-text-secondary" />
                  <span className="text-body-sm text-text-secondary">Conv. Rate</span>
                </div>
                <p className={`text-h3 mt-1 ${
                  campaign.conversionRate >= 50 ? 'text-status-success' :
                  campaign.conversionRate >= 25 ? 'text-status-warning' : 'text-status-error'
                }`}>
                  {campaign.conversionRate}%
                </p>
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <BarChart3 className="h-4 w-4 text-text-secondary" />
                  <span className="text-body-sm text-text-secondary">Budget</span>
                </div>
                <p className="text-h3 text-text-primary mt-1">₹{campaign.budget.toLocaleString()}</p>
              </div>
              <div>
                <span className="text-body-sm text-text-secondary">Spent</span>
                <p className="text-h3 text-text-primary mt-1">₹{campaign.spent.toLocaleString()}</p>
                <div className="w-full h-1.5 bg-sage-tint rounded-full mt-2">
                  <div
                    className="h-full bg-sage rounded-full"
                    style={{ width: `${(campaign.spent / campaign.budget) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}

