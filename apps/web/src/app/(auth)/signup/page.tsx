'use client'

import { useState, useMemo } from 'react'
import Link from 'next/link'
import { Card, Button, Input } from '@/components/ui'
import {
    ArrowRight,
    ArrowLeft,
    Sparkles,
    Mail,
    Lock,
    User,
    CheckCircle2,
    Building2,
    Phone,
    CreditCard,
    Calendar,
    Zap
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { format, addDays } from 'date-fns'

export default function SignupPage() {
    const [step, setStep] = useState(1) // 1: Account, 2: Summary, 3: Mandate, 4: Success
    const [studioName, setStudioName] = useState('')
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [phone, setPhone] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const { register } = useAuth()

    const trialEndDate = useMemo(() => format(addDays(new Date(), 7), 'do MMMM, yyyy'), [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')

        if (step === 1) {
            if (!studioName || !name || !email || !password || !phone) {
                setError('Please fill in all fields')
                return
            }
            setStep(2)
            return
        }

        if (step === 2) {
            setStep(3)
            return
        }

        if (step === 3) {
            setIsLoading(true)
            try {
                // In Phase 1, we still register the user but the "mandate" is just UI
                const result = await register(name, email, password)
                if (result.success) {
                    setStep(4)
                } else {
                    setError(result.error || 'Registration failed. Please try again.')
                }
            } catch (err) {
                setError('An unexpected error occurred. Please try again later.')
            } finally {
                setIsLoading(false)
            }
        }
    }

    const nextStep = () => {
        setError('')
        if (step === 1 && (!studioName || !name || !email || !password || !phone)) {
            setError('Please fill in all fields')
            return
        }
        setStep(prev => prev + 1)
    }

    const prevStep = () => {
        setError('')
        setStep(prev => prev - 1)
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-sand p-4 relative overflow-hidden">
            {/* Background Decorative Elements */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-sage-tint rounded-full -ml-48 -mt-48 blur-3xl opacity-50"></div>
            <div className="absolute top-1/2 right-0 w-64 h-64 bg-terracotta/5 rounded-full -mr-32 blur-3xl opacity-30"></div>

            <div className="w-full max-w-md relative z-10 animate-fade-in">
                {/* Logo & Header */}
                <div className="text-center mb-10">
                    <Link href="/" className="inline-block group transition-transform hover:scale-105 duration-300">
                        <div className="w-16 h-16 rounded-2xl bg-sage mx-auto flex items-center justify-center mb-4 shadow-lg ring-8 ring-white/50">
                            <span className="text-white font-bold text-3xl">A</span>
                        </div>
                    </Link>

                    {step < 4 ? (
                        <>
                            <h1 className="text-h2 text-text-primary tracking-tight">
                                {step === 1 && "Create Your Studio"}
                                {step === 2 && "Trial Summary"}
                                {step === 3 && "Authorize Trial"}
                            </h1>
                            <div className="flex justify-center gap-2 mt-4">
                                {[1, 2, 3].map(i => (
                                    <div
                                        key={i}
                                        className={`h-1.5 rounded-full transition-all duration-300 ${step === i ? 'w-8 bg-sage' : 'w-2 bg-sage/20'
                                            }`}
                                    />
                                ))}
                            </div>
                        </>
                    ) : (
                        <h1 className="text-h2 text-text-primary tracking-tight">Welcome to AstraYoga!</h1>
                    )}
                </div>

                {/* Main Content Card */}
                <Card className="shadow-2xl bg-white/80 backdrop-blur-xl border-white/20 p-8 overflow-hidden">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {/* Step 1: Account Creation */}
                        {step === 1 && (
                            <div className="space-y-5 animate-slide-in-right">
                                <Input
                                    label="Studio Name"
                                    value={studioName}
                                    onChange={(e) => setStudioName(e.target.value)}
                                    placeholder="Zen Flow Yoga Studio"
                                    required
                                    icon={Building2}
                                />
                                <Input
                                    label="Owner Full Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Nina Williams"
                                    required
                                    icon={User}
                                />
                                <Input
                                    label="Phone Number"
                                    value={phone}
                                    onChange={(e) => setPhone(e.target.value)}
                                    placeholder="+91 98765 43210"
                                    required
                                    icon={Phone}
                                />
                                <Input
                                    label="Email Address"
                                    type="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    placeholder="nina@astrayoga.com"
                                    required
                                    icon={Mail}
                                />
                                <Input
                                    label="Password"
                                    type="password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="••••••••"
                                    required
                                    icon={Lock}
                                />
                            </div>
                        )}

                        {/* Step 2: Trial Summary */}
                        {step === 2 && (
                            <div className="space-y-6 animate-slide-in-right">
                                <div className="p-4 rounded-2xl bg-sage/5 border border-sage/10 space-y-4">
                                    <div className="flex justify-between items-center text-body-sm">
                                        <span className="text-text-secondary">Plan</span>
                                        <span className="font-bold text-sage-deep">Starter Growth Pack</span>
                                    </div>
                                    <div className="flex justify-between items-center text-body-sm">
                                        <span className="text-text-secondary">Trial Duration</span>
                                        <span className="font-bold">7 Days</span>
                                    </div>
                                    <div className="flex justify-between items-center text-body-sm">
                                        <span className="text-text-secondary">Trial Ends On</span>
                                        <span className="font-bold">{trialEndDate}</span>
                                    </div>
                                    <div className="pt-3 border-t border-sage/10 flex justify-between items-center font-bold">
                                        <span className="text-text-primary">Today's Charge</span>
                                        <span className="text-status-success">₹ 0.00</span>
                                    </div>
                                </div>

                                <div className="p-4 rounded-2xl bg-amber-50 border border-amber-100 flex gap-3">
                                    <Zap className="h-5 w-5 text-amber-500 shrink-0" />
                                    <p className="text-body-xs text-amber-800 leading-relaxed">
                                        You won't be charged today. Auto-debit (₹1,499/mo) will start on <strong>{trialEndDate}</strong> unless you cancel before then.
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Step 3: Mandate / Authorization */}
                        {step === 3 && (
                            <div className="space-y-6 animate-slide-in-right">
                                <div className="text-center space-y-2">
                                    <p className="text-body-sm text-text-secondary">Setup your e-mandate for auto-billing</p>
                                </div>

                                <div className="space-y-3">
                                    <button
                                        type="button"
                                        className="w-full p-4 rounded-2xl border-2 border-sage bg-sage/5 flex items-center gap-4 transition-all"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-sage flex items-center justify-center text-white">
                                            <Zap className="h-5 w-5" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-sage-deep">UPI AutoPay</p>
                                            <p className="text-body-xs text-sage-600">Secure & Instant authorization</p>
                                        </div>
                                        <CheckCircle2 className="h-5 w-5 text-sage ml-auto" />
                                    </button>

                                    <button
                                        type="button"
                                        className="w-full p-4 rounded-2xl border border-sage/10 bg-white hover:border-sage/30 flex items-center gap-4 transition-all"
                                    >
                                        <div className="w-10 h-10 rounded-xl bg-sand flex items-center justify-center text-sage-deep">
                                            <CreditCard className="h-5 w-5" />
                                        </div>
                                        <div className="text-left">
                                            <p className="font-bold text-text-primary">Credit / Debit Card</p>
                                            <p className="text-body-xs text-text-secondary">All major banks supported</p>
                                        </div>
                                    </button>
                                </div>

                                <p className="text-[10px] text-text-disabled text-center leading-relaxed px-2">
                                    This is only an authorization. No money will be deducted during the trial period.
                                    You can revoke this mandate anytime from your dashboard.
                                </p>
                            </div>
                        )}

                        {/* Step 4: Success */}
                        {step === 4 && (
                            <div className="text-center py-4 space-y-6 animate-scale-up">
                                <div className="w-20 h-20 rounded-full bg-status-success/10 flex items-center justify-center mx-auto mb-2">
                                    <CheckCircle2 className="h-10 w-10 text-status-success" />
                                </div>
                                <div className="space-y-2">
                                    <h3 className="text-h3 text-text-primary">Trial Started Successfully!</h3>
                                    <p className="text-body-sm text-text-secondary">
                                        Welcome, <strong>{name}</strong>. Your 7-day free access to <strong>{studioName}</strong> dashboard is now active.
                                    </p>
                                </div>
                                <div className="bg-sand/50 p-4 rounded-2xl border border-sage/10 text-left">
                                    <div className="flex justify-between items-center text-body-xs mb-1">
                                        <span className="text-text-secondary">Trial Ends:</span>
                                        <span className="font-bold">{trialEndDate}</span>
                                    </div>
                                    <div className="flex justify-between items-center text-body-xs">
                                        <span className="text-text-secondary">Next Bill:</span>
                                        <span className="font-bold text-sage-deep">₹ 1,499.00</span>
                                    </div>
                                </div>
                                <Link href="/dashboard" className="block">
                                    <Button className="w-full h-12 shadow-lg hover:shadow-sage/20 transition-all">
                                        Go to Dashboard
                                        <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </Link>
                            </div>
                        )}

                        {/* Error Message */}
                        {error && (
                            <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20 text-body-sm text-status-error font-medium animate-shake text-center">
                                {error}
                            </div>
                        )}

                        {/* Navigation Buttons */}
                        {step < 4 && (
                            <div className="flex gap-4 pt-2">
                                {step > 1 && (
                                    <Button
                                        type="button"
                                        variant="outline"
                                        onClick={prevStep}
                                        className="w-1/3 h-12 border-sage/10 hover:bg-sage/5"
                                        icon={ArrowLeft}
                                    >
                                        Back
                                    </Button>
                                )}
                                <Button
                                    type="submit"
                                    className={`${step > 1 ? 'w-2/3' : 'w-full'} h-12 text-lg shadow-lg hover:shadow-sage/20 transition-all duration-300`}
                                    disabled={isLoading}
                                    iconPosition="right"
                                    icon={step < 3 ? ArrowRight : CheckCircle2}
                                >
                                    {isLoading ? 'Processing...' : (
                                        step === 1 ? 'Continue' :
                                            step === 2 ? 'Set Up Free Trial' :
                                                'Authorize & Start'
                                    )}
                                </Button>
                            </div>
                        )}
                    </form>

                    {step === 1 && (
                        <div className="mt-8 pt-6 border-t border-sage/10 text-center">
                            <p className="text-body-sm text-text-secondary">
                                Already using AstraYoga?{' '}
                                <Link href="/login" className="text-sage-deep font-semibold hover:underline">
                                    Sign In
                                </Link>
                            </p>
                        </div>
                    )}
                </Card>

                {/* Footer Badges */}
                {step < 4 && (
                    <div className="mt-10 grid grid-cols-2 gap-4 opacity-80">
                        <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm rounded-2xl p-3 border border-white/50">
                            <div className="w-8 h-8 rounded-lg bg-sage/10 flex items-center justify-center text-sage-deep shrink-0">
                                <Calendar className="h-4 w-4" />
                            </div>
                            <p className="text-[10px] font-bold text-text-primary leading-tight">7 Days Free Trial</p>
                        </div>
                        <div className="flex items-center gap-3 bg-white/40 backdrop-blur-sm rounded-2xl p-3 border border-white/50">
                            <div className="w-8 h-8 rounded-lg bg-sage/10 flex items-center justify-center text-sage-deep shrink-0">
                                <Lock className="h-4 w-4" />
                            </div>
                            <p className="text-[10px] font-bold text-text-primary leading-tight">Secure Authorization</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}
