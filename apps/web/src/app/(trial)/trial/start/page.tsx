'use client'

import React from 'react'
import Link from 'next/link'
import { ArrowRight, CheckCircle, Zap, TrendingUp, BarChart3, Users } from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'

export default function TrialStartPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="text-center mb-12">
                <Badge variant="success" className="mb-4 px-4 py-1 font-bold uppercase tracking-widest bg-sage-deep/10 text-sage-deep border-none">Masterclass Invitation</Badge>
                <h1 className="text-h1 text-text-primary mb-6 md:text-5xl font-bold leading-tight tracking-tight">
                    Unlock the Full <span className="text-sage-deep italic font-light">AstraYoga</span> Suite.
                </h1>
                <p className="text-xl text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    Your journey to a revenue-first yoga empire starts with a 7-day free trial. No commitments, just pure growth.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                {[
                    {
                        title: 'Revenue Hub',
                        desc: 'Real-time financial tracking and automated payouts.',
                        icon: BarChart3,
                        color: 'bg-blue-50 text-blue-600'
                    },
                    {
                        title: 'Growth Smart Tasks',
                        desc: 'AI-driven tasks to fill your next class instantly.',
                        icon: Zap,
                        color: 'bg-amber-50 text-amber-600'
                    },
                    {
                        title: 'Elite CRM',
                        desc: 'Advanced client journey management and retention tools.',
                        icon: Users,
                        color: 'bg-purple-50 text-purple-600'
                    },
                    {
                        title: 'Marketing MaaS',
                        desc: 'One-click content packs and ad management.',
                        icon: TrendingUp,
                        color: 'bg-sage-soft text-sage-deep'
                    }
                ].map((feat, i) => (
                    <Card key={i} className="p-8 border-none bg-white shadow-sm hover:shadow-md transition-all flex gap-6 items-start rounded-[24px]">
                        <div className={`w-12 h-12 rounded-xl ${feat.color} flex items-center justify-center flex-shrink-0`}>
                            <feat.icon className="h-6 w-6" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold text-text-primary mb-2">{feat.title}</h3>
                            <p className="text-body-sm text-text-secondary leading-relaxed">{feat.desc}</p>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="bg-sage-deep rounded-[40px] p-12 text-white relative overflow-hidden shadow-2xl">
                <div className="absolute top-0 right-0 w-80 h-80 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12 text-center md:text-left">
                    <div className="max-w-md">
                        <h2 className="text-3xl font-bold mb-4">Ready to level up?</h2>
                        <p className="text-sage-tint text-lg leading-relaxed">
                            Join the elite circle of studio owners who manage their operations with precision and ease.
                        </p>
                    </div>
                    <Link href="/plans">
                        <Button size="lg" className="h-16 px-10 bg-white text-sage-deep hover:bg-sand font-bold text-lg shadow-xl shrink-0 rounded-2xl border-none">
                            Continue to Plans
                            <ArrowRight className="ml-3 h-5 w-5" />
                        </Button>
                    </Link>
                </div>
            </div>

            <div className="mt-12 text-center">
                <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-4 text-body-xs text-text-muted font-bold uppercase tracking-widest">
                    <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-status-success" /> 7-Day Free Trial</span>
                    <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-status-success" /> Cancel Anytime</span>
                    <span className="flex items-center gap-2"><CheckCircle className="h-4 w-4 text-status-success" /> No Charge Today</span>
                </div>
            </div>
        </div>
    )
}
