'use client'

import { CreditCard, TrendingUp, ArrowUpRight, ArrowDownRight, IndianRupee, Download, Filter, Calendar, Building2 } from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { MOCK_SUBSCRIPTIONS, MOCK_PLATFORM_STATS } from '@/lib/mock-data'

export default function RevenuePage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Subscriptions & Revenue</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Monitor platform ARR, churn, and subscription performance.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Calendar}>Last 30 Days</Button>
                    <Button variant="primary" icon={Download}>Export Report</Button>
                </div>
            </div>

            {/* Metric Cards */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <Card className="p-6 bg-white/50 backdrop-blur-sm border-white/20 shadow-lg">
                    <div className="flex justify-between items-start">
                        <div className="p-2 bg-sage-tint rounded-lg">
                            <IndianRupee className="h-5 w-5 text-sage-deep" />
                        </div>
                        <div className="flex items-center text-status-success text-body-xs font-medium bg-status-success/10 px-2 py-0.5 rounded-full">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            12.5%
                        </div>
                    </div>
                    <p className="text-label text-text-secondary mt-4">Total Revenue</p>
                    <p className="text-h2 text-text-primary mt-1">₹{(MOCK_PLATFORM_STATS.totalRevenue / 100000).toFixed(1)}L</p>
                </Card>

                <Card className="p-6 bg-white/50 backdrop-blur-sm border-white/20 shadow-lg">
                    <div className="flex justify-between items-start">
                        <div className="p-2 bg-sage-tint rounded-lg">
                            <TrendingUp className="h-5 w-5 text-sage-deep" />
                        </div>
                        <div className="flex items-center text-status-success text-body-xs font-medium bg-status-success/10 px-2 py-0.5 rounded-full">
                            <ArrowUpRight className="h-3 w-3 mr-1" />
                            8.2%
                        </div>
                    </div>
                    <p className="text-label text-text-secondary mt-4">Net MRR Growth</p>
                    <p className="text-h2 text-text-primary mt-1">₹3.8L</p>
                </Card>

                <Card className="p-6 bg-white/50 backdrop-blur-sm border-white/20 shadow-lg">
                    <div className="flex justify-between items-start">
                        <div className="p-2 bg-status-error/10 rounded-lg">
                            <ArrowDownRight className="h-5 w-5 text-status-error" />
                        </div>
                        <div className="flex items-center text-status-error text-body-xs font-medium bg-status-error/10 px-2 py-0.5 rounded-full">
                            <ArrowUpRight className="h-3 w-3 mr-1 rotate-90" />
                            1.2%
                        </div>
                    </div>
                    <p className="text-label text-text-secondary mt-4">Churn Rate</p>
                    <p className="text-h2 text-text-primary mt-1">2.4%</p>
                </Card>

                <Card className="p-6 bg-white/50 backdrop-blur-sm border-white/20 shadow-lg">
                    <div className="flex justify-between items-start">
                        <div className="p-2 bg-sage-tint rounded-lg">
                            <CreditCard className="h-5 w-5 text-sage-deep" />
                        </div>
                    </div>
                    <p className="text-label text-text-secondary mt-4">Active Subs</p>
                    <p className="text-h2 text-text-primary mt-1">{MOCK_PLATFORM_STATS.activeOrganizations}</p>
                </Card>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6 h-[300px] flex flex-col items-center justify-center text-center">
                    <TrendingUp className="h-12 w-12 text-sage-soft mb-4" />
                    <h3 className="text-h3 text-text-primary">Revenue Trends</h3>
                    <p className="text-body text-text-secondary max-w-xs mt-2">
                        Detailed revenue chart will appear here once transactional data is aggregated.
                    </p>
                </Card>
                <Card className="p-6 h-[300px] flex flex-col items-center justify-center text-center">
                    <TrendingUp className="h-12 w-12 text-sage-soft mb-4 rotate-180" />
                    <h3 className="text-h3 text-text-primary">Plan Distribution</h3>
                    <p className="text-body text-text-secondary max-w-xs mt-2">
                        Visual breakdown of Starter vs Pro vs Enterprise plans.
                    </p>
                </Card>
            </div>

            {/* Subscriptions Table */}
            <Card className="overflow-hidden border-white/20 shadow-xl">
                <div className="p-5 border-b border-sage/10 bg-sage-tint/30">
                    <h3 className="text-h3 text-text-primary">Recent Subscriptions</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-sage-tint/10">
                                <th className="px-6 py-4 text-label text-text-secondary">Organization</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Status</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Locations</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Clients</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Join Date</th>
                                <th className="px-6 py-4 text-label text-text-secondary text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sage/5">
                            {MOCK_SUBSCRIPTIONS.map((sub) => (
                                <tr key={sub.id} className="hover:bg-sage-tint/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div className="flex items-center gap-3">
                                            <div className="h-8 w-8 bg-sand rounded flex items-center justify-center">
                                                <Building2 className="h-4 w-4 text-text-secondary" />
                                            </div>
                                            <div>
                                                <p className="text-body font-medium text-text-primary">{sub.organization.name}</p>
                                                <p className="text-body-sm text-text-secondary">{sub.organization.email}</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant={sub.status === 'active' ? 'success' : 'warning'}>{sub.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">{sub.locations}</td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">{sub.clients}</td>
                                    <td className="px-6 py-4 text-body-sm text-text-secondary">
                                        {new Date(sub.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="sm">Manage</Button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
