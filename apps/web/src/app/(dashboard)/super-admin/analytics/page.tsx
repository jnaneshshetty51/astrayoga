'use client'

import { BarChart, Activity, Users, Building2, TrendingUp, Calendar, Download, RefreshCw } from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { MOCK_PLATFORM_STATS } from '@/lib/mock-data'

export default function AnalyticsPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Platform Analytics</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Real-time usage and performance metrics across the entire ecosystem.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={RefreshCw}>Refresh</Button>
                    <Button variant="primary" icon={Download}>Export Data</Button>
                </div>
            </div>

            {/* Analytics Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 p-6 min-h-[400px] flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <h3 className="text-h3 text-text-primary font-medium">Active Usage (DAU/MAU)</h3>
                        <div className="flex gap-2">
                            <Badge variant="success">Online: 428</Badge>
                        </div>
                    </div>
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <Activity className="h-16 w-16 text-sage-soft mb-6 animate-pulse" />
                        <p className="text-body text-text-secondary max-w-sm">
                            Live usage heatmap and activity charts will populate as soon as backend streaming is enabled.
                        </p>
                    </div>
                </Card>

                <div className="space-y-6">
                    <Card className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-2 bg-sage-tint rounded-lg">
                                <Users className="h-5 w-5 text-sage-deep" />
                            </div>
                            <div>
                                <p className="text-label text-text-secondary">Total Clients</p>
                                <p className="text-h3 text-text-primary">{MOCK_PLATFORM_STATS.totalClients.toLocaleString()}</p>
                            </div>
                        </div>
                        <div className="w-full bg-sage-tint/30 rounded-full h-1.5">
                            <div className="bg-sage h-1.5 rounded-full w-[85%]"></div>
                        </div>
                        <p className="text-body-xs text-status-success mt-2 font-medium">+15% vs last month</p>
                    </Card>

                    <Card className="p-6">
                        <div className="flex items-center gap-4 mb-4">
                            <div className="p-2 bg-sage-tint rounded-lg">
                                <Building2 className="h-5 w-5 text-sage-deep" />
                            </div>
                            <div>
                                <p className="text-label text-text-secondary">Active Studios</p>
                                <p className="text-h3 text-text-primary">{MOCK_PLATFORM_STATS.activeOrganizations}</p>
                            </div>
                        </div>
                        <div className="w-full bg-sage-tint/30 rounded-full h-1.5">
                            <div className="bg-sage h-1.5 rounded-full w-[60%]"></div>
                        </div>
                        <p className="text-body-xs text-status-success mt-2 font-medium">+4 new this week</p>
                    </Card>

                    <Card className="p-6 bg-sage-deep text-white">
                        <p className="text-label text-white/70">Conversion Rate</p>
                        <p className="text-h2 text-white mt-1">18.4%</p>
                        <p className="text-body-xs text-white/60 mt-4">Trial to Paid (Avg)</p>
                    </Card>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                    { title: 'Feature Usage', desc: 'Top: Class Booking (82%)', icon: TrendingUp },
                    { title: 'Retention Cohorts', desc: `Average: ${MOCK_PLATFORM_STATS.retentionCohorts?.[0].retention[1]}% (Month 1)`, icon: Calendar },
                    { title: 'Global Heatmap', desc: 'Top Region: Bangalore (45%)', icon: BarChart },
                ].map((item, i) => (
                    <Card key={i} className="p-6 hover:bg-sage-tint/10 transition-colors cursor-pointer border-white/20">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white border border-sage/10 rounded-xl shadow-sm">
                                <item.icon className="h-5 w-5 text-sage-deep" />
                            </div>
                            <div>
                                <h4 className="text-body font-medium text-text-primary">{item.title}</h4>
                                <p className="text-body-sm text-text-secondary mt-0.5">{item.desc}</p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    )
}
