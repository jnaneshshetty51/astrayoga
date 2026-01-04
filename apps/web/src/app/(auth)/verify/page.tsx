'use client'

import { useState, useRef, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Button, Card } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'
import { ArrowLeft, CheckCircle, Loader2 } from 'lucide-react'
import Link from 'next/link'

export default function VerifyPage() {
  const [otp, setOtp] = useState<string[]>(new Array(6).fill(''))
  const [error, setError] = useState('')
  const [countdown, setCountdown] = useState(60)
  const [canResend, setCanResend] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const router = useRouter()
  const { verifyOtp, pendingIdentifier, isLoading } = useAuth()

  // Redirect if no pending login
  useEffect(() => {
    if (!pendingIdentifier && !isLoading) {
      router.push('/login')
    }
  }, [pendingIdentifier, isLoading, router])

  useEffect(() => {
    inputRefs.current[0]?.focus()
  }, [])

  useEffect(() => {
    if (countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1000)
      return () => clearTimeout(timer)
    } else {
      setCanResend(true)
    }
  }, [countdown])

  const handleChange = (element: HTMLInputElement, index: number) => {
    if (isNaN(Number(element.value))) return

    const newOtp = [...otp]
    newOtp[index] = element.value[element.value.length - 1] || ''
    setOtp(newOtp)

    // Move to next input if current field is filled
    if (element.value !== '' && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent, index: number) => {
    if (e.key === 'Backspace' && otp[index] === '' && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    const pasteData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pasteData)) return

    const newOtp = pasteData.split('').concat(new Array(6 - pasteData.length).fill(''))
    setOtp(newOtp)
    inputRefs.current[Math.min(pasteData.length, 5)]?.focus()
    e.preventDefault()
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')
    setIsSubmitting(true)
    
    const fullOtp = otp.join('')

    if (fullOtp.length !== 6) {
      setError('Please enter a 6-digit OTP.')
      setIsSubmitting(false)
      return
    }

    const success = await verifyOtp(fullOtp)

    // Note: verifyOtp already handles redirect internally, so we just need to handle errors
    if (!success) {
      setError('Invalid OTP. Please try again.')
      setOtp(new Array(6).fill(''))
      inputRefs.current[0]?.focus()
    }
    // If success, the verifyOtp function will handle the redirect
    setIsSubmitting(false)
  }

  const handleResend = () => {
    setCountdown(60)
    setCanResend(false)
    setError('')
    console.log('Resending OTP...')
  }

  const handleQuickFill = () => {
    const testOtp = ['1', '2', '3', '4', '5', '6']
    setOtp(testOtp)
    inputRefs.current[5]?.focus()
  }

  // Mask the identifier for display
  const getMaskedIdentifier = () => {
    if (!pendingIdentifier) return ''
    if (pendingIdentifier.includes('@')) {
      const [name, domain] = pendingIdentifier.split('@')
      return `${name[0]}***@${domain}`
    }
    return `******${pendingIdentifier.slice(-4)}`
  }

  if (!pendingIdentifier && !isLoading) {
    return null
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-sand via-white to-sage-tint p-4">
      <div className="w-full max-w-md">
        {/* Back Link */}
        <Link
          href="/login"
          className="inline-flex items-center gap-2 text-body text-text-secondary hover:text-text-primary mb-6 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to login
        </Link>

        {/* Logo & Header */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-sage mx-auto flex items-center justify-center mb-4 shadow-lg">
            <CheckCircle className="h-8 w-8 text-white" />
          </div>
          <h1 className="text-h1 text-text-primary">Verify Your Identity</h1>
          <p className="text-body text-text-secondary mt-2">
            Enter the 6-digit code sent to{' '}
            <span className="font-medium text-text-primary">{getMaskedIdentifier()}</span>
          </p>
        </div>

        {/* Verify Card */}
        <Card className="shadow-card-hover">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Input */}
            <div className="flex justify-center gap-2">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    inputRefs.current[index] = el
                  }}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleChange(e.target as HTMLInputElement, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  className={`w-12 h-14 text-center text-xl font-semibold rounded-lg border-2 transition-all duration-200 outline-none ${
                    digit
                      ? 'border-sage bg-sage-tint/50 text-sage-deep'
                      : 'border-border bg-white text-text-primary'
                  } focus:border-sage focus:ring-2 focus:ring-sage/20`}
                />
              ))}
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-3 rounded-lg bg-status-error/10 border border-status-error/20">
                <p className="text-body-sm text-status-error text-center">{error}</p>
              </div>
            )}

            {/* Submit Button */}
            <Button
              type="submit"
              className="w-full"
              disabled={isSubmitting || isLoading || otp.join('').length !== 6}
            >
              {isSubmitting ? (
                <span className="flex items-center justify-center gap-2">
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Verifying...
                </span>
              ) : (
                'Verify & Continue'
              )}
            </Button>

            {/* Resend */}
            <div className="text-center">
              {canResend ? (
                <button
                  type="button"
                  onClick={handleResend}
                  className="text-body text-sage-deep hover:underline font-medium"
                >
                  Resend Code
                </button>
              ) : (
                <p className="text-body-sm text-text-secondary">
                  Resend code in{' '}
                  <span className="font-medium text-text-primary">{countdown}s</span>
                </p>
              )}
            </div>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="bg-white px-3 text-text-secondary">Test Mode</span>
            </div>
          </div>

          {/* Quick Fill */}
          <div className="text-center">
            <button
              type="button"
              onClick={handleQuickFill}
              className="px-4 py-2 rounded-lg bg-sage-tint text-sage-deep text-body-sm font-medium hover:bg-sage-soft transition-colors"
            >
              Fill Test OTP (123456)
            </button>
          </div>
        </Card>

        {/* Footer */}
        <p className="text-center text-body-sm text-text-secondary mt-6">
          Didn't receive the code? Check your spam folder or try resending.
        </p>
      </div>
    </div>
  )
}
