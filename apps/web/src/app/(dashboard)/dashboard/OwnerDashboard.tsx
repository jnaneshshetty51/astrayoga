'use client'

import {
  Calendar,
  Users,
  IndianRupee,
  AlertCircle,
  Clock,
  CheckCircle,
  ArrowRight,
  TrendingUp,
  Bell,
  BarChart3,
  AlertTriangle,
  Loader2,
  ShoppingBag,
  Target,
  Zap
} from 'lucide-react'
import { StatCard, Card, CardHeader, Badge, Button } from '@/components/ui'
import { RetentionCohortChart } from '@/components/analytics'
import Link from 'next/link'
import { useAuth } from '@/contexts/AuthContext'
import { useOwnerDashboardStats } from '@/hooks/useOrganization'
import { useClasses } from '@/hooks/useClasses'
import { useGrowthRecommendations } from '@/hooks/useMonetization'
import { format } from 'date-fns'
import {
  MOCK_OWNER_STATS,
  MOCK_TODAYS_CLASSES,
  MOCK_GROWTH_RECOMMENDATIONS
} from '@/lib/mock-data'

export default function OwnerDashboard() {
  const { user } = useAuth()
  const today = new Date().toISOString().split('T')[0]

  const { data: stats, isLoading: statsLoading } = useOwnerDashboardStats()
  const { data: todaysClasses, isLoading: classesLoading } = useClasses({ date: today })
  const { data: recommendations, isLoading: recsLoading } = useGrowthRecommendations()

  // For demonstration/mock purposes, treat as ACTIVE_PAID if not specified or for the "Active Dashboard" request
  const subscriptionStatus = user?.subscriptionStatus === 'FREE' ? 'FREE' : 'ACTIVE_PAID'

  const isLoading = statsLoading || classesLoading

  if (isLoading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[400px]">
        <Loader2 className="h-8 w-8 text-sage animate-spin mb-4" />
        <p className="text-body text-text-secondary">Loading dashboard...</p>
      </div>
    )
  }

  // Fallbacks for stats
  const dashboardStats = {
    todaysClassCount: stats?.todaysClassCount || MOCK_OWNER_STATS.todaysClassCount,
    expectedRevenue: stats?.expectedRevenue || MOCK_OWNER_STATS.expectedRevenue,
    activeInstructors: stats?.activeInstructors || MOCK_OWNER_STATS.activeInstructors,
    pendingDues: stats?.pendingDues || MOCK_OWNER_STATS.pendingDues,
    pendingDuesCount: stats?.pendingDuesCount || MOCK_OWNER_STATS.pendingDuesCount,
    weeklyRevenue: stats?.weeklyRevenue || MOCK_OWNER_STATS.weeklyRevenue,
    revenueGrowth: stats?.revenueGrowth || MOCK_OWNER_STATS.revenueGrowth,
    projectedMonthlyRevenue: stats?.projectedMonthlyRevenue || MOCK_OWNER_STATS.projectedMonthlyRevenue,
    isPremium: stats?.isPremium || MOCK_OWNER_STATS.isPremium,
    retentionCohorts: stats?.retentionCohorts || MOCK_OWNER_STATS.retentionCohorts,
  }

  // Mock alerts for now (backend doesn't support yet)
  const criticalAlerts: any[] = []

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'ONGOING':
        return <Badge variant="success">In Progress</Badge>
      case 'SCHEDULED':
        return <Badge variant="neutral">Upcoming</Badge>
      case 'COMPLETED':
        return <Badge variant="info">Completed</Badge>
      case 'CANCELLED':
        return <Badge variant="error">Cancelled</Badge>
      default:
        return null
    }
  }

  const classesList = Array.isArray(todaysClasses) && todaysClasses.length > 0
    ? todaysClasses
    : MOCK_TODAYS_CLASSES

  return (
    <div className="space-y-6">
      {/* Trial Banner for Free Users */}
      {subscriptionStatus === 'FREE' && (
        <Card className="bg-gradient-to-r from-sage-deep to-sage p-6 border-none text-white relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/20 transition-all duration-700"></div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center backdrop-blur-md">
                <Zap className="h-6 w-6 text-white fill-white animate-pulse" />
              </div>
              <div>
                <h3 className="text-xl font-bold">Unlock the Full AstraYoga Experience</h3>
                <p className="text-sage-tint text-sm mt-1">
                  Start your 7-day free trial today. No charge, cancel anytime.
                </p>
              </div>
            </div>
            <Link href="/trial/start">
              <Button className="bg-white text-sage-deep hover:bg-sand font-bold px-8 h-12 shadow-xl">
                Start 7-Day Free Trial
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </Card>
      )}

      {/* Page Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Good morning, {user?.name?.split(' ')[0]}</h1>
          <p className="text-body text-text-secondary mt-1">
            {format(new Date(), 'EEEE, MMMM d, yyyy')} · Here's what needs your attention today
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

      <div className={subscriptionStatus === 'FREE' ? 'relative' : ''}>
        {subscriptionStatus === 'FREE' && (
          <div className="absolute inset-0 z-20 bg-white/20 backdrop-blur-[2px] rounded-3xl flex flex-col items-center justify-center p-8 text-center pointer-events-none">
            {/* Overlay content if needed, but we'll mostly use the banner and disabled states */}
          </div>
        )}

        {/* Stats Snapshot */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard
            title="Today's Classes"
            value={dashboardStats.todaysClassCount}
            subtitle="Scheduled for today"
            icon={Calendar}
          />
          <StatCard
            title="Expected Revenue"
            value={`₹${dashboardStats.expectedRevenue.toLocaleString()}`}
            subtitle="From bookings today"
            icon={IndianRupee}
            accent
          />
          <StatCard
            title="Active Instructors"
            value={dashboardStats.activeInstructors}
            subtitle="Scheduled today"
            icon={Users}
          />
          <StatCard
            title="Pending Dues"
            value={`₹${dashboardStats.pendingDues.toLocaleString()}`}
            subtitle={`${dashboardStats.pendingDuesCount} clients pending`}
            icon={AlertCircle}
          />
        </div>

        {/* REVENUE-FIRST MASTERY (Premium Snapshot) */}
        {subscriptionStatus === 'ACTIVE_PAID' && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
            <div className="lg:col-span-2">
              <Card className="bg-gradient-to-br from-indigo-900 via-indigo-800 to-purple-900 border-none shadow-2xl relative overflow-hidden p-6 text-white h-full">
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-40 -mt-40 blur-3xl"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-6">
                    <div>
                      <Badge variant="info" className="bg-white/10 text-white border-white/20 uppercase tracking-widest text-[10px] py-1">Revenue-First Mastery</Badge>
                      <h2 className="text-2xl font-bold mt-2">Financial Snapshot</h2>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] uppercase text-white/50 font-bold tracking-widest">Growth ROI</p>
                      <p className="text-2xl font-bold text-emerald-400">+{dashboardStats.revenueGrowth || 12}%</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <span className="text-white/60 text-sm">Projected Monthly</span>
                        <span className="text-xl font-bold">₹{dashboardStats.projectedMonthlyRevenue?.toLocaleString() || '45,200'}</span>
                      </div>
                      <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                        <div className="h-full bg-emerald-400 w-[75%] shadow-[0_0_10px_rgba(52,211,153,0.5)]"></div>
                      </div>
                      <p className="text-[10px] text-white/40 italic">Masterclass automation is contributing 22% to this growth.</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                        <p className="text-[10px] uppercase text-white/50 mb-1">Weekly Mastery</p>
                        <p className="text-lg font-bold">₹{dashboardStats.weeklyRevenue.toLocaleString()}</p>
                      </div>
                      <div className="bg-white/5 p-4 rounded-2xl border border-white/10">
                        <p className="text-[10px] uppercase text-white/50 mb-1">Direct ROI</p>
                        <p className="text-lg font-bold">4.2x</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </div>

            <Card className="h-full">
              <CardHeader
                title="Client Retention"
                subtitle="Cohort return rates"
              />
              <div className="mt-4">
                <RetentionCohortChart
                  data={dashboardStats.retentionCohorts || []}
                />
              </div>
            </Card>
          </div>
        )}

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
          {/* Today's Schedule */}
          <div className="lg:col-span-2">
            <Card padding="none">
              <div className="p-5 border-b border-border">
                <CardHeader
                  title="Today's Schedule"
                  subtitle={`${classesList.length} classes scheduled`}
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
                {classesList.length > 0 ? (
                  classesList.map((cls) => (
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
                            {format(new Date(cls.startTime), 'h:mm a')} · {cls.instructor?.name}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <div className="text-right">
                          <div className="flex items-center gap-2">
                            <div className="w-16 h-2 bg-sage-tint rounded-full overflow-hidden">
                              <div
                                className={`h-full rounded-full ${(cls._count?.bookings || 0) / cls.capacity >= 0.9
                                  ? 'bg-status-warning'
                                  : 'bg-sage'
                                  }`}
                                style={{
                                  width: `${((cls._count?.bookings || 0) / cls.capacity) * 100}%`,
                                }}
                              />
                            </div>
                            <span className="text-body-sm text-text-secondary">
                              {cls._count?.bookings || 0}/{cls.capacity}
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
                  ))
                ) : (
                  <div className="p-10 text-center">
                    <p className="text-body text-text-secondary">No classes scheduled for today.</p>
                  </div>
                )}
              </div>
            </Card>
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            {/* Weekly Revenue Summary */}
            <Card className="bg-sage-tint border-0">
              <CardHeader
                title="Weekly Revenue"
                subtitle={`₹${dashboardStats.weeklyRevenue.toLocaleString()} last 7 days`}
                action={
                  <Link href="/payouts/profit">
                    <Button variant="ghost" size="sm" icon={BarChart3}>
                      Reports
                    </Button>
                  </Link>
                }
              />
              <div className="mt-4 space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-body text-text-secondary">Expected Today</span>
                  <span className="text-financial text-sage-deep">+₹{dashboardStats.expectedRevenue.toLocaleString()}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-body text-text-secondary">Outstanding</span>
                  <span className="text-financial text-status-error">₹{dashboardStats.pendingDues.toLocaleString()}</span>
                </div>
              </div>
            </Card>

            {/* Quick Actions */}
            <div className={`grid grid-cols-2 gap-4 ${subscriptionStatus === 'FREE' ? 'opacity-50 grayscale' : ''}`}>
              {[
                { label: 'Add Client', icon: Users, href: '/clients/new', color: 'bg-sage-tint' },
                { label: 'Payments', icon: IndianRupee, href: '/payments', color: 'bg-status-success/10' },
                { label: 'New Class', icon: Calendar, href: '/classes/new', color: 'bg-status-info/10' },
                { label: 'Reports', icon: TrendingUp, href: '/reports', color: 'bg-status-warning/10' },
              ].map((action) => (
                <div key={action.label} className="contents">
                  {subscriptionStatus === 'FREE' ? (
                    <div
                      className={`${action.color} rounded-card p-4 text-center cursor-not-allowed`}
                    >
                      <div className="w-10 h-10 mx-auto rounded-lg bg-white shadow-sm flex items-center justify-center mb-2">
                        <action.icon className="h-5 w-5 text-sage-deep" />
                      </div>
                      <p className="text-body-sm font-medium text-text-primary">{action.label}</p>
                    </div>
                  ) : (
                    <Link href={action.href}>
                      <div
                        className={`${action.color} rounded-card p-4 text-center hover:shadow-card-hover transition-all cursor-pointer group`}
                      >
                        <div className="w-10 h-10 mx-auto rounded-lg bg-white shadow-sm flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                          <action.icon className="h-5 w-5 text-sage-deep" />
                        </div>
                        <p className="text-body-sm font-medium text-text-primary">{action.label}</p>
                      </div>
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* Growth Opportunities (Smart Upsells) */}
            <div className="space-y-4">
              <h3 className="text-label uppercase text-text-secondary px-1 font-bold tracking-wider">Growth Opportunities</h3>

              {!recsLoading && recommendations ? (
                (recommendations && recommendations.length > 0 ? recommendations : MOCK_GROWTH_RECOMMENDATIONS).map((rec, i) => {
                  const isUrgent = rec.priority === 'HIGH'
                  const isLocked = subscriptionStatus === 'FREE' && rec.type !== 'UPSELL'

                  return (
                    <div
                      key={i}
                      className={isLocked ? 'relative' : ''}
                    >
                      {isLocked && (
                        <div className="absolute inset-0 z-10 bg-white/40 backdrop-blur-[1px] rounded-card flex items-center justify-center cursor-not-allowed group/locked">
                          <Badge variant="neutral" className="bg-white/80 backdrop-blur-md border tracking-tighter shadow-sm group-hover/locked:scale-110 transition-transform">Locked</Badge>
                        </div>
                      )}
                      <Card
                        className={`${isUrgent
                          ? 'bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg'
                          : rec.type === 'MARKETING'
                            ? 'bg-amber-50 border-amber-100'
                            : rec.type === 'ONBOARDING'
                              ? 'bg-sage/10 border-sage/20'
                              : 'bg-white border-sage/10'
                          } p-4 relative overflow-hidden group hover:shadow-md transition-all cursor-pointer border-none`}
                      >
                        {rec.type !== 'UPSELL' && (
                          <div className="flex items-start gap-3 relative z-10">
                            <div className={`p-2 rounded-xl ${rec.type === 'MARKETING'
                              ? 'bg-amber-100 text-amber-600'
                              : rec.type === 'ONBOARDING'
                                ? 'bg-sage-deep text-white'
                                : 'bg-sage/10 text-sage-deep'
                              }`}>
                              {rec.type === 'MARKETING' ? <Target className="h-5 w-5" /> : rec.type === 'ONBOARDING' ? <Users className="h-5 w-5" /> : <ShoppingBag className="h-5 w-5" />}
                            </div>
                            <div className="flex-1">
                              <p className={`text-body-sm font-bold ${rec.type === 'MARKETING' ? 'text-amber-900' : 'text-text-primary'}`}>{rec.title}</p>
                              <p className={`text-[11px] ${rec.type === 'MARKETING' ? 'text-amber-700' : 'text-text-secondary'} mt-1 leading-relaxed`}>{rec.description}</p>
                              <Link href={rec.actionLink}>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  disabled={isLocked}
                                  className={`${rec.type === 'MARKETING' ? 'text-amber-700 hover:text-amber-900' : 'text-sage-deep hover:text-sage-700'} font-bold p-0 mt-3 h-auto text-[11px] hover:bg-transparent`}
                                >
                                  {rec.actionLabel} <ArrowRight className="ml-1 h-3 w-3 transition-transform group-hover:translate-x-1" />
                                </Button>
                              </Link>
                            </div>
                          </div>
                        )}

                        {rec.type === 'UPSELL' && (
                          <div className="relative z-10">
                            <div className="absolute top-0 right-0 w-24 h-24 bg-white/10 rounded-full -mr-12 -mt-12"></div>
                            <div className="flex items-center gap-2 mb-2">
                              <Zap className="h-4 w-4 text-amber-300 fill-amber-300" />
                              <p className="text-body-sm font-bold uppercase tracking-tight">{rec.title}</p>
                            </div>
                            <p className="text-[11px] text-indigo-100 leading-relaxed">{rec.description}</p>
                            <Link href={rec.actionLink}>
                              <Button size="sm" className="w-full bg-white text-indigo-600 hover:bg-indigo-50 mt-3 h-9 text-[11px] font-bold border-none shadow-md">
                                {rec.actionLabel}
                              </Button>
                            </Link>
                          </div>
                        )}
                      </Card>
                    </div>
                  )
                })
              ) : recsLoading ? (
                Array(2).fill(0).map((_, i) => (
                  <div key={i} className="h-24 animate-pulse bg-sand/20 rounded-card" />
                ))
              ) : (
                <p className="text-body-xs text-text-disabled italic px-1">No opportunistic growth tasks today.</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}


