'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Input, Button, Card } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { Lock, Mail, ArrowRight, Sparkles, ShieldCheck } from 'lucide-react'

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

    try {
      const result = await login(email, password, rememberMe)
      if (!result.success) {
        setError(result.error || 'Invalid email or password. Please try again.')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again later.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-sand p-4 relative overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sage-tint rounded-full -mr-48 -mt-48 blur-3xl opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-sage-soft rounded-full -ml-48 -mb-48 blur-3xl opacity-30"></div>

      <div className="w-full max-w-md relative z-10 animate-fade-in">
        {/* Logo & Header */}
        <div className="text-center mb-10">
          <Link href="/" className="inline-block group transition-transform hover:scale-105 duration-300">
            <div className="w-20 h-20 rounded-3xl bg-sage mx-auto flex items-center justify-center mb-6 shadow-xl ring-8 ring-white/50">
              <span className="text-white font-bold text-4xl">A</span>
            </div>
          </Link>
          <h1 className="text-h1 text-text-primary tracking-tight">Welcome Back</h1>
          <p className="text-body text-text-secondary mt-3">
            Sign in to manage your studio experience
          </p>
        </div>

        {/* Login Card */}
        <Card className="shadow-2xl bg-white/80 backdrop-blur-xl border-white/20 p-8 animate-slide-up">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Input Fields */}
            <div className="space-y-5">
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

              <div className="space-y-1">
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
                <div className="flex justify-end">
                  <button type="button" className="text-body-sm text-sage-deep hover:text-sage transition-colors">
                    Forgot password?
                  </button>
                </div>
              </div>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 rounded-xl bg-status-error/10 border border-status-error/20 flex items-start gap-3 animate-shake">
                <div className="mt-0.5 text-status-error">
                  <ShieldCheck className="h-4 w-4" />
                </div>
                <p className="text-body-sm text-status-error leading-tight font-medium">{error}</p>
              </div>
            )}

            {/* Remember Me */}
            <div className="flex items-center group cursor-pointer">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  id="rememberMe"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="h-5 w-5 rounded-md border-sage/30 text-sage focus:ring-sage/40 transition-all cursor-pointer bg-white/50"
                />
              </div>
              <label htmlFor="rememberMe" className="ml-3 text-body-sm text-text-secondary cursor-pointer group-hover:text-text-primary transition-colors">
                Stay signed in for 7 days
              </label>
            </div>

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full h-12 text-lg shadow-lg hover:shadow-sage/20 transition-all duration-300"
              disabled={isSubmitting || isLoading}
              icon={ArrowRight}
              iconPosition="right"
              variant="primary"
            >
              {isSubmitting ? 'Signing in...' : 'Sign In'}
            </Button>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-sage/10"></div>
            </div>
            <div className="relative flex justify-center text-body-sm">
              <span className="bg-white/80 px-4 text-text-disabled">New to AstraYoga?</span>
            </div>
          </div>

          {/* Signup Link */}
          <Link href="/signup">
            <Button variant="outline" className="w-full h-12 bg-transparent border-sage/20 hover:bg-sage/5 transition-colors">
              Create an account
            </Button>
          </Link>
        </Card>

        {/* Footer */}
        <div className="mt-12 text-center space-y-4">
          <div className="flex items-center justify-center gap-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-sage" />
              <span className="text-body-xs text-text-muted">Premium Space</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-sage" />
              <span className="text-body-xs text-text-muted">Secure Access</span>
            </div>
          </div>
          <p className="text-body-xs text-text-disabled uppercase tracking-widest font-medium">
            Managed by AstraYoga Systems · 2026
          </p>
        </div>
      </div>
    </div>
  )
}
