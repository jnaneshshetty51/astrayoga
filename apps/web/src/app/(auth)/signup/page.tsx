'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Card, Button, Input } from '@/components/ui'
import { ArrowRight, Sparkles, Mail, Lock, User, CheckCircle2 } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

export default function SignupPage() {
    const [name, setName] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState('')
    const { register } = useAuth()

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setError('')
        setIsLoading(true)

        // Check fields
        if (!name || !email || !password) {
            setError('Please fill in all fields')
            setIsLoading(false)
            return
        }

        try {
            const result = await register(name, email, password)
            if (!result.success) {
                setError(result.error || 'Registration failed. Please try again.')
            }
            // Success is handled by AuthContext (redirect to dashboard)
        } catch (err) {
            setError('An unexpected error occurred. Please try again later.')
        } finally {
            setIsLoading(false)
        }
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
                        <div className="w-20 h-20 rounded-3xl bg-sage mx-auto flex items-center justify-center mb-6 shadow-xl ring-8 ring-white/50">
                            <span className="text-white font-bold text-4xl">A</span>
                        </div>
                    </Link>
                    <h1 className="text-h1 text-text-primary tracking-tight">Create Account</h1>
                    <p className="text-body text-text-secondary mt-3">
                        Begin your journey with AstraYoga
                    </p>
                </div>

                {/* Signup Card */}
                <Card className="shadow-2xl bg-white/80 backdrop-blur-xl border-white/20 p-8 animate-slide-up">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-5">
                            <Input
                                label="Full Name"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Nina Williams"
                                required
                                icon={User}
                                className="bg-white/50 border-sage/10 focus:border-sage focus:ring-sage/20 transition-all duration-200"
                            />

                            <Input
                                label="Email Address"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="nina@astrayoga.com"
                                required
                                icon={Mail}
                                className="bg-white/50 border-sage/10 focus:border-sage focus:ring-sage/20 transition-all duration-200"
                            />

                            <Input
                                label="Password"
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                icon={Lock}
                                className="bg-white/50 border-sage/10 focus:border-sage focus:ring-sage/20 transition-all duration-200"
                            />
                        </div>

                        {/* Error Message */}
                        {error && (
                            <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20 text-body-sm text-status-error font-medium animate-shake">
                                {error}
                            </div>
                        )}

                        <div className="space-y-4">
                            <Button
                                type="submit"
                                className="w-full h-12 text-lg shadow-lg hover:shadow-sage/20 transition-all duration-300"
                                disabled={isLoading}
                                icon={ArrowRight}
                                iconPosition="right"
                                variant="primary"
                            >
                                {isLoading ? 'Processing...' : 'Start Free Trial'}
                            </Button>

                            <p className="text-[11px] text-text-disabled text-center leading-relaxed px-4">
                                By clicking "Start Free Trial", you agree to our Terms of Service and Privacy Policy.
                            </p>
                        </div>
                    </form>

                    <div className="mt-8 pt-6 border-t border-sage/10 text-center">
                        <p className="text-body-sm text-text-secondary">
                            Already have an AstraYoga account?{' '}
                            <Link href="/login" className="text-sage-deep font-semibold hover:underline">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </Card>

                {/* Benefit Badges */}
                <div className="mt-12 grid grid-cols-2 gap-4">
                    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 border border-white/50 flex flex-col items-center text-center">
                        <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center mb-3 text-sage-deep">
                            <CheckCircle2 className="h-6 w-6" />
                        </div>
                        <p className="text-body-xs font-bold text-text-primary">Free for 14 Days</p>
                        <p className="text-[10px] text-text-secondary">No credit card required</p>
                    </div>
                    <div className="bg-white/40 backdrop-blur-sm rounded-2xl p-4 border border-white/50 flex flex-col items-center text-center">
                        <div className="w-10 h-10 rounded-xl bg-sage/10 flex items-center justify-center mb-3 text-sage-deep">
                            <Sparkles className="h-6 w-6" />
                        </div>
                        <p className="text-body-xs font-bold text-text-primary">Premium Support</p>
                        <p className="text-[10px] text-text-secondary">Direct access to experts</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
