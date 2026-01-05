'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Phone, ArrowRight, Sparkles } from 'lucide-react'
import { Card, Button, Input } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'

export default function ClientPortalLoginPage() {
  const router = useRouter()
  const { login, isLoading: authLoading } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setLoading(true)

    try {
      const result = await login(email, password)
      if (result.success) {
        router.push('/portal')
      } else {
        setError(result.error || 'Invalid email or password')
      }
    } catch (err) {
      setError('An unexpected error occurred. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-tint via-sand to-sage-soft flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sage rounded-2xl mb-4 shadow-lg">
            <span className="text-white font-semibold text-2xl">A</span>
          </div>
          <h1 className="text-h1 text-text-primary">AstraYoga</h1>
          <p className="text-body text-text-secondary mt-2">Client Portal</p>
        </div>

        <Card className="shadow-lg p-8">
          <form onSubmit={handleSubmit}>
            <h2 className="text-h2 text-text-primary text-center mb-2">Welcome Back</h2>
            <p className="text-body text-text-secondary text-center mb-8">
              Sign in to your account
            </p>

            <div className="space-y-6">
              <Input
                label="Email Address"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
              />

              <Input
                label="Password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />

              {error && (
                <div className="p-3 rounded-lg bg-status-error/10 border border-status-error/20">
                  <p className="text-body-sm text-status-error text-center">{error}</p>
                </div>
              )}

              <Button
                type="submit"
                variant="primary"
                className="w-full"
                disabled={loading || authLoading}
              >
                {loading || authLoading ? 'Signing in...' : 'Sign In'}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </div>
          </form>
        </Card>

        {/* Features */}
        <div className="mt-8 grid grid-cols-3 gap-4 text-center">
          <div className="p-3">
            <div className="w-10 h-10 mx-auto bg-white rounded-xl flex items-center justify-center mb-2">
              <Sparkles className="h-5 w-5 text-sage-deep" />
            </div>
            <p className="text-body-sm text-text-secondary">Book Classes</p>
          </div>
          <div className="p-3">
            <div className="w-10 h-10 mx-auto bg-white rounded-xl flex items-center justify-center mb-2">
              <Phone className="h-5 w-5 text-sage-deep" />
            </div>
            <p className="text-body-sm text-text-secondary">View Schedule</p>
          </div>
          <div className="p-3">
            <div className="w-10 h-10 mx-auto bg-white rounded-xl flex items-center justify-center mb-2">
              <ArrowRight className="h-5 w-5 text-sage-deep" />
            </div>
            <p className="text-body-sm text-text-secondary">Track Progress</p>
          </div>
        </div>

        {/* Admin Link */}
        <p className="text-center mt-8 text-body-sm text-text-secondary">
          Studio staff?{' '}
          <Link href="/login" className="text-sage-deep hover:underline">
            Login to admin panel
          </Link>
        </p>
      </div>
    </div>
  )
}

