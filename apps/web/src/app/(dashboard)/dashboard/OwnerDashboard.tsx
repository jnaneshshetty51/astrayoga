'use client'

import {
  Calendar,
  Users,
  IndianRupee,
  AlertCircle,
  Clock,
  CheckCircle,
  XCircle,
  ArrowRight,
  TrendingUp,
  TrendingDown,
  Bell,
  RefreshCcw,
  AlertTriangle,
  BarChart3,
  UserX,
  CreditCard,
  UserMinus,
} from 'lucide-react'
import { StatCard, Card, CardHeader, Badge, Avatar, Button } from '@/components/ui'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'

// Phase 2: Critical Alerts (These drive the owner's day)
const criticalAlerts = [
  {
    id: 1,
    type: 'error',
    category: 'class',
    icon: Calendar,
    message: "Tomorrow's 6AM class has no instructor assigned",
    action: 'Assign Now',
    href: '/classes/5/edit',
    timestamp: '2 hours ago',
  },
  {
    id: 2,
    type: 'error',
    category: 'payment',
    icon: CreditCard,
    message: '₹4,500 overdue from Vikram Joshi (8 days)',
    action: 'View Client',
    href: '/clients/3',
    timestamp: '1 day ago',
  },
  {
    id: 3,
    type: 'warning',
    category: 'attendance',
    icon: UserX,
    message: 'Instructor Priya absent 3 times this week',
    action: 'Review',
    href: '/instructors/3',
    timestamp: '1 day ago',
  },
  {
    id: 4,
    type: 'warning',
    category: 'renewal',
    icon: UserMinus,
    message: '5 memberships expiring in 7 days (₹24,000 at risk)',
    action: 'View Renewals',
    href: '/renewals',
    timestamp: '3 hours ago',
  },
]

// Today's Classes
const todaysClasses = [
  {
    id: 1,
    name: 'Morning Flow',
    time: '6:00 AM',
    instructor: 'Ananya Sharma',
    enrolled: 12,
    capacity: 15,
    status: 'completed',
  },
  {
    id: 2,
    name: 'Power Yoga',
    time: '8:30 AM',
    instructor: 'Rahul Verma',
    enrolled: 8,
    capacity: 12,
    status: 'in-progress',
  },
  {
    id: 3,
    name: 'Gentle Stretch',
    time: '10:00 AM',
    instructor: 'Priya Patel',
    enrolled: 15,
    capacity: 15,
    status: 'upcoming',
  },
  {
    id: 4,
    name: 'Meditation',
    time: '5:30 PM',
    instructor: 'Ananya Sharma',
    enrolled: 6,
    capacity: 20,
    status: 'upcoming',
  },
]

// Weekly Revenue Trend
const weeklyRevenue = [
  { day: 'Mon', amount: 12500 },
  { day: 'Tue', amount: 8500 },
  { day: 'Wed', amount: 15000 },
  { day: 'Thu', amount: 11000 },
  { day: 'Fri', amount: 9500 },
  { day: 'Sat', amount: 18000 },
  { day: 'Sun', amount: 6000 },
]

// Upcoming Renewals
const upcomingRenewals = [
  { id: 1, name: 'Arjun Reddy', daysLeft: 3, amount: 4500 },
  { id: 2, name: 'Neha Kapoor', daysLeft: 5, amount: 3000 },
]

// Instructor Coverage Today
const instructorCoverage = [
  { name: 'Ananya Sharma', classes: 2, status: 'active' },
  { name: 'Rahul Verma', classes: 1, status: 'active' },
  { name: 'Priya Patel', classes: 1, status: 'warning' },
]

