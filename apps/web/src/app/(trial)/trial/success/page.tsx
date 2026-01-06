'use client'

import React from 'react'
import Link from 'next/link'
import { CheckCircle, LayoutDashboard, Calendar, TrendingUp, ArrowRight } from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'

export default function TrialSuccessPage() {
    const { user } = useAuth()

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <div className="w-20 h-20 bg-status-success/10 rounded-full flex items-center justify-center mx-auto mb-8 shadow-sm">
                    <CheckCircle className="h-10 w-10 text-status-success" />
                </div>
                <Badge variant="success" className="mb-4 px-4 py-1 bg-sage-deep/10 text-sage-deep border-none font-bold uppercase tracking-widest text-[10px]">Trial Activated</Badge>
                <h1 className="text-h1 text-text-primary mb-6 md:text-5xl font-bold tracking-tight">
                    Welcome to the <span className="text-sage-deep italic font-light">Elite Circle</span>.
                </h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    Your 7-day masterclass has begun. You now have full access to every feature AstraYoga offers.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
                {[
                    { title: 'Full Dashboard', desc: 'Unlock all growth analytics.', icon: LayoutDashboard },
                    { title: 'Revenue Hub', desc: 'Manage payouts & store sales.', icon: TrendingUp },
                    { title: 'Smart Scheduling', desc: 'Full automation suite active.', icon: Calendar }
                ].map((item, i) => (
                    <Card key={i} className="p-8 border-none bg-white shadow-sm flex flex-col items-center text-center rounded-[32px] hover:shadow-md transition-shadow">
                        <div className="w-12 h-12 rounded-xl bg-sand/30 flex items-center justify-center mb-5">
                            <item.icon className="h-6 w-6 text-sage-deep" />
                        </div>
                        <h4 className="font-bold text-text-primary mb-2 italic tracking-tight">{item.title}</h4>
                        <p className="text-[11px] text-text-secondary leading-relaxed font-medium uppercase tracking-wider">{item.desc}</p>
                    </Card>
                ))}
            </div>

            <Card className="p-12 bg-sage-deep text-white rounded-[48px] shadow-2xl relative overflow-hidden flex flex-col items-center text-center border-none">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
                <div className="relative z-10 max-w-xl">
                    <h2 className="text-3xl font-bold mb-6 tracking-tight">Experience AstraYoga.</h2>
                    <p className="text-sage-tint text-lg mb-10 leading-relaxed font-light italic">
                        "We've unlocked all your restricted features. Start by exploring your updated Revenue Hub and Growth opportunities."
                    </p>

                    <Link href="/dashboard">
                        <Button size="lg" className="h-16 px-16 bg-white text-sage-deep hover:bg-sand font-bold text-xl rounded-[20px] shadow-2xl border-none group transition-all active:scale-95 flex items-center justify-center">
                            Go to Dashboard
                            <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                        </Button>
                    </Link>

                    <p className="mt-10 text-[10px] text-sage-tint font-bold uppercase tracking-[0.3em] opacity-40">
                        Trial Ends on {user?.trialEndAt ? new Date(user.trialEndAt).toLocaleDateString() : 'Next Week'}
                    </p>
                </div>
            </Card>

            <div className="mt-20 text-center">
                <p className="text-body-sm text-text-muted italic flex items-center justify-center gap-2">
                    Need help getting started? <span className="text-sage-deep font-bold cursor-pointer hover:underline underline-offset-4 decoration-sage-deep/30">Check out our Launch Guide</span>
                </p>
            </div>
        </div>
    )
}
