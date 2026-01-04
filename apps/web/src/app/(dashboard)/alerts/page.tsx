'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  AlertCircle,
  Calendar,
  CreditCard,
  UserX,
  UserMinus,
  Clock,
  CheckCircle,
  AlertTriangle,
  Bell,
  Filter,
  X,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Alert Categories
const alertCategories = [
  { id: 'all', label: 'All', count: 12 },
  { id: 'class', label: 'Classes', count: 3 },
  { id: 'payment', label: 'Payments', count: 4 },
  { id: 'attendance', label: 'Attendance', count: 2 },
  { id: 'renewal', label: 'Renewals', count: 3 },
]

// All Alerts
const allAlerts = [
  // Critical - Red
  {
    id: 1,
    type: 'error',
    category: 'class',
    icon: Calendar,
    title: 'Unassigned Class',
    message: "Tomorrow's 6AM Morning Flow class has no instructor assigned",
    action: 'Assign Instructor',
    href: '/classes/5/edit',
    timestamp: '2 hours ago',
    status: 'active',
  },
  {
    id: 2,
    type: 'error',
    category: 'payment',
    icon: CreditCard,
    title: 'Overdue Payment',
    message: '₹4,500 overdue from Vikram Joshi for 8 days',
    action: 'View Client',
    href: '/clients/3',
    timestamp: '1 day ago',
    status: 'active',
  },
  {
    id: 3,
    type: 'error',
    category: 'payment',
    icon: CreditCard,
    title: 'Overdue Payment',
    message: '₹3,000 overdue from Karan Mehta for 15 days',
    action: 'View Client',
    href: '/clients/7',
    timestamp: '3 days ago',
    status: 'active',
  },
  // Warnings - Yellow
  {
    id: 4,
    type: 'warning',
    category: 'attendance',
    icon: UserX,
    title: 'Instructor Absence Pattern',
    message: 'Instructor Priya Patel has been absent 3 times this week',
    action: 'Review Profile',
    href: '/instructors/3',
    timestamp: '1 day ago',
    status: 'active',
  },
  {
    id: 5,
    type: 'warning',
    category: 'renewal',
    icon: UserMinus,
    title: 'Expiring Memberships',
    message: '5 memberships expiring in next 7 days (₹24,000 at risk)',
    action: 'View Renewals',
    href: '/renewals',
    timestamp: '3 hours ago',
    status: 'active',
  },
  {
    id: 6,
    type: 'warning',
    category: 'renewal',
    icon: UserMinus,
    title: 'Membership Expired',
    message: "Neha Gupta's membership expired 2 days ago (no renewal)",
    action: 'Contact Client',
    href: '/clients/8',
    timestamp: '2 days ago',
    status: 'active',
  },
  {
    id: 7,
    type: 'warning',
    category: 'class',
    icon: Clock,
    title: 'Low Enrollment',
    message: "Saturday's 8AM class has only 2 enrollments (capacity: 15)",
    action: 'View Class',
    href: '/classes/12',
    timestamp: '4 hours ago',
    status: 'active',
  },
  {
    id: 8,
    type: 'warning',
    category: 'attendance',
    icon: UserX,
    title: 'Missed Attendance',
    message: 'Attendance not marked for yesterday\'s 5:30 PM Meditation class',
    action: 'Adjust Attendance',
    href: '/attendance/adjust',
    timestamp: '1 day ago',
    status: 'active',
  },
  // Info - Blue
  {
    id: 9,
    type: 'info',
    category: 'payment',
    icon: CreditCard,
    title: 'Partial Payment',
    message: 'Riya Sharma paid ₹2,000/₹4,500 - balance pending',
    action: 'Record Balance',
    href: '/payments/new',
    timestamp: '5 hours ago',
    status: 'active',
  },
  {
    id: 10,
    type: 'info',
    category: 'class',
    icon: Calendar,
    title: 'Class Time Change',
    message: 'Morning Flow time changed from 6AM to 6:30AM starting next week',
    action: 'View Schedule',
    href: '/classes/1',
    timestamp: '6 hours ago',
    status: 'active',
  },
  {
    id: 11,
    type: 'info',
    category: 'renewal',
    icon: UserMinus,
    title: 'Renewal Due',
    message: 'Arjun Reddy\'s membership expires in 3 days',
    action: 'Send Reminder',
    href: '/clients/1',
    timestamp: '6 hours ago',
    status: 'active',
  },
  {
    id: 12,
    type: 'info',
    category: 'payment',
    icon: CreditCard,
    title: 'New Payment',
    message: 'Payment of ₹4,500 received from Meera Singh',
    action: 'View Receipt',
    href: '/payments/45',
    timestamp: '8 hours ago',
    status: 'resolved',
  },
]

