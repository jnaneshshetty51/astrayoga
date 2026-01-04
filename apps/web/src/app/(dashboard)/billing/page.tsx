'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  CreditCard,
  IndianRupee,
  Download,
  CheckCircle,
  Clock,
  FileText,
  TrendingUp,
  Building2,
  Calendar,
  ChevronRight,
  AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'

// Current plan
const currentPlan = {
  name: 'Business',
  price: 9999,
  billingCycle: 'monthly',
  nextBilling: '2026-02-01',
  features: [
    'Up to 5 locations',
    'Unlimited clients',
    'Automation workflows',
    'Priority support',
    'Custom branding',
  ],
}

// Invoices
const invoices = [
  { id: 1, date: '2026-01-01', amount: 9999, status: 'paid', description: 'Monthly subscription - January 2026' },
  { id: 2, date: '2025-12-01', amount: 9999, status: 'paid', description: 'Monthly subscription - December 2025' },
  { id: 3, date: '2025-11-01', amount: 9999, status: 'paid', description: 'Monthly subscription - November 2025' },
  { id: 4, date: '2025-10-01', amount: 9999, status: 'paid', description: 'Monthly subscription - October 2025' },
]

// Usage stats
const usageStats = {
  locations: { used: 3, limit: 5 },
  clients: { used: 485, limit: 'Unlimited' },
  automations: { used: 5, limit: 20 },
  storage: { used: 2.4, limit: 10, unit: 'GB' },
}

export default function BillingPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-h1 text-text-primary">Billing & Subscription</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage your subscription and view invoices
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/billing/usage">
            <Button variant="secondary">View Usage</Button>
          </Link>
          <Link href="/billing/contracts">
            <Button variant="secondary">Contracts</Button>
          </Link>
        </div>
      </div>

      {/* Current Plan */}
      <Card className="bg-gradient-to-br from-sage to-sage-deep text-white">
        <div className="flex items-start justify-between">
          <div>
            <Badge variant="warning" size="sm" className="mb-3">Current Plan</Badge>
            <h2 className="text-2xl font-semibold">{currentPlan.name}</h2>
            <p className="text-white/80 mt-1">
              ₹{currentPlan.price.toLocaleString()}/month
            </p>
          </div>
          <Button variant="secondary" className="bg-white text-sage-deep hover:bg-white/90">
            Upgrade Plan
          </Button>
        </div>

        <div className="mt-6 pt-6 border-t border-white/20">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {currentPlan.features.map((feature, index) => (
              <div key={index} className="flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-white/80" />
                <span className="text-body-sm text-white/90">{feature}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6 flex items-center gap-2 text-white/80">
          <Clock className="h-4 w-4" />
          <span className="text-body-sm">
            Next billing: {new Date(currentPlan.nextBilling).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
          </span>
        </div>
      </Card>

      {/* Usage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Locations</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageStats.locations.used}/{usageStats.locations.limit}
              </p>
            </div>
            <Building2 className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className="h-full bg-sage rounded-full"
                style={{ width: `${(usageStats.locations.used / usageStats.locations.limit) * 100}%` }}
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Active Clients</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageStats.clients.used}
              </p>
            </div>
            <Badge variant="success" size="sm">{usageStats.clients.limit}</Badge>
          </div>
          <p className="text-body-sm text-text-secondary mt-4">No limits on your plan</p>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Automations</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageStats.automations.used}/{usageStats.automations.limit}
              </p>
            </div>
            <TrendingUp className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className="h-full bg-sage rounded-full"
                style={{ width: `${(usageStats.automations.used / usageStats.automations.limit) * 100}%` }}
              />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-start justify-between">
            <div>
              <p className="text-body-sm text-text-secondary">Storage</p>
              <p className="text-2xl font-semibold text-text-primary mt-1">
                {usageStats.storage.used}/{usageStats.storage.limit} {usageStats.storage.unit}
              </p>
            </div>
            <FileText className="h-6 w-6 text-sage/50" />
          </div>
          <div className="mt-4">
            <div className="w-full h-2 bg-sage-tint rounded-full">
              <div
                className="h-full bg-sage rounded-full"
                style={{ width: `${(usageStats.storage.used / usageStats.storage.limit) * 100}%` }}
              />
            </div>
          </div>
        </Card>
      </div>

      {/* Invoices */}
      <Card padding="none">
        <div className="p-5 border-b border-border flex items-center justify-between">
          <CardHeader title="Invoices" subtitle="Your billing history" />
          <Button variant="secondary" size="sm" icon={Download}>
            Export All
          </Button>
        </div>
        <div className="divide-y divide-border">
          {invoices.map((invoice) => (
            <div key={invoice.id} className="p-5 hover:bg-sage-tint/30 transition-colors flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="p-2 bg-sage-tint rounded-lg">
                  <FileText className="h-5 w-5 text-sage-deep" />
                </div>
                <div>
                  <p className="text-body font-medium text-text-primary">{invoice.description}</p>
                  <p className="text-body-sm text-text-secondary">
                    {new Date(invoice.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="text-right">
                  <p className="text-body font-medium text-text-primary">₹{invoice.amount.toLocaleString()}</p>
                  <Badge variant="success" size="sm">{invoice.status}</Badge>
                </div>
                <Button variant="ghost" size="sm" icon={Download}>
                  PDF
                </Button>
              </div>
            </div>
          ))}
        </div>
      </Card>

      {/* Payment Method */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <Card>
          <CardHeader title="Payment Method" />
          <div className="mt-4 flex items-center gap-4 p-4 bg-sand rounded-lg">
            <div className="p-3 bg-white rounded-lg">
              <CreditCard className="h-6 w-6 text-sage-deep" />
            </div>
            <div>
              <p className="text-body font-medium text-text-primary">•••• •••• •••• 4242</p>
              <p className="text-body-sm text-text-secondary">Expires 12/2027</p>
            </div>
          </div>
          <Button variant="secondary" className="mt-4 w-full">
            Update Payment Method
          </Button>
        </Card>

        <Card>
          <CardHeader title="Billing Address" />
          <div className="mt-4 p-4 bg-sand rounded-lg">
            <p className="text-body text-text-primary">AstraYoga Studios</p>
            <p className="text-body-sm text-text-secondary mt-1">
              123 Main Street, Koramangala<br />
              Bangalore, Karnataka 560034<br />
              India
            </p>
            <p className="text-body-sm text-text-secondary mt-2">
              GSTIN: 29ABCDE1234F1Z5
            </p>
          </div>
          <Button variant="secondary" className="mt-4 w-full">
            Update Address
          </Button>
        </Card>
      </div>
    </div>
  )
}

