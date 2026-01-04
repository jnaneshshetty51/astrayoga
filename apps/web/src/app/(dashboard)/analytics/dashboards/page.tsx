'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  LayoutDashboard,
  Plus,
  Grid3X3,
  Save,
  Settings,
  Eye,
  Edit2,
  Trash2,
  Star,
  MoreVertical,
  BarChart3,
  PieChart,
  TrendingUp,
  Users,
  IndianRupee,
  Calendar,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Saved dashboards
const savedDashboards = [
  {
    id: 1,
    name: 'Financial Overview',
    description: 'Revenue, payments, and financial KPIs',
    widgets: 6,
    lastViewed: '2 hours ago',
    isDefault: true,
    icon: IndianRupee,
  },
  {
    id: 2,
    name: 'Operations Dashboard',
    description: 'Class performance and instructor metrics',
    widgets: 8,
    lastViewed: '1 day ago',
    isDefault: false,
    icon: Calendar,
  },
  {
    id: 3,
    name: 'Growth Metrics',
    description: 'Client acquisition and retention',
    widgets: 5,
    lastViewed: '3 days ago',
    isDefault: false,
    icon: TrendingUp,
  },
]

// Available widgets
const availableWidgets = [
  { id: 1, name: 'Revenue Chart', type: 'chart', icon: BarChart3, size: 'large' },
  { id: 2, name: 'Client Breakdown', type: 'pie', icon: PieChart, size: 'medium' },
  { id: 3, name: 'Occupancy Trend', type: 'chart', icon: TrendingUp, size: 'medium' },
  { id: 4, name: 'Active Members', type: 'stat', icon: Users, size: 'small' },
  { id: 5, name: 'Monthly Revenue', type: 'stat', icon: IndianRupee, size: 'small' },
  { id: 6, name: 'Classes Today', type: 'stat', icon: Calendar, size: 'small' },
  { id: 7, name: 'Renewal Rate', type: 'stat', icon: TrendingUp, size: 'small' },
  { id: 8, name: 'Top Classes', type: 'list', icon: BarChart3, size: 'medium' },
]

