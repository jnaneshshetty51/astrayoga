'use client'

import { Share2, Users, IndianRupee, PieChart, Search, Filter, CheckCircle2, XCircle, MoreVertical } from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { MOCK_AFFILIATES } from '@/lib/mock-data'

export default function AffiliatesPage() {
    const requests = [
        { id: '1', name: 'Yoga Today Influencer', studio: 'Universal', amount: '₹12,400', date: '2026-01-05' },
        { id: '2', name: 'Fitness First Affiliate', studio: 'Indiranagar', amount: '₹8,500', date: '2026-01-04' },
    ]

    const affiliates = MOCK_AFFILIATES

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Affiliates & Referrals</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Track referral performance and manage commission payouts.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={PieChart}>Rules</Button>
                    <Button variant="primary">New Program</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Affiliates', value: '156' },
                    { label: 'Active Referrals', value: '1,240' },
                    { label: 'Pending Payouts', value: '₹42,000', color: 'warning' },
                    { label: 'Commission Paid', value: '₹2.4L' },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 border-white/20 shadow-sm">
                        <p className="text-label text-text-secondary">{stat.label}</p>
                        <p className={`text-h3 text-text-primary mt-1 ${stat.color === 'warning' ? 'text-status-warning' : ''}`}>{stat.value}</p>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2">
                    <Card className="overflow-hidden border-white/20">
                        <div className="px-6 py-4 border-b border-sage/10 flex items-center justify-between">
                            <h3 className="text-h3 text-text-primary font-medium">Payout Requests</h3>
                            <Badge variant="warning">5 Pending</Badge>
                        </div>
                        <div className="divide-y divide-sage/5">
                            {requests.map((req) => (
                                <div key={req.id} className="p-6 flex items-center justify-between hover:bg-sage-tint/5 transition-colors">
                                    <div className="flex items-center gap-4">
                                        <div className="w-10 h-10 rounded-full bg-sage/10 flex items-center justify-center">
                                            <Users className="h-5 w-5 text-sage-deep" />
                                        </div>
                                        <div>
                                            <p className="text-body font-medium text-text-primary">{req.name}</p>
                                            <p className="text-body-sm text-text-secondary">{req.date} · via {req.studio}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-6">
                                        <p className="text-body font-semibold text-text-primary">{req.amount}</p>
                                        <div className="flex gap-2">
                                            <Button variant="ghost" size="sm" icon={XCircle} className="text-status-error hover:bg-status-error/10" />
                                            <Button variant="ghost" size="sm" icon={CheckCircle2} className="text-status-success hover:bg-status-success/10" />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <div className="p-4 border-t border-sage/10 bg-sage-tint/20 text-center">
                            <Button variant="ghost" size="sm">View All Requests</Button>
                        </div>
                    </Card>
                </div>

                <Card className="p-6 bg-sage-tint/30 border-sage/10 flex flex-col items-center justify-center text-center">
                    <Share2 className="h-12 w-12 text-sage mb-4" />
                    <h3 className="text-h3 text-text-primary font-medium">Quick Statistics</h3>
                    <p className="text-body-sm text-text-secondary mt-2">
                        Most active referral source: **Instagram Influencer Pack**
                    </p>
                    <p className="text-body-sm text-text-secondary mt-1">
                        Avg. conversion rate: **4.2%**
                    </p>
                    <div className="w-full mt-6 space-y-2">
                        <div className="w-full bg-white rounded-full h-2">
                            <div className="bg-sage h-2 rounded-full w-[70%]"></div>
                        </div>
                        <p className="text-body-xs text-text-secondary">70% of goal reached</p>
                    </div>
                </Card>
            </div>

            {/* Affiliates Table */}
            <Card className="overflow-hidden border-white/20 shadow-xl">
                <div className="p-5 border-b border-sage/10 bg-sage-tint/30 flex justify-between items-center">
                    <h3 className="text-h3 text-text-primary">Affiliate Partners</h3>
                    <div className="relative w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                        <input className="w-full pl-10 pr-4 py-2 bg-white border border-border rounded-lg text-body-sm" placeholder="Search affiliates..." />
                    </div>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-sage-tint/10">
                                <th className="px-6 py-4 text-label text-text-secondary">Partner</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Code</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Referrals</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Total Revenue</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Status</th>
                                <th className="px-6 py-4 text-label text-text-secondary text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sage/5">
                            {affiliates.map((af) => (
                                <tr key={af.id} className="hover:bg-sage-tint/5 transition-colors">
                                    <td className="px-6 py-4 text-body font-medium text-text-primary">{af.name}</td>
                                    <td className="px-6 py-4">
                                        <code className="bg-sand px-2 py-1 rounded text-body-sm text-sage-deep font-mono">{af.code}</code>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">{af.referrals}</td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">₹{af.revenue.toLocaleString()}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={af.status === 'Active' ? 'success' : 'neutral'}>{af.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-right">
                                        <Button variant="ghost" size="sm" icon={MoreVertical} />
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
