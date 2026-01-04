'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  CreditCard,
  Calendar,
  Clock,
  CheckCircle,
  Star,
  Shield,
  Sparkles,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { useCurrentMembership, useMembershipPlans, useRenewMembership } from '@/hooks/useMemberships'
import { PaymentButton, PaymentHistory } from '@/components/payments'
import { SkeletonCard } from '@/components/ui'
import { Loader2 } from 'lucide-react'

// Mock membership data
const currentMembership = {
  plan: 'Premium Monthly',
  price: 4500,
  startDate: '2026-01-01',
  endDate: '2026-01-31',
  daysRemaining: 29,
  autoRenew: true,
  features: ['Unlimited classes', 'Priority booking', 'Free guest pass/month', 'Locker access'],
}

// Available plans
const availablePlans = [
  {
    id: 1,
    name: 'Basic',
    price: 2500,
    period: 'month',
    features: ['8 classes/month', 'Standard booking', 'Access to all class types'],
    popular: false,
  },
  {
    id: 2,
    name: 'Premium Monthly',
    price: 4500,
    period: 'month',
    features: ['Unlimited classes', 'Priority booking', 'Free guest pass/month', 'Locker access'],
    popular: true,
    current: true,
  },
  {
    id: 3,
    name: 'Premium Quarterly',
    price: 12000,
    period: 'quarter',
    savings: 1500,
    features: ['Unlimited classes', 'Priority booking', 'Free guest pass/month', 'Locker access', '2 free workshops'],
    popular: false,
  },
]

