'use client'

import { Megaphone, Target, ArrowRight, MousePointer2, Percent, Users, Layout, Plus } from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { MOCK_CAMPAIGNS } from '@/lib/mock-data'

export default function MarketingPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Marketing & Growth</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Drive platform growth via campaigns, promo codes, and referral tracking.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Plus}>New Promo Code</Button>
                    <Button variant="primary" icon={Megaphone}>New Campaign</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                    { label: 'Active Campaigns', value: '4', icon: Megaphone },
                    { label: 'Avg. ROI', value: '4.2x', icon: Target },
                    { label: 'Promo Redemptions', value: '1,248', icon: Percent },
                    { label: 'New Signups (Ads)', value: '84', icon: Users },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 border-white/20 shadow-sm">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-sage-tint rounded-lg">
                                <stat.icon className="h-4 w-4 text-sage-deep" />
                            </div>
                            <p className="text-label text-text-secondary">{stat.label}</p>
                        </div>
                        <p className="text-h3 text-text-primary mt-2">{stat.value}</p>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card className="p-6">
                    <h3 className="text-h3 text-text-primary mb-6">Active Campaigns</h3>
                    <div className="space-y-4">
                        {MOCK_CAMPAIGNS.map((camp, i) => (
                            <div key={i} className="p-4 rounded-xl border border-sage/10 bg-sage-tint/5 hover:bg-sage-tint/10 transition-all flex items-center justify-between group">
                                <div className="flex items-center gap-4">
                                    <div className="p-2 bg-white rounded-lg border border-sage/10">
                                        <MousePointer2 className="h-4 w-4 text-sage-deep" />
                                    </div>
                                    <div>
                                        <p className="text-body font-medium text-text-primary">{camp.name}</p>
                                        <p className="text-body-sm text-text-secondary">{camp.channel} · <Badge variant={camp.status === 'Running' ? 'success' : camp.status === 'Draft' ? 'neutral' : 'info'}>{camp.status}</Badge></p>
                                    </div>
                                </div>
                                <div className="text-right flex items-center gap-6">
                                    <div>
                                        <p className="text-body font-semibold text-text-primary">{camp.sent > 0 ? camp.sent.toLocaleString() : '-'}</p>
                                        <p className="text-body-xs text-text-secondary">Sent</p>
                                    </div>
                                    <div>
                                        <p className="text-body font-semibold text-text-primary">{camp.roi}</p>
                                        <p className="text-body-xs text-text-secondary">ROI</p>
                                    </div>
                                    <Button variant="ghost" size="sm" icon={ArrowRight} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6 overflow-hidden relative">
                    <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Layout className="h-32 w-32 text-sage-deep" />
                    </div>
                    <h3 className="text-h3 text-text-primary mb-2">Campaign Attribution</h3>
                    <p className="text-body text-text-secondary max-w-xs">
                        See which channels are driving the most value for AstraYoga.
                    </p>
                    <div className="mt-8 space-y-4">
                        {[
                            { source: 'Direct Search', value: 45 },
                            { source: 'Instagram Ads', value: 30 },
                            { source: 'Referral Program', value: 15 },
                            { source: 'Others', value: 10 },
                        ].map((src, i) => (
                            <div key={i} className="space-y-1">
                                <div className="flex justify-between text-body-xs font-medium">
                                    <span>{src.source}</span>
                                    <span>{src.value}%</span>
                                </div>
                                <div className="w-full bg-sage-tint/20 rounded-full h-1.5 overflow-hidden">
                                    <div
                                        className="bg-sage h-1.5 rounded-full"
                                        style={{ width: `${src.value}%` }}
                                    ></div>
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>
            </div>
        </div>
    )
}
