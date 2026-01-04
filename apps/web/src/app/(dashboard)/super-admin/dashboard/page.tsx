'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
    Building2,
    Users,
    Calendar,
    IndianRupee,
    TrendingUp,
    ArrowUpRight,
    ArrowDownRight,
    Zap,
    Loader2,
    AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, SkeletonCard } from '@/components/ui'
import { usePlatformStats, useSuperAdminOrganizations, usePlatformHealth } from '@/hooks/useSuperAdmin'

function formatTimeAgo(date: string): string {
    const now = new Date()
    const past = new Date(date)
    const diffMs = now.getTime() - past.getTime()
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 60) return `${diffMins} ${diffMins === 1 ? 'minute' : 'minutes'} ago`
    if (diffHours < 24) return `${diffHours} ${diffHours === 1 ? 'hour' : 'hours'} ago`
    if (diffDays < 7) return `${diffDays} ${diffDays === 1 ? 'day' : 'days'} ago`
    return past.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })
}

export default function SuperAdminDashboard() {
    const { data: stats, isLoading: statsLoading, error: statsError } = usePlatformStats('30d')
    const { data: organizations, isLoading: orgsLoading } = useSuperAdminOrganizations({ limit: 5 })
    const { data: health } = usePlatformHealth()

    const isLoading = statsLoading || orgsLoading

    // Get recent organizations (last 4)
    const recentSignups = organizations?.items?.slice(0, 4).map((org: any) => ({
        id: org.id,
        name: org.name,
        city: org.address || 'Unknown',
        joined: formatTimeAgo(org.createdAt),
        status: org.isActive ? 'active' : 'inactive',
    })) || []

    const platformStats = stats ? [
        {
            name: 'Total Organizations',
            value: stats.totalOrganizations,
            change: `+${stats.newSignupsThisMonth}`,
            trend: 'up' as const,
            icon: Building2
        },
        {
            name: 'Active Clients',
            value: stats.totalClients.toLocaleString(),
            change: `+${Math.round(stats.totalClients * 0.1)}`,
            trend: 'up' as const,
            icon: Users
        },
        {
            name: 'Total Bookings',
            value: stats.totalBookings.toLocaleString(),
            change: '+12%',
            trend: 'up' as const,
            icon: Calendar
        },
        {
            name: 'Total Revenue',
            value: `₹${(stats.totalRevenue / 100000).toFixed(1)}L`,
            change: '+8%',
            trend: 'up' as const,
            icon: IndianRupee
        },
    ] : []

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Global Platform Dashboard</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Overview of all organizations and platform-wide performance
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="secondary">Download Report</Button>
                    <Link href="/super-admin/settings">
                        <Button variant="primary">Platform Settings</Button>
                    </Link>
                </div>
            </div>

            {/* Error State */}
            {statsError && (
                <Card className="border-status-error/20 bg-status-error/5">
                    <div className="flex items-center gap-3 p-4">
                        <AlertTriangle className="h-5 w-5 text-status-error" />
                        <div>
                            <p className="text-body font-medium text-status-error">Failed to load platform stats</p>
                            <p className="text-body-sm text-text-secondary">
                                {statsError instanceof Error ? statsError.message : 'Please try again later'}
                            </p>
                        </div>
                    </div>
                </Card>
            )}

            {/* Stats Grid */}
            {isLoading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[1, 2, 3, 4].map((i) => (
                        <SkeletonCard key={i} />
                    ))}
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {platformStats.map((stat) => (
                        <Card key={stat.name}>
                            <div className="flex items-start justify-between">
                                <div className="p-2 bg-sage-tint rounded-lg">
                                    <stat.icon className="h-5 w-5 text-sage-deep" />
                                </div>
                                <div className={`flex items-center gap-1 text-sm font-medium ${stat.trend === 'up' ? 'text-status-success' : 'text-status-error'
                                    }`}>
                                    {stat.change}
                                    {stat.trend === 'up' ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                                </div>
                            </div>
                            <div className="mt-4">
                                <p className="text-body-sm text-text-secondary">{stat.name}</p>
                                <p className="text-2xl font-semibold text-text-primary mt-1">{stat.value}</p>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Recent Signups */}
                <Card className="lg:col-span-2" padding="none">
                    <div className="p-5 border-b border-border">
                        <h3 className="text-h3 text-text-primary">Recent Studio Signups</h3>
                    </div>
                    {orgsLoading ? (
                        <div className="p-5 space-y-4">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="animate-pulse">
                                    <div className="h-16 bg-sand rounded-lg" />
                                </div>
                            ))}
                        </div>
                    ) : recentSignups.length === 0 ? (
                        <div className="p-12 text-center text-text-secondary">
                            No organizations found
                        </div>
                    ) : (
                        <>
                            <div className="divide-y divide-border">
                                {recentSignups.map((signup) => (
                                    <div key={signup.id} className="p-5 flex items-center justify-between hover:bg-sage-tint/30 transition-colors">
                                        <div className="flex items-center gap-4">
                                            <div className="h-10 w-10 bg-sand rounded-lg flex items-center justify-center">
                                                <Building2 className="h-5 w-5 text-text-secondary" />
                                            </div>
                                            <div>
                                                <h4 className="text-body font-medium text-text-primary">{signup.name}</h4>
                                                <p className="text-body-sm text-text-secondary">{signup.city} • Joined {signup.joined}</p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <Badge variant={
                                                signup.status === 'active' ? 'success' : 'error'
                                            }>
                                                {signup.status}
                                            </Badge>
                                            <Button variant="ghost" size="sm">Manage</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                            <div className="p-4 border-t border-border text-center">
                                <Link href="/super-admin/organizations">
                                    <Button variant="ghost" className="text-sage-deep">View All Organizations</Button>
                                </Link>
                            </div>
                        </>
                    )}
                </Card>

                {/* System Health */}
                <div className="space-y-6">
                    <Card>
                        <CardHeader title="System Status" />
                        {health ? (
                            <div className="mt-4 space-y-4">
                                <div className="flex items-center justify-between">
                                    <span className="text-body-sm text-text-primary">Database</span>
                                    <div className="flex items-center gap-2">
                                        <div className={`h-2 w-2 rounded-full ${health.services.database.status === 'operational' ? 'bg-status-success' : 'bg-status-error'}`} />
                                        <span className={`text-xs font-medium uppercase ${health.services.database.status === 'operational' ? 'text-status-success' : 'text-status-error'}`}>
                                            {health.services.database.status}
                                        </span>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-body-sm text-text-primary">API Server</span>
                                    <div className="flex items-center gap-2">
                                        <div className={`h-2 w-2 rounded-full ${health.services.api.status === 'operational' ? 'bg-status-success' : 'bg-status-error'}`} />
                                        <span className={`text-xs font-medium uppercase ${health.services.api.status === 'operational' ? 'text-status-success' : 'text-status-error'}`}>
                                            {health.services.api.status}
                                        </span>
                                    </div>
                                </div>
                                {health.services.database.organizations !== undefined && (
                                    <div className="pt-4 border-t border-border">
                                        <p className="text-body-sm text-text-secondary">
                                            {health.services.database.organizations} organizations
                                        </p>
                                        <p className="text-body-sm text-text-secondary">
                                            {health.services.database.users} users
                                        </p>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="mt-4 flex items-center justify-center py-8">
                                <Loader2 className="h-6 w-6 text-sage animate-spin" />
                            </div>
                        )}
                    </Card>

                    {stats && (
                        <Card className="bg-sand border-none">
                            <div className="flex items-start gap-3">
                                <Zap className="h-5 w-5 text-sage-deep mt-1" />
                                <div>
                                    <h4 className="text-body font-semibold text-text-primary">Platform Overview</h4>
                                    <p className="text-body-sm text-text-secondary mt-1">
                                        Average revenue per organization:
                                        <span className="block text-lg font-bold text-sage-deep mt-1">
                                            ₹{stats.avgRevenuePerOrg > 0 ? (stats.avgRevenuePerOrg / 1000).toFixed(0) : 0}k
                                        </span>
                                    </p>
                                </div>
                            </div>
                        </Card>
                    )}
                </div>
            </div>
        </div>
    )
}

