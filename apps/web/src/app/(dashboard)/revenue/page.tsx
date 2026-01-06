'use client'

import {
    BarChart3,
    IndianRupee,
    ShoppingBag,
    Users,
    TrendingUp,
    ArrowUpRight,
    ChevronRight,
    Target,
    Clock,
    Zap,
    Star,
    Loader2
} from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'
import { MOCK_ORG_STATS, MOCK_REVENUE_HISTORY } from '@/lib/mock-data'
import { useAuth } from '@/contexts/AuthContext'
import { useRevenueStats, useRevenueHistory } from '@/hooks/useMonetization'
import Link from 'next/link'
import { format } from 'date-fns'

export default function RevenueHubPage() {
    const { user } = useAuth()
    const { data: statsData, isLoading: statsLoading } = useRevenueStats()
    const { data: historyData, isLoading: historyLoading } = useRevenueHistory({ limit: 5 })

    const stats = [
        {
            title: 'Total Revenue',
            value: `₹${(statsData?.totalRevenue || MOCK_ORG_STATS.monthlyRevenue).toLocaleString()}`,
            change: `+${MOCK_ORG_STATS.revenueGrowth}%`,
            icon: TrendingUp,
            color: 'text-sage'
        },
        {
            title: 'Store Commissions',
            value: `₹${(statsData?.storeCommissions || Math.floor(MOCK_ORG_STATS.monthlyRevenue * 0.15)).toLocaleString()}`,
            change: '+24.1%',
            icon: ShoppingBag,
            color: 'text-amber-500'
        },
        {
            title: 'Active Subscriptions',
            value: statsData?.subscriptionStatus === 'TRIAL_ACTIVE' ? 'Trial' : (statsData?.subscriptionStatus || 'Active'),
            change: 'MoM',
            icon: Zap,
            color: 'text-status-success'
        }
    ]

    const isLoading = statsLoading || historyLoading

    return (
        <div className="space-y-8 animate-fade-in pb-12">
            {/* Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h1 text-text-primary">Revenue Hub</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Standardize your studio's growth and track every revenue stream.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <Button variant="outline" icon={Clock}>History</Button>
                    <Button variant="primary" icon={ArrowUpRight} iconPosition="right">Withdraw Earnings</Button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {stats.map((stat, i) => (
                    <Card key={i} className="group hover:shadow-xl transition-all duration-300 border-none bg-white p-6 relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-24 h-24 bg-sage/5 rounded-full -mr-12 -mt-12 transition-transform group-hover:scale-110"></div>
                        <div className="relative z-10">
                            <div className="flex items-center justify-between mb-4">
                                <div className={`p-2 rounded-xl bg-sand ${stat.color}`}>
                                    <stat.icon className="h-6 w-6" />
                                </div>
                                {isLoading ? (
                                    <Loader2 className="h-4 w-4 animate-spin text-text-disabled" />
                                ) : (
                                    <Badge variant="success" size="sm">{stat.change}</Badge>
                                )}
                            </div>
                            <p className="text-body-sm text-text-secondary">{stat.title}</p>
                            <h2 className="text-h2 text-text-primary mt-1">
                                {isLoading ? '...' : stat.value}
                            </h2>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Growth & Marketing Section */}
                <Card className="p-8 border-none bg-sage text-white relative overflow-hidden">
                    <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/10 rounded-full translate-x-1/2 translate-y-1/2"></div>
                    <div className="relative z-10">
                        <Badge className="bg-white/20 text-white border-0 mb-4 whitespace-nowrap">Marketing ROI: 450%</Badge>
                        <h3 className="text-h2 text-white mb-4 leading-tight">Grow Your Studio,<br />Scale Your Income.</h3>
                        <p className="text-sage-tint mb-8 max-w-sm">
                            Use your earnings to run automated ads and lead generation campaigns directly from AstraYoga.
                        </p>
                        <Link href="/growth">
                            <Button className="bg-white text-sage-deep hover:bg-sage-tint shadow-lg border-0">
                                Explore Marketing Services
                            </Button>
                        </Link>
                    </div>
                </Card>

                {/* Affiliate Store Section */}
                <Card className="p-8 border-none bg-white shadow-xl flex flex-col justify-between">
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="p-2 rounded-xl bg-amber-50 text-amber-500">
                                    <ShoppingBag className="h-6 w-6" />
                                </div>
                                <h3 className="text-h4 text-text-primary font-bold">Your Affiliate Store</h3>
                            </div>
                            <Badge variant="info">Earn 10-25% Margin</Badge>
                        </div>

                        <p className="text-body-sm text-text-secondary leading-relaxed">
                            Sell premium yoga mats, apparel, and digital courses without managing inventory or shipping.
                        </p>

                        <div className="p-4 rounded-2xl bg-sand border border-sage/10 flex items-center justify-between gap-4">
                            <div className="flex-1 overflow-hidden">
                                <p className="text-[10px] text-text-disabled uppercase font-bold tracking-wider mb-1">Your Unique Link</p>
                                <p className="text-body-sm text-sage-deep font-semibold truncate">astrayoga.in/store/{user?.name?.toLowerCase().replace(/\s+/g, '-') || 'studio'}</p>
                            </div>
                            <Button size="sm" variant="outline" className="shrink-0 h-9">Copy</Button>
                        </div>
                    </div>

                    <div className="mt-8 flex items-center justify-between pt-6 border-t border-sand">
                        <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-amber-500 fill-amber-500" />
                            <span className="text-body-xs font-bold text-text-primary">Top Seller This Week</span>
                        </div>
                        <Link href="/store">
                            <Button variant="ghost" size="sm" className="text-sage-deep font-bold p-0 group">
                                View Store <ChevronRight className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1" />
                            </Button>
                        </Link>
                    </div>
                </Card>
            </div>

            {/* Transaction History Table */}
            <Card padding="none" className="overflow-hidden border-none shadow-xl">
                <div className="px-8 py-6 border-b border-sand bg-white flex items-center justify-between">
                    <h3 className="text-h4 text-text-primary font-bold">Recent Revenue</h3>
                    <Button variant="ghost" size="sm">View All</Button>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="bg-sand/30">
                                <th className="px-8 py-4 text-label uppercase text-text-secondary">Source</th>
                                <th className="px-8 py-4 text-label uppercase text-text-secondary">Date</th>
                                <th className="px-8 py-4 text-label uppercase text-text-secondary">Amount</th>
                                <th className="px-8 py-4 text-label uppercase text-text-secondary">Status</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sand">
                            {historyLoading ? (
                                Array(3).fill(0).map((_, i) => (
                                    <tr key={i} className="animate-pulse">
                                        <td colSpan={4} className="px-8 py-5 h-16 bg-sand/10"></td>
                                    </tr>
                                ))
                            ) : (historyData && historyData.length > 0) || MOCK_REVENUE_HISTORY.length > 0 ? (
                                (historyData || MOCK_REVENUE_HISTORY).map((tx) => (
                                    <tr key={tx.id} className="hover:bg-sand/20 transition-colors group">
                                        <td className="px-8 py-5">
                                            <div className="flex items-center gap-3">
                                                <div className={`p-1.5 rounded-lg ${tx.type === 'AFFILIATE' ? 'bg-amber-50 text-amber-500' : 'bg-sage/10 text-sage-deep'}`}>
                                                    {tx.type === 'AFFILIATE' ? <ShoppingBag className="h-4 w-4" /> : <IndianRupee className="h-4 w-4" />}
                                                </div>
                                                <span className="text-body-sm font-medium text-text-primary group-hover:text-sage transition-colors">{tx.source}</span>
                                            </div>
                                        </td>
                                        <td className="px-8 py-5 text-body-sm text-text-secondary">
                                            {format(new Date(tx.date), 'MMM d, h:mm a')}
                                        </td>
                                        <td className="px-8 py-5 text-body-sm font-bold text-text-primary">₹{tx.amount.toLocaleString()}</td>
                                        <td className="px-8 py-5">
                                            <Badge
                                                variant={tx.status === 'SUCCESS' || tx.status === 'COMPLETED' ? 'success' : 'warning'}
                                                size="sm"
                                                className="capitalize"
                                            >
                                                {tx.status.toLowerCase().replace('_', ' ')}
                                            </Badge>
                                        </td>
                                    </tr>
                                ))
                            ) : (
                                <tr>
                                    <td colSpan={4} className="px-8 py-10 text-center text-text-disabled italic">
                                        No recent transactions found.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
