'use client'

import React, { useState, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { ShieldCheck, Lock, CreditCard, ChevronRight, Loader2, CheckCircle, ArrowRight } from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'
import { OrganizationService } from '@/lib/api/services/organization'
import { useAuth } from '@/contexts/AuthContext'
import { toast } from '@/lib/toast'

function AuthorizeContent() {
    const router = useRouter()
    const searchParams = useSearchParams()
    const planId = searchParams.get('plan') || 'growth'
    const { refreshUser } = useAuth()

    const [isAuthorizing, setIsAuthorizing] = useState(false)
    const [step, setStep] = useState(1) // 1: Info, 2: Simulated Auth, 3: Success

    const handleAuthorize = async () => {
        setIsAuthorizing(true)

        // Simulate payment gateway delay
        await new Promise(resolve => setTimeout(resolve, 2000))

        try {
            const result = await OrganizationService.startTrial()
            if (result.success) {
                await refreshUser()
                setStep(3)
                // Auto redirect after 3 seconds
                setTimeout(() => {
                    router.push('/trial/success')
                }, 3000)
            } else {
                toast.error('Activation failed. Please try again.')
            }
        } catch (error) {
            console.error('Trial start failed:', error)
            toast.error('An error occurred. Please contact support.')
        } finally {
            setIsAuthorizing(false)
        }
    }

    if (step === 3) {
        return (
            <div className="max-w-xl mx-auto px-4 py-32 text-center">
                <div className="w-24 h-24 bg-status-success/10 rounded-full flex items-center justify-center mx-auto mb-8 animate-bounce">
                    <CheckCircle className="h-12 w-12 text-status-success" />
                </div>
                <h1 className="text-h2 text-text-primary mb-4 font-bold tracking-tight">Authorization Successful</h1>
                <p className="text-lg text-text-secondary leading-relaxed font-medium">
                    Your e-mandate has been set up. Redirecting you to the next step...
                </p>
            </div>
        )
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-16">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
                <div className="space-y-10">
                    <div>
                        <Badge variant="neutral" className="mb-4 px-3 py-1 bg-sand text-text-secondary border-none uppercase tracking-widest text-[10px] font-bold">Step 3 of 4</Badge>
                        <h1 className="text-h2 text-text-primary mb-6 font-bold tracking-tight">Set Up E-Mandate</h1>
                        <p className="text-lg text-text-secondary leading-relaxed">
                            To start your trial, we need to authorize a future payment method. You will <span className="text-text-primary font-bold underline decoration-status-success decoration-2 underline-offset-4">not be charged today</span>.
                        </p>
                    </div>

                    <div className="space-y-6">
                        {[
                            { title: '7-Day Free Period', desc: 'Full access to all features until next week.' },
                            { title: 'No Commitment', desc: 'Cancel anytime before the trial ends.' },
                            { title: 'Secure Handling', desc: 'PCI-DSS compliant bank-grade security.' }
                        ].map((item, i) => (
                            <div key={i} className="flex gap-5 items-start">
                                <div className="w-8 h-8 rounded-full bg-status-success/10 flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                                    <ShieldCheck className="h-5 w-5 text-status-success" />
                                </div>
                                <div>
                                    <h4 className="text-base font-bold text-text-primary mb-1">{item.title}</h4>
                                    <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <Card className="p-8 bg-sand/20 border-none rounded-[24px] shadow-sm">
                        <div className="flex justify-between items-center mb-6">
                            <span className="text-xs font-bold text-text-secondary uppercase tracking-widest">Order Summary</span>
                            <Badge variant="info" className="bg-sage-deep text-white border-none text-[10px] font-bold px-2 py-0.5">{planId.toUpperCase()} PLAN</Badge>
                        </div>
                        <div className="space-y-4">
                            <div className="flex justify-between items-center py-2">
                                <span className="text-body-sm text-text-primary font-medium">Trial Start Date</span>
                                <span className="text-body-sm text-text-secondary font-bold">Today</span>
                            </div>
                            <div className="flex justify-between items-center py-2 pb-4 border-b border-sand/50">
                                <span className="text-body-sm text-text-primary font-medium">Trial Amount</span>
                                <span className="text-status-success font-bold text-lg italic">₹0.00</span>
                            </div>
                            <div className="flex justify-between items-center pt-2">
                                <span className="text-body-sm text-text-primary font-bold">Auto-Billing starts</span>
                                <span className="text-body-sm text-sage-deep font-bold">in 7 days</span>
                            </div>
                        </div>
                    </Card>
                </div>

                <div>
                    <Card className="p-10 border-none bg-white shadow-2xl rounded-[40px] sticky top-24 border-2 border-sand/10">
                        <div className="flex items-center gap-3 mb-10">
                            <Lock className="h-4 w-4 text-text-disabled" />
                            <p className="text-[10px] font-bold text-text-disabled uppercase tracking-widest">Secure Bank Authorization</p>
                        </div>

                        <div className="space-y-6 mb-10">
                            <div className="flex flex-col gap-3">
                                <label className="text-[10px] font-bold text-text-secondary uppercase tracking-widest ml-1 opacity-60">Payment Gateway</label>
                                <div className="p-5 bg-sand/10 rounded-2xl border-2 border-sand/20 flex items-center justify-between group hover:border-sage-deep transition-all cursor-pointer">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-md">
                                            <CreditCard className="h-6 w-6 text-text-primary" />
                                        </div>
                                        <span className="text-base font-bold text-text-primary italic tracking-tight">Razorpay E-Mandate</span>
                                    </div>
                                    <ChevronRight className="h-6 w-6 text-text-disabled group-hover:text-sage-deep transition-colors" />
                                </div>
                            </div>
                        </div>

                        <div className="p-5 bg-blue-50/50 rounded-2xl mb-10 flex gap-4 items-start border border-blue-100">
                            <Lock className="h-5 w-5 text-blue-500 mt-1 shrink-0" />
                            <p className="text-[12px] text-blue-700 leading-relaxed italic font-medium">
                                By clicking authorize, you agree to set up a recurring mandate. You can cancel this anytime via the Dashboard.
                            </p>
                        </div>

                        <Button
                            onClick={handleAuthorize}
                            disabled={isAuthorizing}
                            className="w-full h-16 bg-text-primary hover:bg-black text-white font-bold text-xl rounded-[20px] shadow-xl group disabled:opacity-70 border-none transition-all active:scale-95 flex items-center justify-center"
                        >
                            {isAuthorizing ? (
                                <>
                                    <Loader2 className="mr-3 h-6 w-6 animate-spin" />
                                    Authorizing...
                                </>
                            ) : (
                                <>
                                    Authorize & Start
                                    <ArrowRight className="ml-3 h-6 w-6 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </Button>

                        <div className="mt-8 flex items-center justify-center gap-2 opacity-50">
                            <ShieldCheck className="h-3.5 w-3.5 text-text-disabled" />
                            <p className="text-[10px] text-text-disabled font-bold uppercase tracking-tighter">Bank-Grade 256-Bit Protection</p>
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    )
}

export default function AuthorizePage() {
    return (
        <Suspense fallback={
            <div className="min-h-screen flex items-center justify-center">
                <Loader2 className="h-8 w-8 text-sage animate-spin" />
            </div>
        }>
            <AuthorizeContent />
        </Suspense>
    )
}
