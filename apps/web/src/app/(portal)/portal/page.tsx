'use client'

import Link from 'next/link'
import {
  Calendar,
  Clock,
  CreditCard,
  CheckCircle,
  Bell,
  ChevronRight,
  CalendarCheck,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Mock client data
const clientInfo = {
  name: 'Neha Gupta',
  memberSince: 'Jan 2024',
  plan: 'Premium Monthly',
  validUntil: 'Jan 31, 2026',
  daysRemaining: 29,
  classesAttended: 48,
  classesThisMonth: 8,
}

// Upcoming classes
const upcomingClasses = [
  { id: 1, name: 'Morning Flow', date: 'Tomorrow', time: '6:00 AM', instructor: 'Priya Sharma', status: 'confirmed' },
  { id: 2, name: 'Power Yoga', date: 'Jan 4', time: '7:30 AM', instructor: 'Arjun Reddy', status: 'confirmed' },
  { id: 3, name: 'Meditation', date: 'Jan 5', time: '6:30 PM', instructor: 'Vikram Joshi', status: 'waitlist' },
]

// Notifications
const notifications = [
  { id: 1, message: 'Your membership expires in 29 days. Renew now to get 10% off!', type: 'warning', action: '/portal/membership' },
  { id: 2, message: 'Morning Flow class confirmed for tomorrow at 6 AM.', type: 'success', action: null },
]

export default function ClientPortalPage() {
  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-sage to-sage-deep rounded-2xl p-6 text-white">
        <h1 className="text-h1">Welcome back, {clientInfo.name.split(' ')[0]}!</h1>
        <p className="text-white/80 mt-1">You&apos;ve attended {clientInfo.classesThisMonth} classes this month. Keep it up! 🧘</p>
        <div className="flex items-center gap-4 mt-4">
          <Link href="/portal/book">
            <Button variant="secondary" className="bg-white text-sage-deep hover:bg-white/90">
              Book a Class
            </Button>
          </Link>
          <Link href="/portal/schedule">
            <Button variant="secondary" className="bg-white/20 text-white border-white/30 hover:bg-white/30">
              View Schedule
            </Button>
          </Link>
        </div>
      </div>

      {/* Notifications */}
      {notifications.length > 0 && (
        <div className="space-y-2">
          {notifications.map((notif) => (
            <div
              key={notif.id}
              className={`flex items-center justify-between p-4 rounded-lg ${
                notif.type === 'warning' ? 'bg-status-warning/10' : 'bg-status-success/10'
              }`}
            >
              <div className="flex items-center gap-3">
                <Bell className={`h-5 w-5 ${
                  notif.type === 'warning' ? 'text-status-warning' : 'text-status-success'
                }`} />
                <p className="text-body text-text-primary">{notif.message}</p>
              </div>
              {notif.action && (
                <Link href={notif.action}>
                  <Button variant="ghost" size="sm">View</Button>
                </Link>
              )}
            </div>
          ))}
        </div>
      )}

      {/* Quick Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="text-center">
          <div className="inline-flex p-3 bg-sage-tint rounded-xl mb-2">
            <Calendar className="h-6 w-6 text-sage-deep" />
          </div>
          <p className="text-2xl font-semibold text-text-primary">{clientInfo.classesAttended}</p>
          <p className="text-body-sm text-text-secondary">Total Classes</p>
        </Card>
        <Card className="text-center">
          <div className="inline-flex p-3 bg-sage-tint rounded-xl mb-2">
            <CalendarCheck className="h-6 w-6 text-sage-deep" />
          </div>
          <p className="text-2xl font-semibold text-text-primary">{clientInfo.classesThisMonth}</p>
          <p className="text-body-sm text-text-secondary">This Month</p>
        </Card>
        <Card className="text-center">
          <div className="inline-flex p-3 bg-status-success/10 rounded-xl mb-2">
            <CreditCard className="h-6 w-6 text-status-success" />
          </div>
          <p className="text-2xl font-semibold text-text-primary">{clientInfo.plan}</p>
          <p className="text-body-sm text-text-secondary">Current Plan</p>
        </Card>
        <Card className="text-center">
          <div className={`inline-flex p-3 rounded-xl mb-2 ${
            clientInfo.daysRemaining <= 7 ? 'bg-status-warning/10' : 'bg-sage-tint'
          }`}>
            <Clock className={`h-6 w-6 ${
              clientInfo.daysRemaining <= 7 ? 'text-status-warning' : 'text-sage-deep'
            }`} />
          </div>
          <p className="text-2xl font-semibold text-text-primary">{clientInfo.daysRemaining}</p>
          <p className="text-body-sm text-text-secondary">Days Left</p>
        </Card>
      </div>

      {/* Upcoming Classes */}
      <Card>
        <CardHeader
          title="Upcoming Classes"
          action={
            <Link href="/portal/schedule">
              <Button variant="ghost" size="sm">View All</Button>
            </Link>
          }
        />
        <div className="mt-4 divide-y divide-border">
          {upcomingClasses.map((cls) => (
            <div key={cls.id} className="py-4 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-sage-tint rounded-xl flex flex-col items-center justify-center">
                  <span className="text-body-sm font-medium text-sage-deep">{cls.date.split(' ')[0]}</span>
                  {cls.date.includes(' ') && (
                    <span className="text-xs text-sage-deep">{cls.date.split(' ')[1]}</span>
                  )}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{cls.name}</h3>
                    {cls.status === 'waitlist' && (
                      <Badge variant="warning" size="sm">Waitlist</Badge>
                    )}
                  </div>
                  <p className="text-body-sm text-text-secondary">
                    {cls.time} • {cls.instructor}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {cls.status === 'confirmed' && (
                  <CheckCircle className="h-5 w-5 text-status-success" />
                )}
                <Link href={`/portal/schedule`}>
                  <ChevronRight className="h-5 w-5 text-text-disabled" />
                </Link>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <Link href="/portal/book">
            <Button variant="primary" className="w-full">Book Another Class</Button>
          </Link>
        </div>
      </Card>

      {/* Membership Card */}
      <Card className="bg-gradient-to-br from-sage-deep to-sage text-white">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-white/80 text-body-sm">Membership</p>
            <h2 className="text-h2 mt-1">{clientInfo.plan}</h2>
            <p className="text-white/80 text-body-sm mt-2">Member since {clientInfo.memberSince}</p>
          </div>
          <div className="text-right">
            <p className="text-white/80 text-body-sm">Valid Until</p>
            <p className="text-xl font-semibold">{clientInfo.validUntil}</p>
          </div>
        </div>
        <div className="mt-6 pt-4 border-t border-white/20 flex items-center justify-between">
          <p className="text-white/80">
            {clientInfo.daysRemaining <= 7 ? '⚠️ ' : ''}
            {clientInfo.daysRemaining} days remaining
          </p>
          <Link href="/portal/membership">
            <Button variant="secondary" className="bg-white text-sage-deep hover:bg-white/90" size="sm">
              Renew Now
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

