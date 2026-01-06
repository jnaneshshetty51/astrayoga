'use client'

import { Wrench, Zap, Sliders, Globe, Cpu, Save, RefreshCw } from 'lucide-react'
import { Button, Card, Badge, Input } from '@/components/ui'

export default function ConfigPage() {
    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">System & Configuration</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Global platform variables, feature flags, and engine settings.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={RefreshCw}>Reset Defaults</Button>
                    <Button variant="primary" icon={Save}>Save All Changes</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <Zap className="h-5 w-5 text-sage-deep" />
                        <h3 className="text-h3 text-text-primary font-medium">Feature Flags</h3>
                    </div>
                    <div className="space-y-4">
                        {[
                            { id: 'ai-insights', name: 'AI Insights Engine', status: 'Experimental', enabled: true },
                            { id: 'mkt-store', name: 'Marketplace Store', status: 'Stable', enabled: true },
                            { id: 'multi-currency', name: 'Multi-Currency Payments', status: 'Beta', enabled: false },
                            { id: 'bulk-actions', name: 'Bulk Studio Onboarding', status: 'Stable', enabled: true },
                        ].map((flag) => (
                            <div key={flag.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-sage-tint/5 transition-colors">
                                <div>
                                    <p className="text-body font-medium text-text-primary">{flag.name}</p>
                                    <p className="text-body-xs text-text-secondary mt-0.5">ID: {flag.id} · <span className="font-medium">{flag.status}</span></p>
                                </div>
                                <div className={`w-12 h-6 rounded-full p-1 cursor-pointer transition-colors ${flag.enabled ? 'bg-sage' : 'bg-gray-300'}`}>
                                    <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${flag.enabled ? 'translate-x-6' : 'translate-x-0'}`} />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <Sliders className="h-5 w-5 text-sage-deep" />
                        <h3 className="text-h3 text-text-primary font-medium">Engine Limits</h3>
                    </div>
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <label className="text-label text-text-secondary">Default Trial Duration (Days)</label>
                            <Input type="number" defaultValue={7} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-label text-text-secondary">Max Instructors per Basic Plan</label>
                            <Input type="number" defaultValue={3} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-label text-text-secondary">Global API Rate Limit (Req/min)</label>
                            <Input type="number" defaultValue={100} />
                        </div>
                        <div className="space-y-2">
                            <label className="text-label text-text-secondary">Platform Commission %</label>
                            <Input type="number" defaultValue={5} />
                        </div>
                    </div>
                </Card>

                <Card className="p-6">
                    <div className="flex items-center gap-3 mb-6">
                        <Globe className="h-5 w-5 text-sage-deep" />
                        <h3 className="text-h3 text-text-primary font-medium">Regional Rules</h3>
                    </div>
                    <p className="text-body-sm text-text-secondary mb-4">
                        Manage GST/VAT compliance and localized currency formatting.
                    </p>
                    <div className="space-y-2">
                        <Button variant="outline" className="w-full justify-start gap-3">
                            <span className="w-6 h-4 bg-gray-100 rounded text-[10px] flex items-center justify-center font-bold">IN</span>
                            India (GST Enabled)
                        </Button>
                        <Button variant="outline" className="w-full justify-start gap-3 text-text-disabled">
                            <span className="w-6 h-4 bg-gray-100 rounded text-[10px] flex items-center justify-center font-bold">US</span>
                            USA (Sales Tax - COMING SOON)
                        </Button>
                    </div>
                </Card>

                <Card className="p-6 bg-sage-tint/30 flex flex-col items-center justify-center text-center border-dashed border-2 border-sage/20">
                    <Cpu className="h-12 w-12 text-sage-soft mb-4" />
                    <h3 className="text-h3 text-text-primary">System Health</h3>
                    <p className="text-body-sm text-text-secondary mt-2">
                        Resources: **12% CPU / 45% RAM**
                    </p>
                    <p className="text-body-sm text-text-secondary mt-1">
                        Uptime: **99.98%**
                    </p>
                    <Button variant="ghost" size="sm" className="mt-4">Download Debug Logs</Button>
                </Card>
            </div>
        </div>
    )
}