export default function CustomDashboardsPage() {
  const [isEditing, setIsEditing] = useState(false)
  const [selectedWidgets, setSelectedWidgets] = useState<number[]>([1, 4, 5, 6])

  const toggleWidget = (widgetId: number) => {
    if (selectedWidgets.includes(widgetId)) {
      setSelectedWidgets(selectedWidgets.filter((id) => id !== widgetId))
    } else {
      setSelectedWidgets([...selectedWidgets, widgetId])
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/analytics" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Custom Dashboards</h1>
          <p className="text-body text-text-secondary mt-1">
            Create and manage personalized dashboard views
          </p>
        </div>
        <Button variant="primary" icon={Plus}>
          Create Dashboard
        </Button>
      </div>

      {/* Saved Dashboards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {savedDashboards.map((dashboard) => {
          const Icon = dashboard.icon
          return (
            <Card key={dashboard.id} className="hover:shadow-card-hover transition-shadow">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-sage-tint rounded-lg">
                    <Icon className="h-5 w-5 text-sage-deep" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-body font-medium text-text-primary">{dashboard.name}</h3>
                      {dashboard.isDefault && (
                        <Star className="h-4 w-4 text-status-warning fill-status-warning" />
                      )}
                    </div>
                    <p className="text-body-sm text-text-secondary">{dashboard.widgets} widgets</p>
                  </div>
                </div>
                <div className="relative group">
                  <button className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
                    <MoreVertical className="h-4 w-4 text-text-secondary" />
                  </button>
                  <div className="hidden group-hover:block absolute right-0 top-full mt-1 bg-white rounded-lg shadow-lg border border-border z-10 w-40">
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Edit2 className="h-4 w-4" /> Edit
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-text-secondary hover:bg-sage-tint">
                      <Star className="h-4 w-4" /> Set as Default
                    </button>
                    <button className="flex items-center gap-2 w-full px-4 py-2 text-body-sm text-status-error hover:bg-status-error/5">
                      <Trash2 className="h-4 w-4" /> Delete
                    </button>
                  </div>
                </div>
              </div>

              <p className="text-body-sm text-text-secondary mb-4">{dashboard.description}</p>

              <div className="pt-4 border-t border-border flex items-center justify-between">
                <span className="text-body-sm text-text-disabled">Viewed {dashboard.lastViewed}</span>
                <Button variant="primary" size="sm" icon={Eye}>
                  View
                </Button>
              </div>
            </Card>
          )
        })}

        {/* Create New Card */}
        <Card className="border-2 border-dashed border-sage-soft hover:border-sage hover:bg-sage-tint/30 transition-all cursor-pointer flex flex-col items-center justify-center min-h-[200px]">
          <div className="text-center">
            <div className="w-12 h-12 bg-sage-tint rounded-xl flex items-center justify-center mx-auto mb-3">
              <Plus className="h-6 w-6 text-sage-deep" />
            </div>
            <h3 className="text-body font-medium text-text-primary">Create New Dashboard</h3>
            <p className="text-body-sm text-text-secondary mt-1">Start from scratch</p>
          </div>
        </Card>
      </div>

      {/* Widget Library */}
      <Card>
        <CardHeader
          title="Widget Library"
          subtitle="Drag and drop widgets to build your dashboard"
          action={
            <div className="flex items-center gap-2">
              {isEditing && (
                <Button variant="primary" size="sm" icon={Save}>
                  Save Changes
                </Button>
              )}
              <Button
                variant="secondary"
                size="sm"
                icon={isEditing ? Eye : Edit2}
                onClick={() => setIsEditing(!isEditing)}
              >
                {isEditing ? 'Preview' : 'Edit Mode'}
              </Button>
            </div>
          }
        />

        {isEditing ? (
          <div className="mt-6">
            <p className="text-body-sm text-text-secondary mb-4">
              Click widgets to add/remove from your dashboard
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {availableWidgets.map((widget) => {
                const Icon = widget.icon
                const isSelected = selectedWidgets.includes(widget.id)
                return (
                  <button
                    key={widget.id}
                    onClick={() => toggleWidget(widget.id)}
                    className={`p-4 rounded-lg border-2 transition-all text-left ${
                      isSelected
                        ? 'border-sage bg-sage-tint'
                        : 'border-border hover:border-sage-soft'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <div className={`p-2 rounded-lg ${isSelected ? 'bg-sage/20' : 'bg-sand'}`}>
                        <Icon className={`h-5 w-5 ${isSelected ? 'text-sage-deep' : 'text-text-secondary'}`} />
                      </div>
                      <div>
                        <p className={`text-body-sm font-medium ${isSelected ? 'text-sage-deep' : 'text-text-primary'}`}>
                          {widget.name}
                        </p>
                        <Badge variant="neutral" size="sm">{widget.size}</Badge>
                      </div>
                    </div>
                  </button>
                )
              })}
            </div>
          </div>
        ) : (
          <div className="mt-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {selectedWidgets.map((widgetId) => {
                const widget = availableWidgets.find((w) => w.id === widgetId)
                if (!widget) return null
                const Icon = widget.icon
                return (
                  <Card key={widget.id} className="bg-sand border-0">
                    <div className="flex items-center gap-3 mb-3">
                      <Icon className="h-5 w-5 text-sage-deep" />
                      <span className="text-body-sm font-medium text-text-primary">{widget.name}</span>
                    </div>
                    <div className="h-20 bg-white rounded-lg flex items-center justify-center">
                      <span className="text-body-sm text-text-disabled">Widget Preview</span>
                    </div>
                  </Card>
                )
              })}
            </div>
          </div>
        )}
      </Card>

      {/* Tips */}
      <Card className="bg-gradient-to-r from-sage-tint to-sand">
        <div className="flex items-start gap-4">
          <Grid3X3 className="h-6 w-6 text-sage-deep flex-shrink-0" />
          <div>
            <h3 className="text-body font-medium text-text-primary">Pro Tip</h3>
            <p className="text-body-sm text-text-secondary mt-1">
              Set your most-used dashboard as default to see it immediately when you open Analytics.
              You can also share dashboards with your team members.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

