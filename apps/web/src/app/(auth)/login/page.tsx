'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Input, Button, Card } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { Lock, Mail, ArrowRight, Sparkles } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [rememberMe, setRememberMe] = useState(false)
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const router = useRouter()
  const { login, isLoading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)

    if (!email || !password) {
      setError('Please enter both email and password.')
      setIsSubmitting(false)
      return
    }

    const result = await login(email, password, rememberMe)

    if (!result.success) {
      setError(result.error || 'Invalid email or password. Please try again.')
    }
    // If successful, AuthContext handles redirection
    setIsSubmitting(false)
  }

  const handleQuickLogin = (emailStr: string) => {
    setEmail(emailStr)
    setPassword('password123')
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
            {/* Input Fields */}
            <div className="space-y-4">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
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
              {isSubmitting ? 'Signing in...' : 'Sign In'}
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

          {/* Quick Login Buttons */}
          <div className="space-y-2">
            {/* Super Admin */}
            <button
              type="button"
              onClick={() => handleQuickLogin('superadmin@astrayoga.com')}
              className="w-full text-left p-3 rounded-lg bg-sage-deep/10 border border-sage-deep/20 hover:bg-sage-deep/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sage-deep" />
                  <span className="text-body-sm font-medium text-sage-deep">Super Admin</span>
                </div>
                <span className="text-body-sm text-text-primary">superadmin@astrayoga.com</span>
              </div>
            </button>

            {/* Org Admin */}
            <button
              type="button"
              onClick={() => handleQuickLogin('admin@astrayoga.com')}
              className="w-full text-left p-3 rounded-lg bg-sage-tint/50 border border-sage-soft hover:bg-sage-tint transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sage-deep" />
                  <span className="text-body-sm font-medium text-sage-deep">Org Admin</span>
                </div>
                <span className="text-body-sm text-text-primary">admin@astrayoga.com</span>
              </div>
            </button>

            {/* Location Manager */}
            <button
              type="button"
              onClick={() => handleQuickLogin('manager@astrayoga.com')}
              className="w-full text-left p-3 rounded-lg bg-status-info/10 border border-status-info/20 hover:bg-status-info/20 transition-colors"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-status-info" />
                  <span className="text-body-sm font-medium text-status-info">Location Manager</span>
                </div>
                <span className="text-body-sm text-text-primary">manager@astrayoga.com</span>
              </div>
            </button>

            <p className="text-center text-body-sm text-text-secondary pt-2">
              Default password: <span className="font-mono font-medium text-sage-deep">password123</span>
            </p>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-body-sm text-text-secondary mt-6">
          AstraYoga Studio Management System · 2026
        </p>
      </div>
    </div>
  )
}

