'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Target,
  DollarSign,
  Users,
  TrendingUp,
  Calendar,
  CheckCircle,
  Edit2,
  Save,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input } from '@/components/ui'

// Mock goals data
const businessGoals = {
  revenue: { target: 300000, current: 245000, progress: 82 },
  newClients: { target: 30, current: 24, progress: 80 },
  retention: { target: 85, current: 78, progress: 92 },
  avgOccupancy: { target: 80, current: 72, progress: 90 },
}

// Monthly targets
const monthlyTargets = [
  { month: 'January', revenue: 250000, clients: 25, status: 'in-progress' },
  { month: 'February', revenue: 270000, clients: 28, status: 'upcoming' },
  { month: 'March', revenue: 300000, clients: 30, status: 'upcoming' },
]

export default function BusinessGoalsPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [goals, setGoals] = useState(businessGoals)

  const handleSave = () => {
    // In a real app, this would call an API
    setIsEditing(false)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Business Goals</h1>
          <p className="text-body text-text-secondary mt-1">
            Set and track your studio performance targets
          </p>
        </div>
        <Button
          variant={isEditing ? 'primary' : 'secondary'}
          icon={isEditing ? Save : Edit2}
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
        >
          {isEditing ? 'Save Goals' : 'Edit Goals'}
        </Button>
      </div>

      {/* Current Month Overview */}
      <Card className="bg-gradient-to-r from-sage to-sage-deep text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80 text-body-sm">January 2026 Progress</p>
            <h2 className="text-h1 mt-2">₹{goals.revenue.current.toLocaleString()}</h2>
            <p className="text-white/80 mt-1">of ₹{goals.revenue.target.toLocaleString()} target</p>
          </div>
          <div className="text-right">
            <div className="w-20 h-20 relative">
              <svg className="w-20 h-20 transform -rotate-90">
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="rgba(255,255,255,0.2)"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="40"
                  cy="40"
                  r="36"
                  stroke="white"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={`${goals.revenue.progress * 2.26} 226`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-xl font-semibold">{goals.revenue.progress}%</span>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Key Goals */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Revenue Goal */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-status-success/10 rounded-lg">
              <DollarSign className="h-5 w-5 text-status-success" />
            </div>
            {isEditing && <Edit2 className="h-4 w-4 text-text-secondary" />}
          </div>
          <h3 className="text-body-sm text-text-secondary">Monthly Revenue Target</h3>
          {isEditing ? (
            <input
              type="number"
              value={goals.revenue.target}
              onChange={(e) => setGoals({ ...goals, revenue: { ...goals.revenue, target: Number(e.target.value) } })}
              className="w-full mt-2 px-3 py-2 bg-white border border-border rounded-button text-h3 focus:outline-none focus:ring-2 focus:ring-sage"
            />
          ) : (
            <p className="text-h2 text-text-primary mt-1">₹{goals.revenue.target.toLocaleString()}</p>
          )}
          <div className="mt-4">
            <div className="flex justify-between text-body-sm mb-1">
              <span className="text-text-secondary">Progress</span>
              <span className="text-status-success">{goals.revenue.progress}%</span>
            </div>
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div className="h-full bg-status-success rounded-full" style={{ width: `${goals.revenue.progress}%` }} />
            </div>
          </div>
        </Card>

        {/* New Clients Goal */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-sage-tint rounded-lg">
              <Users className="h-5 w-5 text-sage-deep" />
            </div>
            {isEditing && <Edit2 className="h-4 w-4 text-text-secondary" />}
          </div>
          <h3 className="text-body-sm text-text-secondary">New Clients Target</h3>
          {isEditing ? (
            <input
              type="number"
              value={goals.newClients.target}
              onChange={(e) => setGoals({ ...goals, newClients: { ...goals.newClients, target: Number(e.target.value) } })}
              className="w-full mt-2 px-3 py-2 bg-white border border-border rounded-button text-h3 focus:outline-none focus:ring-2 focus:ring-sage"
            />
          ) : (
            <p className="text-h2 text-text-primary mt-1">{goals.newClients.target} clients</p>
          )}
          <div className="mt-4">
            <div className="flex justify-between text-body-sm mb-1">
              <span className="text-text-secondary">Progress</span>
              <span className="text-sage-deep">{goals.newClients.progress}%</span>
            </div>
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div className="h-full bg-sage rounded-full" style={{ width: `${goals.newClients.progress}%` }} />
            </div>
          </div>
        </Card>

        {/* Retention Goal */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-status-info/10 rounded-lg">
              <TrendingUp className="h-5 w-5 text-status-info" />
            </div>
            {isEditing && <Edit2 className="h-4 w-4 text-text-secondary" />}
          </div>
          <h3 className="text-body-sm text-text-secondary">Retention Rate Target</h3>
          {isEditing ? (
            <input
              type="number"
              value={goals.retention.target}
              onChange={(e) => setGoals({ ...goals, retention: { ...goals.retention, target: Number(e.target.value) } })}
              className="w-full mt-2 px-3 py-2 bg-white border border-border rounded-button text-h3 focus:outline-none focus:ring-2 focus:ring-sage"
            />
          ) : (
            <p className="text-h2 text-text-primary mt-1">{goals.retention.target}%</p>
          )}
          <div className="mt-4">
            <div className="flex justify-between text-body-sm mb-1">
              <span className="text-text-secondary">Current</span>
              <span className="text-status-info">{goals.retention.current}%</span>
            </div>
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div className="h-full bg-status-info rounded-full" style={{ width: `${goals.retention.progress}%` }} />
            </div>
          </div>
        </Card>

        {/* Occupancy Goal */}
        <Card>
          <div className="flex items-start justify-between mb-4">
            <div className="p-2 bg-status-warning/10 rounded-lg">
              <Calendar className="h-5 w-5 text-status-warning" />
            </div>
            {isEditing && <Edit2 className="h-4 w-4 text-text-secondary" />}
          </div>
          <h3 className="text-body-sm text-text-secondary">Avg. Occupancy Target</h3>
          {isEditing ? (
            <input
              type="number"
              value={goals.avgOccupancy.target}
              onChange={(e) => setGoals({ ...goals, avgOccupancy: { ...goals.avgOccupancy, target: Number(e.target.value) } })}
              className="w-full mt-2 px-3 py-2 bg-white border border-border rounded-button text-h3 focus:outline-none focus:ring-2 focus:ring-sage"
            />
          ) : (
            <p className="text-h2 text-text-primary mt-1">{goals.avgOccupancy.target}%</p>
          )}
          <div className="mt-4">
            <div className="flex justify-between text-body-sm mb-1">
              <span className="text-text-secondary">Current</span>
              <span className="text-status-warning">{goals.avgOccupancy.current}%</span>
            </div>
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div className="h-full bg-status-warning rounded-full" style={{ width: `${goals.avgOccupancy.progress}%` }} />
            </div>
          </div>
        </Card>
      </div>

      {/* Quarterly Roadmap */}
      <Card>
        <CardHeader title="Q1 2026 Roadmap" subtitle="Monthly targets and milestones" />
        <div className="mt-6 space-y-4">
          {monthlyTargets.map((month, index) => (
            <div
              key={month.month}
              className={`flex items-center justify-between p-4 rounded-lg ${
                month.status === 'in-progress' ? 'bg-sage-tint' : 'bg-sand'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                  month.status === 'in-progress' ? 'bg-sage text-white' : 'bg-white text-text-secondary'
                }`}>
                  {index + 1}
                </div>
                <div>
                  <h3 className="text-body font-medium text-text-primary">{month.month}</h3>
                  <Badge
                    variant={month.status === 'in-progress' ? 'success' : 'neutral'}
                    size="sm"
                  >
                    {month.status === 'in-progress' ? 'In Progress' : 'Upcoming'}
                  </Badge>
                </div>
              </div>
              <div className="flex items-center gap-8">
                <div className="text-center">
                  <p className="text-h3 text-text-primary">₹{(month.revenue / 1000).toFixed(0)}k</p>
                  <p className="text-body-sm text-text-secondary">Revenue</p>
                </div>
                <div className="text-center">
                  <p className="text-h3 text-text-primary">{month.clients}</p>
                  <p className="text-body-sm text-text-secondary">New Clients</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Tips */}
      <Card className="bg-status-info/5 border-status-info/20">
        <h3 className="text-body font-medium text-status-info mb-3">💡 Tips for Achieving Goals</h3>
        <ul className="text-body-sm text-text-secondary space-y-2">
          <li>• Focus on retention - keeping existing clients is cheaper than acquiring new ones</li>
          <li>• Review class occupancy weekly and adjust schedules for underperforming slots</li>
          <li>• Run referral campaigns to boost new client acquisition organically</li>
          <li>• Set realistic targets and adjust quarterly based on performance</li>
        </ul>
      </Card>
    </div>
  )
}