export default function OwnerDashboard() {
  const { user } = useAuth()
  const maxRevenue = Math.max(...weeklyRevenue.map((d) => d.amount))
  const totalWeeklyRevenue = weeklyRevenue.reduce((sum, d) => sum + d.amount, 0)
  const todayIndex = new Date().getDay() - 1

  const getAlertStyles = (type: string) => {
    switch (type) {
      case 'error':
        return 'bg-status-error/10 border-status-error/30 text-status-error'
      case 'warning':
        return 'bg-status-warning/10 border-status-warning/30 text-status-warning'
      default:
        return 'bg-status-info/10 border-status-info/30 text-status-info'
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'in-progress':
        return <Badge variant="success">In Progress</Badge>
      case 'upcoming':
        return <Badge variant="neutral">Upcoming</Badge>
      case 'completed':
        return <Badge variant="info">Completed</Badge>
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Good morning, {user?.name?.split(' ')[0]}</h1>
          <p className="text-body text-text-secondary mt-1">
            Thursday, January 2, 2026 · Here's what needs your attention today
          </p>
        </div>
        <Link href="/alerts">
          <Button
            variant={criticalAlerts.length > 0 ? 'primary' : 'secondary'}
            icon={Bell}
          >
            {criticalAlerts.length} Alerts
          </Button>
        </Link>
      </div>

      {/* Phase 2: Alerts Panel — Owner's Primary Focus */}
      {criticalAlerts.length > 0 && (
        <Card padding="none" className="border-2 border-status-warning/30">
          <div className="p-4 bg-status-warning/5 border-b border-status-warning/20">
            <div className="flex items-center gap-2">
              <AlertTriangle className="h-5 w-5 text-status-warning" />
              <h2 className="text-h3 text-text-primary">Needs Your Attention</h2>
              <Badge variant="warning">{criticalAlerts.length} items</Badge>
            </div>
          </div>
          <div className="divide-y divide-border">
            {criticalAlerts.map((alert, index) => (
              <div
                key={alert.id}
                className="p-4 flex items-center justify-between hover:bg-sage-tint/30 transition-colors animate-slide-up"
                style={{ animationDelay: `${index * 50}ms` }}
              >
                <div className="flex items-center gap-4">
                  <div
                    className={`p-2 rounded-lg ${
                      alert.type === 'error'
                        ? 'bg-status-error/10'
                        : 'bg-status-warning/10'
                    }`}
                  >
                    <alert.icon
                      className={`h-5 w-5 ${
                        alert.type === 'error'
                          ? 'text-status-error'
                          : 'text-status-warning'
                      }`}
                    />
                  </div>
                  <div>
                    <p className="text-body text-text-primary">{alert.message}</p>
                    <p className="text-body-sm text-text-secondary">{alert.timestamp}</p>
                  </div>
                </div>
                <Link href={alert.href}>
                  <Button variant="secondary" size="sm">
                    {alert.action}
                  </Button>
                </Link>
              </div>
            ))}
          </div>
          <div className="p-3 bg-sage-tint/30 text-center">
            <Link
              href="/alerts"
              className="text-body-sm text-sage-deep hover:underline font-medium"
            >
              View All Alerts →
            </Link>
          </div>
        </Card>
      )}

      {/* Today's Snapshot */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Today's Classes"
          value={todaysClasses.length}
          subtitle={`${todaysClasses.filter((c) => c.status === 'completed').length} completed, ${todaysClasses.filter((c) => c.status === 'upcoming').length} upcoming`}
          icon={Calendar}
        />
        <StatCard
          title="Expected Revenue"
          value="₹16,500"
          subtitle="Based on scheduled classes"
          icon={IndianRupee}
          accent
        />
        <StatCard
          title="Active Instructors"
          value={instructorCoverage.filter((i) => i.status === 'active').length}
          subtitle={`${instructorCoverage.length} scheduled today`}
          icon={Users}
        />
        <StatCard
          title="Pending Dues"
          value="₹13,500"
          subtitle="3 clients overdue"
          icon={AlertCircle}
        />
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Schedule */}
        <div className="lg:col-span-2">
          <Card padding="none">
            <div className="p-5 border-b border-border">
              <CardHeader
                title="Today's Schedule"
                subtitle="4 classes scheduled"
                action={
                  <Link href="/classes">
                    <Button variant="ghost" size="sm" icon={ArrowRight} iconPosition="right">
                      All Classes
                    </Button>
                  </Link>
                }
              />
            </div>
            <div className="divide-y divide-border">
              {todaysClasses.map((cls, index) => (
                <div
                  key={cls.id}
                  className="p-5 flex items-center justify-between hover:bg-sage-tint/50 transition-colors"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-sage-tint flex items-center justify-center">
                      <Clock className="h-5 w-5 text-sage-deep" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-body font-medium text-text-primary">
                          {cls.name}
                        </h4>
                        {getStatusBadge(cls.status)}
                      </div>
                      <p className="text-body-sm text-text-secondary mt-0.5">
                        {cls.time} · {cls.instructor}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-sage-tint rounded-full overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              cls.enrolled / cls.capacity >= 0.9
                                ? 'bg-status-warning'
                                : 'bg-sage'
                            }`}
                            style={{
                              width: `${(cls.enrolled / cls.capacity) * 100}%`,
                            }}
                          />
                        </div>
                        <span className="text-body-sm text-text-secondary">
                          {cls.enrolled}/{cls.capacity}
                        </span>
                      </div>
                    </div>
                    <Link href={`/classes/${cls.id}`}>
                      <Button variant="ghost" size="sm">
                        View
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Instructor Coverage */}
          <Card>
            <CardHeader
              title="Instructor Coverage"
              subtitle="Today"
              action={
                <Link href="/instructors">
                  <Button variant="ghost" size="sm">
                    Manage
                  </Button>
                </Link>
              }
            />
            <div className="space-y-3 mt-2">
              {instructorCoverage.map((instructor) => (
                <div
                  key={instructor.name}
                  className={`flex items-center justify-between py-2 ${
                    instructor.status === 'warning'
                      ? 'bg-status-warning/10 -mx-5 px-5 rounded'
                      : ''
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={instructor.name} size="sm" />
                    <div>
                      <p className="text-body text-text-primary">{instructor.name}</p>
                      <p className="text-body-sm text-text-secondary">
                        {instructor.classes} classes today
                      </p>
                    </div>
                  </div>
                  {instructor.status === 'active' ? (
                    <CheckCircle className="h-5 w-5 text-status-success" />
                  ) : (
                    <AlertTriangle className="h-5 w-5 text-status-warning" />
                  )}
                </div>
              ))}
            </div>
          </Card>

          {/* Urgent Renewals */}
          <Card className="border-2 border-status-error/20">
            <CardHeader
              title="Expiring Soon"
              subtitle="Next 7 days"
              action={
                <Link href="/renewals">
                  <Button variant="ghost" size="sm">
                    All
                  </Button>
                </Link>
              }
            />
            <div className="space-y-3 mt-2">
              {upcomingRenewals.map((renewal) => (
                <div
                  key={renewal.id}
                  className="flex items-center justify-between py-2"
                >
                  <div className="flex items-center gap-3">
                    <Avatar name={renewal.name} size="sm" />
                    <div>
                      <p className="text-body text-text-primary">{renewal.name}</p>
                      <p className="text-body-sm text-status-error">
                        {renewal.daysLeft} days left
                      </p>
                    </div>
                  </div>
                  <Link href={`/clients/${renewal.id}`}>
                    <Button variant="secondary" size="sm" icon={RefreshCcw}>
                      Renew
                    </Button>
                  </Link>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>

      {/* Evening Summary Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Revenue Trend */}
        <Card>
          <CardHeader
            title="Weekly Revenue"
            subtitle={`₹${totalWeeklyRevenue.toLocaleString()} this week`}
            action={
              <Link href="/payouts/profit">
                <Button variant="ghost" size="sm" icon={BarChart3}>
                  Profit Summary
                </Button>
              </Link>
            }
          />
          <div className="mt-4">
            <div className="flex items-end justify-between gap-2 h-28">
              {weeklyRevenue.map((day, index) => (
                <div key={day.day} className="flex-1 flex flex-col items-center gap-2">
                  <div className="w-full flex flex-col items-center">
                    <span className="text-xs text-text-secondary mb-1">
                      {(day.amount / 1000).toFixed(0)}K
                    </span>
                    <div
                      className={`w-full rounded-t-md transition-all ${
                        index === todayIndex ? 'bg-terracotta' : 'bg-sage-tint hover:bg-sage-soft'
                      }`}
                      style={{ height: `${(day.amount / maxRevenue) * 60}px` }}
                    />
                  </div>
                  <span
                    className={`text-xs ${
                      index === todayIndex ? 'text-terracotta font-medium' : 'text-text-secondary'
                    }`}
                  >
                    {day.day}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Quick Financial Summary */}
        <Card className="bg-sage-tint border-0">
          <h3 className="text-h3 text-text-primary mb-4">Today's Financial Snapshot</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Collection</span>
              <span className="text-financial text-sage-deep">+₹12,500</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Instructor Payouts (Est.)</span>
              <span className="text-financial text-text-primary">-₹2,000</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-body text-text-secondary">Outstanding Dues</span>
              <span className="text-financial text-terracotta">₹13,500</span>
            </div>
            <div className="pt-4 border-t border-sage-soft">
              <div className="flex items-center justify-between">
                <span className="text-body font-medium text-text-primary">Net Today</span>
                <span className="text-xl font-semibold text-sage-deep">+₹10,500</span>
              </div>
            </div>
          </div>
          <div className="mt-4 pt-4 border-t border-sage-soft">
            <Link href="/payouts/profit">
              <Button variant="secondary" className="w-full">
                View Full Profit Summary
              </Button>
            </Link>
          </div>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Add Client', icon: Users, href: '/clients/new', color: 'bg-sage-tint' },
          { label: 'Record Payment', icon: IndianRupee, href: '/payments/new', color: 'bg-status-success/10' },
          { label: 'Add Lead', icon: Users, href: '/leads/new', color: 'bg-status-info/10' },
          { label: 'View Reports', icon: TrendingUp, href: '/reports', color: 'bg-status-warning/10' },
        ].map((action) => (
          <Link key={action.label} href={action.href}>
            <div
              className={`${action.color} rounded-card p-5 text-center hover:shadow-card-hover transition-all cursor-pointer group`}
            >
              <div className="w-12 h-12 mx-auto rounded-lg bg-white shadow-sm flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <action.icon className="h-6 w-6 text-sage-deep" />
              </div>
              <p className="text-body font-medium text-text-primary">{action.label}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

