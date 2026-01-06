'use client'

import { Lock, Shield, ShieldCheck, ShieldAlert, Key, Eye, Ban, Search } from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'
import { MOCK_AUDIT_LOGS } from '@/lib/mock-data'

export default function SecurityPage() {
    const events = MOCK_AUDIT_LOGS.items.map(log => ({
        id: log.id,
        event: log.action + ' ' + log.resource,
        user: log.user,
        studio: log.organization,
        time: 'Recently',
        severity: log.action === 'Delete' || log.action.includes('Suspended') ? 'High' : 'Info'
    }))

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">Compliance & Security</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Monitor security events, manage suspensions, and enforce platform safety.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Key}>Access Keys</Button>
                    <Button variant="primary" icon={ShieldCheck}>Run System Scan</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Security Score', value: '94/100', color: 'success' },
                    { label: 'Active Sessions', value: '428' },
                    { label: 'Blocked IPs', value: '12', color: 'error' },
                    { label: 'Pending KYC', value: '5', color: 'warning' },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 border-white/20 shadow-sm">
                        <p className="text-label text-text-secondary">{stat.label}</p>
                        <p className={`text-h3 text-text-primary mt-1 ${stat.color === 'success' ? 'text-status-success' : stat.color === 'error' ? 'text-status-error' : stat.color === 'warning' ? 'text-status-warning' : ''
                            }`}>{stat.value}</p>
                    </Card>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <Card className="lg:col-span-2 overflow-hidden border-white/20">
                    <div className="px-6 py-4 border-b border-sage/10 bg-status-error/5 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <ShieldAlert className="h-5 w-5 text-status-error" />
                            <h3 className="text-h3 text-text-primary font-medium">Critical Security Events</h3>
                        </div>
                        <Button variant="ghost" size="sm">View All</Button>
                    </div>
                    <div className="divide-y divide-sage/5">
                        {events.map((ev) => (
                            <div key={ev.id} className="p-6 hover:bg-sage-tint/5 transition-colors flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <div className={`w-10 h-10 rounded-full flex items-center justify-center ${ev.severity === 'High' ? 'bg-status-error/10 text-status-error' : ev.severity === 'Medium' ? 'bg-status-warning/10 text-status-warning' : 'bg-sage-tint text-sage-deep'
                                        }`}>
                                        <Shield className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-body font-medium text-text-primary">{ev.event}</p>
                                        <p className="text-body-sm text-text-secondary">
                                            {ev.user} · {ev.time}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex gap-2">
                                    <Button variant="ghost" size="sm" icon={Eye} />
                                    <Button variant="ghost" size="sm" icon={Ban} className="text-status-error hover:bg-status-error/10" />
                                </div>
                            </div>
                        ))}
                    </div>
                </Card>

                <Card className="p-6 bg-sage-deep text-white border-none shadow-xl">
                    <ShieldCheck className="h-12 w-12 text-sage-soft mb-6" />
                    <h3 className="text-h3 font-medium">Platform Integrity</h3>
                    <p className="text-body-sm text-white/70 mt-4 leading-relaxed">
                        Automatic threat detection is currently active.
                        No critical vulnerabilities detected in the last 24 hours.
                    </p>
                    <div className="mt-8 space-y-4">
                        <div className="flex items-center justify-between text-body-sm">
                            <span className="text-white/60">SSL Certificate</span>
                            <span className="text-status-success font-medium">Valid</span>
                        </div>
                        <div className="flex items-center justify-between text-body-sm">
                            <span className="text-white/60">Database Encryption</span>
                            <span className="text-status-success font-medium">AES-256</span>
                        </div>
                        <div className="flex items-center justify-between text-body-sm">
                            <span className="text-white/60">WAF Status</span>
                            <span className="text-status-success font-medium">Protected</span>
                        </div>
                    </div>
                </Card>
            </div>
        </div>
    )
}