export default function AlertsPage() {
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [dismissedAlerts, setDismissedAlerts] = useState<number[]>([])

  const filteredAlerts = allAlerts
    .filter((alert) => !dismissedAlerts.includes(alert.id))
    .filter((alert) => selectedCategory === 'all' || alert.category === selectedCategory)
    .filter((alert) => alert.status === 'active')

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'error':
        return {
          bg: 'bg-status-error/5',
          border: 'border-status-error/30',
          icon: 'bg-status-error/10 text-status-error',
          badge: 'error' as const,
        }
      case 'warning':
        return {
          bg: 'bg-status-warning/5',
          border: 'border-status-warning/30',
          icon: 'bg-status-warning/10 text-status-warning',
          badge: 'warning' as const,
        }
      default:
        return {
          bg: 'bg-status-info/5',
          border: 'border-status-info/30',
          icon: 'bg-status-info/10 text-status-info',
          badge: 'info' as const,
        }
    }
  }

  const handleDismiss = (alertId: number) => {
    setDismissedAlerts((prev) => [...prev, alertId])
  }

  const criticalCount = filteredAlerts.filter((a) => a.type === 'error').length
  const warningCount = filteredAlerts.filter((a) => a.type === 'warning').length
  const infoCount = filteredAlerts.filter((a) => a.type === 'info').length

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Alerts & Notifications</h1>
          <p className="text-body text-text-secondary mt-1">
            {filteredAlerts.length} active alerts need your attention
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="secondary" icon={Filter}>
            Filter
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-2 border-status-error/30 bg-status-error/5">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-status-error/10">
              <AlertCircle className="h-6 w-6 text-status-error" />
            </div>
            <div>
              <p className="text-h2 text-status-error">{criticalCount}</p>
              <p className="text-body-sm text-text-secondary">Critical Issues</p>
            </div>
          </div>
        </Card>
        <Card className="border-2 border-status-warning/30 bg-status-warning/5">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-status-warning/10">
              <AlertTriangle className="h-6 w-6 text-status-warning" />
            </div>
            <div>
              <p className="text-h2 text-status-warning">{warningCount}</p>
              <p className="text-body-sm text-text-secondary">Warnings</p>
            </div>
          </div>
        </Card>
        <Card className="border-2 border-status-info/30 bg-status-info/5">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-status-info/10">
              <Bell className="h-6 w-6 text-status-info" />
            </div>
            <div>
              <p className="text-h2 text-status-info">{infoCount}</p>
              <p className="text-body-sm text-text-secondary">Notifications</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {alertCategories.map((cat) => {
          const catCount =
            cat.id === 'all'
              ? filteredAlerts.length
              : filteredAlerts.filter((a) => a.category === cat.id).length
          return (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body font-medium whitespace-nowrap transition-all ${
                selectedCategory === cat.id
                  ? 'bg-sage text-white'
                  : 'bg-sage-tint text-text-secondary hover:bg-sage-soft hover:text-text-primary'
              }`}
            >
              {cat.label}
              <span
                className={`px-2 py-0.5 rounded-full text-xs ${
                  selectedCategory === cat.id
                    ? 'bg-white/20 text-white'
                    : 'bg-white text-text-secondary'
                }`}
              >
                {catCount}
              </span>
            </button>
          )
        })}
      </div>

      {/* Alerts List */}
      <div className="space-y-3">
        {filteredAlerts.length === 0 ? (
          <Card className="text-center py-12">
            <CheckCircle className="h-12 w-12 text-status-success mx-auto mb-4" />
            <h3 className="text-h3 text-text-primary mb-2">All Clear!</h3>
            <p className="text-body text-text-secondary">
              No active alerts in this category. Great job!
            </p>
          </Card>
        ) : (
          filteredAlerts.map((alert, index) => {
            const styles = getAlertStyles(alert.type)
            return (
              <div
                key={alert.id}
                className={`${styles.bg} border ${styles.border} rounded-card p-4 transition-all hover:shadow-card animate-slide-up`}
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-start gap-4">
                    <div className={`p-2.5 rounded-lg ${styles.icon}`}>
                      <alert.icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="text-body font-medium text-text-primary">
                          {alert.title}
                        </h3>
                        <Badge variant={styles.badge} size="sm">
                          {alert.type}
                        </Badge>
                      </div>
                      <p className="text-body text-text-secondary">{alert.message}</p>
                      <p className="text-body-sm text-text-secondary mt-2">
                        {alert.timestamp}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Link href={alert.href}>
                      <Button variant="secondary" size="sm">
                        {alert.action}
                      </Button>
                    </Link>
                    <button
                      onClick={() => handleDismiss(alert.id)}
                      className="p-2 rounded-lg text-text-secondary hover:text-text-primary hover:bg-white/50 transition-colors"
                      title="Dismiss"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            )
          })
        )}
      </div>

      {/* Dismissed Info */}
      {dismissedAlerts.length > 0 && (
        <div className="text-center pt-4 border-t border-border">
          <p className="text-body-sm text-text-secondary">
            {dismissedAlerts.length} alert(s) dismissed.{' '}
            <button
              onClick={() => setDismissedAlerts([])}
              className="text-sage-deep hover:underline"
            >
              Show all
            </button>
          </p>
        </div>
      )}
    </div>
  )
}
