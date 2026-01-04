'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import {
  Building2,
  UserCircle,
  Calendar,
  Users,
  IndianRupee,
  ArrowRight,
  ArrowLeft,
  Check,
  Sparkles,
} from 'lucide-react'
import { Button, Card, Input } from '@/components/ui'

const steps = [
  { id: 1, title: 'Create Studio', icon: Building2 },
  { id: 2, title: 'Add Instructor', icon: UserCircle },
  { id: 3, title: 'First Class', icon: Calendar },
  { id: 4, title: 'First Client', icon: Users },
  { id: 5, title: 'First Payment', icon: IndianRupee },
]

export default function OnboardingPage() {
  const router = useRouter()
  const [currentStep, setCurrentStep] = useState(1)
  const [loading, setLoading] = useState(false)

  // Form states
  const [studio, setStudio] = useState({
    name: '',
    address: '',
    city: '',
    openTime: '06:00',
    closeTime: '21:00',
  })
  const [instructor, setInstructor] = useState({ name: '', phone: '' })
  const [classInfo, setClassInfo] = useState({
    name: '',
    time: '',
    instructor: '',
  })
  const [client, setClient] = useState({ name: '', phone: '', membership: '' })
  const [payment, setPayment] = useState({ amount: '', mode: 'UPI' })

  const handleNext = () => {
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1)
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleComplete = async () => {
    setLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 1500))
    router.push('/dashboard')
  }

  const renderStep = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-4">
            <Input
              label="Studio Name"
              placeholder="e.g., Astra Yoga Studio"
              value={studio.name}
              onChange={(e) => setStudio({ ...studio, name: e.target.value })}
              required
            />
            <Input
              label="Address"
              placeholder="Street address"
              value={studio.address}
              onChange={(e) => setStudio({ ...studio, address: e.target.value })}
            />
            <Input
              label="City"
              placeholder="e.g., Bangalore"
              value={studio.city}
              onChange={(e) => setStudio({ ...studio, city: e.target.value })}
            />
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Opening Time
                </label>
                <input
                  type="time"
                  value={studio.openTime}
                  onChange={(e) =>
                    setStudio({ ...studio, openTime: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-border rounded-input text-body focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>
              <div>
                <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                  Closing Time
                </label>
                <input
                  type="time"
                  value={studio.closeTime}
                  onChange={(e) =>
                    setStudio({ ...studio, closeTime: e.target.value })
                  }
                  className="w-full px-4 py-3 bg-white border border-border rounded-input text-body focus:outline-none focus:ring-2 focus:ring-sage"
                />
              </div>
            </div>
          </div>
        )

      case 2:
        return (
          <div className="space-y-4">
            <Input
              label="Instructor Name"
              placeholder="e.g., Ananya Sharma"
              value={instructor.name}
              onChange={(e) =>
                setInstructor({ ...instructor, name: e.target.value })
              }
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={instructor.phone}
              onChange={(e) =>
                setInstructor({ ...instructor, phone: e.target.value })
              }
              required
            />
            <p className="text-body-sm text-text-secondary">
              Your instructor will receive an SMS to access their portal.
            </p>
          </div>
        )

      case 3:
        return (
          <div className="space-y-4">
            <Input
              label="Class Name"
              placeholder="e.g., Morning Flow Yoga"
              value={classInfo.name}
              onChange={(e) =>
                setClassInfo({ ...classInfo, name: e.target.value })
              }
              required
            />
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Class Time
              </label>
              <input
                type="time"
                value={classInfo.time}
                onChange={(e) =>
                  setClassInfo({ ...classInfo, time: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body focus:outline-none focus:ring-2 focus:ring-sage"
                required
              />
            </div>
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Assign Instructor
              </label>
              <select
                value={classInfo.instructor}
                onChange={(e) =>
                  setClassInfo({ ...classInfo, instructor: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body focus:outline-none focus:ring-2 focus:ring-sage"
              >
                <option value="">Select instructor</option>
                <option value="1">
                  {instructor.name || 'Instructor 1'}
                </option>
              </select>
            </div>
          </div>
        )

      case 4:
        return (
          <div className="space-y-4">
            <Input
              label="Client Name"
              placeholder="e.g., Arjun Reddy"
              value={client.name}
              onChange={(e) => setClient({ ...client, name: e.target.value })}
              required
            />
            <Input
              label="Phone Number"
              type="tel"
              placeholder="+91 98765 43210"
              value={client.phone}
              onChange={(e) => setClient({ ...client, phone: e.target.value })}
              required
            />
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Membership Plan
              </label>
              <select
                value={client.membership}
                onChange={(e) =>
                  setClient({ ...client, membership: e.target.value })
                }
                className="w-full px-4 py-3 bg-white border border-border rounded-input text-body focus:outline-none focus:ring-2 focus:ring-sage"
              >
                <option value="">Select plan</option>
                <option value="monthly">Monthly Unlimited - ₹4,500</option>
                <option value="quarterly">Quarterly Pack - ₹12,000</option>
                <option value="10class">10-Class Pack - ₹3,000</option>
              </select>
            </div>
          </div>
        )

      case 5:
        return (
          <div className="space-y-4">
            <Input
              label="Payment Amount"
              type="number"
              placeholder="e.g., 4500"
              value={payment.amount}
              onChange={(e) =>
                setPayment({ ...payment, amount: e.target.value })
              }
              required
            />
            <div>
              <label className="block text-body-sm font-medium text-text-primary mb-1.5">
                Payment Mode
              </label>
              <div className="grid grid-cols-2 gap-3">
                {['UPI', 'Cash', 'Card', 'Bank Transfer'].map((mode) => (
                  <button
                    key={mode}
                    type="button"
                    onClick={() => setPayment({ ...payment, mode })}
                    className={`px-4 py-3 rounded-input border text-body transition-all ${
                      payment.mode === mode
                        ? 'border-sage bg-sage-tint text-sage-deep font-medium'
                        : 'border-border text-text-secondary hover:border-sage-soft'
                    }`}
                  >
                    {mode}
                  </button>
                ))}
              </div>
            </div>
            <p className="text-body-sm text-text-secondary">
              This payment will be recorded for {client.name || 'the client'}.
            </p>
          </div>
        )

      default:
        return null
    }
  }

  return (
    <div className="min-h-screen bg-sand flex flex-col">
      {/* Header */}
      <header className="h-16 bg-white border-b border-border">
        <div className="h-full max-w-3xl mx-auto px-6 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-lg bg-sage flex items-center justify-center">
              <Sparkles className="h-5 w-5 text-white" />
            </div>
            <span className="text-h3 text-text-primary">AstraYoga</span>
          </div>
          <p className="text-body-sm text-text-secondary">
            Step {currentStep} of 5
          </p>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="bg-white border-b border-border">
        <div className="max-w-3xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                      currentStep > step.id
                        ? 'bg-sage text-white'
                        : currentStep === step.id
                        ? 'bg-sage-tint text-sage-deep border-2 border-sage'
                        : 'bg-sage-tint/50 text-text-disabled'
                    }`}
                  >
                    {currentStep > step.id ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <step.icon className="h-5 w-5" />
                    )}
                  </div>
                  <span
                    className={`text-body-sm mt-2 ${
                      currentStep >= step.id
                        ? 'text-text-primary'
                        : 'text-text-disabled'
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`w-16 h-0.5 mx-2 mt-[-1.5rem] ${
                      currentStep > step.id ? 'bg-sage' : 'bg-sage-soft'
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Content */}
      <main className="flex-1 flex items-center justify-center p-6">
        <Card className="w-full max-w-lg animate-fade-in">
          <div className="mb-6">
            <h1 className="text-h1 text-text-primary">
              {steps[currentStep - 1].title}
            </h1>
            <p className="text-body text-text-secondary mt-1">
              {currentStep === 1 && "Let's set up your yoga studio"}
              {currentStep === 2 && 'Add your first instructor to get started'}
              {currentStep === 3 && 'Schedule your first class'}
              {currentStep === 4 && 'Register your first client'}
              {currentStep === 5 && 'Record your first payment'}
            </p>
          </div>

          {renderStep()}

          {/* Actions */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
            {currentStep > 1 ? (
              <Button variant="ghost" icon={ArrowLeft} onClick={handleBack}>
                Back
              </Button>
            ) : (
              <div />
            )}

            {currentStep < 5 ? (
              <Button
                variant="primary"
                icon={ArrowRight}
                iconPosition="right"
                onClick={handleNext}
              >
                Continue
              </Button>
            ) : (
              <Button
                variant="primary"
                icon={Check}
                loading={loading}
                onClick={handleComplete}
              >
                Complete Setup
              </Button>
            )}
          </div>
        </Card>
      </main>
    </div>
  )
}