// Payment history
const paymentHistory = [
  { id: 1, date: '2026-01-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
  { id: 2, date: '2025-12-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
  { id: 3, date: '2025-11-01', amount: 4500, plan: 'Premium Monthly', status: 'paid' },
]

export default function MembershipPage() {
  const [showRenewModal, setShowRenewModal] = useState(false)
  const [selectedPlan, setSelectedPlan] = useState<string | null>(null)

  // Fetch membership data
  const { data: currentMembership, isLoading: membershipLoading } = useCurrentMembership()
  const { data: plans, isLoading: plansLoading } = useMembershipPlans()
  const renewMutation = useRenewMembership()

  const isLoading = membershipLoading || plansLoading

  // Transform API data to match UI format
  const membershipData = currentMembership ? {
    plan: currentMembership.plan.name,
    price: currentMembership.plan.price,
    startDate: currentMembership.startDate,
    endDate: currentMembership.endDate,
    daysRemaining: Math.ceil((new Date(currentMembership.endDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)),
    autoRenew: currentMembership.autoRenew,
    features: currentMembership.plan.description.split(', '),
  } : null

  const handleRenewSuccess = () => {
    setShowRenewModal(false)
    setSelectedPlan(null)
    // Toast notification is handled in PaymentButton
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/portal" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-h1 text-text-primary">Membership</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage your membership and billing
          </p>
        </div>
      </div>

      {/* Current Membership Card */}
      {isLoading ? (
        <Card className="text-center py-12">
          <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
          <p className="text-body text-text-secondary">Loading membership...</p>
        </Card>
      ) : membershipData ? (
        <Card className="bg-gradient-to-br from-sage-deep to-sage text-white overflow-hidden relative">
          <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-white/80 text-body-sm">Current Plan</p>
                <h2 className="text-2xl font-semibold mt-1">{membershipData.plan}</h2>
                <div className="flex items-center gap-2 mt-2">
                  <Badge variant="success" size="sm" className="bg-white/20 text-white">
                    Active
                  </Badge>
                  {(currentMembership as any).autoRenew && (
                    <Badge variant="neutral" size="sm" className="bg-white/20 text-white">
                      Auto-renew
                    </Badge>
                  )}
                </div>
              </div>
              <div className="text-right">
                <p className="text-white/80 text-body-sm">Monthly</p>
                <p className="text-3xl font-semibold">₹{(currentMembership as any).price.toLocaleString()}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/20">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/70 text-body-sm">Valid Until</p>
                  <p className="text-body font-medium">{(currentMembership as any).endDate}</p>
                </div>
                <div>
                  <p className="text-white/70 text-body-sm">Days Remaining</p>
                  <p className={`text-body font-medium ${(currentMembership as any).daysRemaining <= 7 ? 'text-status-warning' : ''}`}>
                    {(currentMembership as any).daysRemaining} days
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-4 flex gap-3">
              <Button
                variant="secondary"
                className="flex-1 bg-white text-sage-deep hover:bg-white/90"
                onClick={() => {
                  setSelectedPlan(currentMembership?.planId || null)
                  setShowRenewModal(true)
                }}
              >
                Renew Now
              </Button>
              <Button
                variant="secondary"
                className="bg-white/20 text-white border-white/30 hover:bg-white/30"
              >
                Change Plan
              </Button>
            </div>
          </div>
        </Card>
      ) : (
        <Card className="text-center py-12">
          <p className="text-body text-text-secondary">No active membership</p>
          <Button variant="primary" className="mt-4">Get Started</Button>
        </Card>
      )}

      {/* Features */}
      {membershipData && (
        <Card>
          <CardHeader title="Your Benefits" icon={<Star className="h-5 w-5 text-sage-deep" />} />
          <div className="mt-4 grid grid-cols-2 gap-3">
            {membershipData.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2 p-3 bg-sand rounded-lg">
                <CheckCircle className="h-5 w-5 text-status-success" />
                <span className="text-body text-text-primary">{feature}</span>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* Available Plans */}
      {plans && plans.length > 0 && (
        <div>
          <h2 className="text-h3 text-text-primary mb-4">Available Plans</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {plans.map((plan: any) => {
              const isCurrentPlan = currentMembership?.planId === plan.id
              return (
                <Card
                  key={plan.id}
                  className={`relative ${isCurrentPlan ? 'ring-2 ring-sage' : 'hover:shadow-card-hover'
                    }`}
                >
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge variant="success" size="sm" className="flex items-center gap-1">
                        <Sparkles className="h-3 w-3" />
                        Popular
                      </Badge>
                    </div>
                  )}
                  {isCurrentPlan && (
                    <div className="absolute -top-3 right-4">
                      <Badge variant="info" size="sm">Current</Badge>
                    </div>
                  )}

                  <div className="text-center pt-4">
                    <h3 className="text-h3 text-text-primary">{plan.name}</h3>
                    <div className="mt-2">
                      <span className="text-3xl font-semibold text-text-primary">
                        ₹{plan.price.toLocaleString()}
                      </span>
                      <span className="text-text-secondary">/{plan.period}</span>
                    </div>
                    {plan.savings && (
                      <p className="text-body-sm text-status-success mt-1">
                        Save ₹{plan.savings.toLocaleString()}
                      </p>
                    )}
                  </div>

                  <div className="mt-4 space-y-2">
                    {plan.features.map((feature: any, index: number) => (
                      <div key={index} className="flex items-center gap-2">
                        <CheckCircle className="h-4 w-4 text-status-success flex-shrink-0" />
                        <span className="text-body-sm text-text-secondary">{feature}</span>
                      </div>
                    ))}
                  </div>

                  <Button
                    variant={plan.current ? 'secondary' : 'primary'}
                    className="w-full mt-4"
                    disabled={plan.current}
                  >
                    {plan.current ? 'Current Plan' : 'Select Plan'}
                  </Button>
                </Card>
              )
            })}
          </div>
        </div>
      )}

      {/* Payment History */}
      <PaymentHistory />

      {/* Renew Modal */}
      {showRenewModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <CardHeader
              title="Renew Membership"
              action={
                <button
                  onClick={() => setShowRenewModal(false)}
                  className="text-text-secondary hover:text-text-primary"
                >
                  ✕
                </button>
              }
            />
            <div className="mt-4">
              {selectedPlan && plans && (
                <>
                  {(() => {
                    const selectedPlanData = plans.find(p => p.id === selectedPlan)
                    if (!selectedPlanData) return null

                    return (
                      <>
                        <div className="p-4 bg-sand rounded-lg">
                          <div className="flex justify-between items-center">
                            <div>
                              <p className="text-body font-medium text-text-primary">{selectedPlanData.name}</p>
                              <p className="text-body-sm text-text-secondary">
                                {membershipData
                                  ? `Next billing: ${new Date(new Date(membershipData.endDate).getTime() + 24 * 60 * 60 * 1000).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' })}`
                                  : 'New membership'}
                              </p>
                            </div>
                            <p className="text-xl font-semibold text-text-primary">
                              ₹{selectedPlanData.price.toLocaleString()}
                            </p>
                          </div>
                        </div>

                        <div className="mt-4 flex items-center gap-2 text-body-sm text-text-secondary">
                          <Shield className="h-4 w-4" />
                          <span>Secure payment powered by Razorpay</span>
                        </div>

                        <div className="flex gap-3 mt-6">
                          <Button variant="secondary" className="flex-1" onClick={() => setShowRenewModal(false)}>
                            Cancel
                          </Button>
                          <PaymentButton
                            amount={selectedPlanData.price}
                            membershipPlanId={selectedPlan}
                            membershipId={currentMembership?.id}
                            description={`${membershipData ? 'Renew' : 'Purchase'} ${selectedPlanData.name}`}
                            onSuccess={handleRenewSuccess}
                            className="flex-1"
                          />
                        </div>
                      </>
                    )
                  })()}
                </>
              )}
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

