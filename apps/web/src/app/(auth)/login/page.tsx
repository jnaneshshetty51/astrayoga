'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Button, Card } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { Phone, Mail, ArrowRight, Sparkles } from 'lucide-react'

export default function LoginPage() {
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [useEmail, setUseEmail] = useState(false)
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    const identifier = useEmail ? email : phone
    if (!identifier) {
      setError(`Please enter your ${useEmail ? 'email' : 'phone number'}.`)
      setIsSubmitting(false)
      return
    }

    const result = await login(identifier, rememberMe)

    if (result.success) {
      router.push('/verify')
    } else {
      setError(result.error || 'User not found. Please check your credentials.')
    }
    setIsSubmitting(false)
  }

  const handleQuickLogin = (identifier: string) => {
    if (useEmail) {
      setEmail(identifier)
    } else {
      setPhone(identifier)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sand via-white to-sage-tint p-4">
      <div className="w-full max-w-md">
        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-sage mx-auto flex items-center justify-center mb-4 shadow-lg">
            <span className="text-white font-bold text-3xl">A</span>
          </div>
          <h1 className="text-h1 text-text-primary">Welcome to AstraYoga</h1>
          <p className="text-body text-text-secondary mt-2">
            Sign in to manage your studio
          </p>
        </div>

        {/* Login Card */}
        <Card className="shadow-card-hover">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Toggle Phone/Email */}
            <div className="flex bg-sage-tint rounded-lg p-1">
              <button
                type="button"
                onClick={() => setUseEmail(false)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-body font-medium transition-all ${
                  !useEmail
                    ? 'bg-white shadow-sm text-sage-deep'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Phone className="h-4 w-4" />
                Phone
              </button>
              <button
                type="button"
                onClick={() => setUseEmail(true)}
                className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-md text-body font-medium transition-all ${
                  useEmail
                    ? 'bg-white shadow-sm text-sage-deep'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                <Mail className="h-4 w-4" />
                Email
              </button>
            </div>

            {/* Input Field */}
            {useEmail ? (
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />
            ) : (
              <Input
                label="Phone Number"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="9876543210"
                required
              />
            )}

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-status-error/10 border border-status-error/20">
                <p className="text-body-sm text-status-error">{error}</p>
              </div>
            )}

            {/* Remember Me */}
            <div className="flex items-center">
              <input
                type="checkbox"
                id="rememberMe"
                checked={rememberMe}
                onChange={(e) => setRememberMe(e.target.checked)}
                className="h-4 w-4 rounded border-sage-deep text-sage focus:ring-sage-deep cursor-pointer"
              />
              <label htmlFor="rememberMe" className="ml-2 text-body-sm text-text-secondary cursor-pointer">
                Remember me for 7 days
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading}
              icon={ArrowRight}
              iconPosition="right"
            >
              {isSubmitting ? 'Sending OTP...' : 'Continue'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-text-secondary">Test Credentials</span>
            </div>
          </div>

          {/* Quick Login Buttons - Phase 4 Roles */}
          <div className="space-y-2">
            {/* Org Admin */}
            <button
              type="button"
              onClick={() => handleQuickLogin(useEmail ? 'admin@astrayoga.com' : '9876543210')}
              className="w-full text-left p-3 rounded-lg bg-sage-tint/50 border border-sage-soft hover:bg-sage-tint transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sage-deep" />
                  <span className="text-body-sm font-medium text-sage-deep">Org Admin</span>
                </div>
                <span className="text-body-sm text-text-primary">
                  {useEmail ? 'admin@astrayoga.com' : '9876543210'}
                </span>
              </div>
              <p className="text-body-sm text-text-secondary mt-1">→ Organization Dashboard</p>
            </button>

            {/* Location Manager */}
            <button
              type="button"
              onClick={() => handleQuickLogin(useEmail ? 'manager@astrayoga.com' : '9876543212')}
              className="w-full text-left p-3 rounded-lg bg-status-info/10 border border-status-info/20 hover:bg-status-info/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-status-info" />
                  <span className="text-body-sm font-medium text-status-info">Location Manager</span>
                </div>
                <span className="text-body-sm text-text-primary">
                  {useEmail ? 'manager@astrayoga.com' : '9876543212'}
                </span>
              </div>
              <p className="text-body-sm text-text-secondary mt-1">→ Location Dashboard (Koramangala)</p>
            </button>

            {/* Finance */}
            <button
              type="button"
              onClick={() => handleQuickLogin(useEmail ? 'finance@astrayoga.com' : '9876543213')}
              className="w-full text-left p-3 rounded-lg bg-status-warning/10 border border-status-warning/20 hover:bg-status-warning/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-status-warning" />
                  <span className="text-body-sm font-medium text-status-warning">Finance</span>
                </div>
                <span className="text-body-sm text-text-primary">
                  {useEmail ? 'finance@astrayoga.com' : '9876543213'}
                </span>
              </div>
              <p className="text-body-sm text-text-secondary mt-1">→ Billing Dashboard</p>
            </button>

            {/* Instructor */}
            <button
              type="button"
              onClick={() => handleQuickLogin(useEmail ? 'instructor@astrayoga.com' : '9876543211')}
              className="w-full text-left p-3 rounded-lg bg-terracotta/10 border border-terracotta/20 hover:bg-terracotta/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-terracotta" />
                  <span className="text-body-sm font-medium text-terracotta">Instructor</span>
                </div>
                <span className="text-body-sm text-text-primary">
                  {useEmail ? 'instructor@astrayoga.com' : '9876543211'}
                </span>
              </div>
              <p className="text-body-sm text-text-secondary mt-1">→ Instructor Dashboard</p>
            </button>

            <p className="text-center text-body-sm text-text-secondary pt-2">
              OTP for all users: <span className="font-mono font-medium text-sage-deep">123456</span>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-body-sm text-text-secondary mt-6">
          AstraYoga Studio Management System · Phase 4 (Scale)
        </p>
      </div>
    </div>
  )
}
