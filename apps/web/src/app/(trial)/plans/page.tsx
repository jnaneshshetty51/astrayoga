'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { CheckCircle, ArrowRight } from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'

const PLANS = [
    {
        id: 'starter',
        name: 'Starter',
        price: '2,499',
        description: 'Perfect for independent instructors and small studios.',
        features: ['Up to 50 clients', 'Basic Scheduling', 'Essential Revenue Hub', '1 Location'],
        popular: false
    },
    {
        id: 'growth',
        name: 'Growth',
        price: '5,999',
        description: 'Scale your revenue with advanced marketing and automation.',
        features: ['Up to 250 clients', 'Full Automation', 'Growth MaaS Access', 'Up to 3 Locations'],
        popular: true
    },
    {
        id: 'pro',
        name: 'Pro',
        price: '12,999',
        description: 'Enterprise-grade features for multi-location empires.',
        features: ['Unlimited Clients', 'Custom Analytics', 'Priority Support', 'Unlimited Locations'],
        popular: false
    }
]

export default function PlansPage() {
    const [selectedPlan, setSelectedPlan] = useState('growth')

    return (
        <div className="max-w-6xl mx-auto px-4 py-16">
            <div className="text-center mb-16">
                <h1 className="text-h2 text-text-primary mb-4 md:text-5xl font-bold tracking-tight">Choose Your Path</h1>
                <p className="text-lg text-text-secondary max-w-2xl mx-auto leading-relaxed">
                    Select the plan that fits your studio's current stage. You can always upgrade as you grow.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-stretch">
                {PLANS.map((plan) => (
                    <Card
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`p-10 rounded-[40px] flex flex-col h-full cursor-pointer transition-all duration-500 relative border-2 ${selectedPlan === plan.id
                                ? 'border-sage-deep shadow-2xl scale-105 z-10 bg-white'
                                : 'border-transparent hover:border-sand/50 shadow-sm bg-white/50'
                            } ${plan.popular && selectedPlan !== plan.id ? 'bg-sand/20' : ''}`}
                    >
                        {plan.popular && (
                            <Badge variant="success" className="absolute top-6 right-6 bg-sage-deep text-white border-none font-bold px-3 py-1">MOST POPULAR</Badge>
                        )}

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-text-primary mb-3">{plan.name}</h3>
                            <div className="flex items-baseline gap-1">
                                <span className="text-4xl font-bold text-text-primary italic">₹{plan.price}</span>
                                <span className="text-text-muted text-sm font-medium tracking-tight">/ month</span>
                            </div>
                        </div>

                        <p className="text-body text-text-secondary mb-10 flex-1 leading-relaxed">
                            {plan.description}
                        </p>

                        <ul className="space-y-5 mb-12">
                            {plan.features.map((feature, i) => (
                                <li key={i} className="flex items-center gap-4">
                                    <CheckCircle className={`h-6 w-6 flex-shrink-0 ${selectedPlan === plan.id ? 'text-sage-deep' : 'text-text-disabled'}`} />
                                    <span className="text-body-sm font-medium text-text-primary tracking-tight">{feature}</span>
                                </li>
                            ))}
                        </ul>

                        <div className={`mt-auto pt-8 border-t ${selectedPlan === plan.id ? 'border-sage/20' : 'border-sand/50'}`}>
                            <div className="flex items-center gap-3">
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${selectedPlan === plan.id ? 'border-sage-deep bg-sage-deep' : 'border-sand bg-white'
                                    }`}>
                                    {selectedPlan === plan.id && <div className="w-2.5 h-2.5 rounded-full bg-white shadow-sm" />}
                                </div>
                                <p className={`text-xs font-bold uppercase tracking-widest ${selectedPlan === plan.id ? 'text-sage-deep' : 'text-text-muted'}`}>
                                    {selectedPlan === plan.id ? 'Selected Plan' : 'Select Plan'}
                                </p>
                            </div>
                        </div>
                    </Card>
                ))}
            </div>

            <div className="mt-20 text-center">
                <Link href={`/billing/authorize?plan=${selectedPlan}`}>
                    <Button size="lg" className="h-16 px-16 bg-text-primary hover:bg-black text-white font-bold text-xl shadow-xl hover:shadow-2xl transition-all shrink-0 rounded-[20px] border-none group">
                        Secure Your 7-Day Trial
                        <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                    </Button>
                </Link>
                <p className="mt-8 text-body text-text-secondary max-w-md mx-auto italic font-medium">
                    No charge today. Auto-billing will only start if you continue after 7 days.
                </p>
            </div>
        </div>
    )
}
