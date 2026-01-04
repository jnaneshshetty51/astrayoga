'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Phone, ArrowRight, Sparkles } from 'lucide-react'
import { Card, Button, Input } from '@/components/ui'

export default function ClientPortalLoginPage() {
  const router = useRouter()
  const [phone, setPhone] = useState('')
  const [otp, setOtp] = useState('')
  const [step, setStep] = useState<'phone' | 'otp'>('phone')
  const [loading, setLoading] = useState(false)

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    setStep('otp')
    setLoading(false)
  }

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1000))
    router.push('/portal')
    setLoading(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sage-tint via-sand to-sage-soft flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-sage rounded-2xl mb-4">
            <span className="text-white font-semibold text-2xl">A</span>
          </div>
          <h1 className="text-h1 text-text-primary">AstraYoga</h1>
          <p className="text-body text-text-secondary mt-2">Client Portal</p>
        </div>

        <Card className="shadow-lg">
          {step === 'phone' ? (
            <form onSubmit={handleSendOtp}>
              <h2 className="text-h2 text-text-primary text-center mb-2">Welcome Back</h2>
              <p className="text-body text-text-secondary text-center mb-6">
                Enter your phone number to access your account
              </p>

              <div className="space-y-4">
                <div className="relative">
                  <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-text-disabled" />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Enter your phone number"
                    className="w-full pl-12 pr-4 py-3 bg-sand border border-border rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={loading || phone.length < 10}
                >
                  {loading ? 'Sending...' : 'Send OTP'}
                  <ArrowRight className="h-4 w-4 ml-2" />
                </Button>
              </div>

              {/* Test Credentials */}
              <div className="mt-6 p-4 bg-status-info/10 rounded-lg">
                <p className="text-body-sm text-status-info font-medium mb-2">Test Phone Numbers:</p>
                <ul className="text-body-sm text-text-secondary space-y-1">
                  <li>• <code className="bg-white px-1 rounded">9876500008</code> - Neha Gupta</li>
                  <li>• <code className="bg-white px-1 rounded">9876500001</code> - Arjun Reddy</li>
                </ul>
              </div>
            </form>
          ) : (
            <form onSubmit={handleVerifyOtp}>
              <h2 className="text-h2 text-text-primary text-center mb-2">Verify OTP</h2>
              <p className="text-body text-text-secondary text-center mb-6">
                Enter the 6-digit code sent to {phone}
              </p>

              <div className="space-y-4">
                <input
                  type="text"
                  value={otp}
                  onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                  placeholder="Enter OTP"
                  className="w-full px-4 py-3 bg-sand border border-border rounded-button text-body text-center text-xl tracking-widest placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage"
                  maxLength={6}
                  required
                />

                <Button
                  type="submit"
                  variant="primary"
                  className="w-full"
                  disabled={loading || otp.length !== 6}
                >
                  {loading ? 'Verifying...' : 'Verify & Login'}
                </Button>

                <button
                  type="button"
                  onClick={() => {
                    setStep('phone')
                    setOtp('')
                  }}
                  className="w-full text-body-sm text-sage-deep hover:underline"
                >
                  Change phone number
                </button>
              </div>

              {/* Test OTP */}
              <div className="mt-6 p-4 bg-status-info/10 rounded-lg">
                <p className="text-body-sm text-status-info font-medium mb-2">Test OTP:</p>
                <p className="text-body-sm text-text-secondary">
                  Use <code className="bg-white px-1 rounded">123456</code> for testing
                </p>
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  className="mt-2"
                  onClick={() => setOtp('123456')}
                >
                  Fill Test OTP
                </Button>
              </div>
            </form>
          )}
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

