'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Monitor,
  Smartphone,
  Tablet,
  CheckCircle,
  Calendar,
  Clock,
  User,
  CreditCard,
} from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'

// Mock branding settings
const brandSettings = {
  primaryColor: '#6B8E73',
  secondaryColor: '#C9A76C',
  accentColor: '#C17E61',
  logoText: 'AstraYoga',
}

export default function BrandingPreviewPage() {
  const [deviceView, setDeviceView] = useState<'desktop' | 'tablet' | 'mobile'>('desktop')

  const getPreviewWidth = () => {
    switch (deviceView) {
      case 'mobile':
        return 'max-w-[375px]'
      case 'tablet':
        return 'max-w-[768px]'
      default:
        return 'max-w-full'
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings/branding" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">White-Label Preview</h1>
          <p className="text-body text-text-secondary mt-1">
            Preview how clients will see your branded experience
          </p>
        </div>
        <div className="flex items-center gap-2 bg-white rounded-lg border border-border p-1">
          {[
            { id: 'desktop', icon: Monitor },
            { id: 'tablet', icon: Tablet },
            { id: 'mobile', icon: Smartphone },
          ].map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setDeviceView(id as any)}
              className={`p-2 rounded-md transition-all ${
                deviceView === id
                  ? 'bg-sage text-white'
                  : 'text-text-secondary hover:bg-sage-tint'
              }`}
            >
              <Icon className="h-5 w-5" />
            </button>
          ))}
        </div>
      </div>

      {/* Preview Frame */}
      <Card className="p-4 bg-gray-100">
        <div className={`mx-auto transition-all duration-300 ${getPreviewWidth()}`}>
          {/* Browser Chrome */}
          <div className="bg-gray-200 rounded-t-xl p-3 flex items-center gap-3">
            <div className="flex gap-1.5">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full bg-green-400" />
            </div>
            <div className="flex-1 bg-white rounded-lg px-4 py-1.5 text-body-sm text-text-secondary">
              studio.astrayoga.com
            </div>
          </div>

          {/* Preview Content */}
          <div className="bg-white rounded-b-xl shadow-lg overflow-hidden">
            {/* Header */}
            <header
              style={{ backgroundColor: brandSettings.primaryColor }}
              className="p-4 text-white"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-white/20 rounded-lg flex items-center justify-center">
                    <span className="text-lg font-bold">A</span>
                  </div>
                  <span className="text-xl font-semibold">{brandSettings.logoText}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span className="text-sm">Priya S.</span>
                </div>
              </div>
            </header>

            {/* Main Content */}
            <main className="p-6">
              <h2 className="text-xl font-semibold text-text-primary mb-1">Welcome back, Priya!</h2>
              <p className="text-text-secondary mb-6">Ready for your next yoga session?</p>

              {/* Quick Stats */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-semibold" style={{ color: brandSettings.primaryColor }}>12</p>
                  <p className="text-body-sm text-text-secondary">Classes Left</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-semibold" style={{ color: brandSettings.primaryColor }}>24</p>
                  <p className="text-body-sm text-text-secondary">This Month</p>
                </div>
                <div className="p-4 bg-gray-50 rounded-xl text-center">
                  <p className="text-2xl font-semibold text-status-success">Active</p>
                  <p className="text-body-sm text-text-secondary">Membership</p>
                </div>
              </div>

              {/* Upcoming Class */}
              <div className="mb-6">
                <h3 className="text-body font-medium text-text-primary mb-3">Your Next Class</h3>
                <div
                  className="p-4 rounded-xl border-l-4"
                  style={{ borderColor: brandSettings.primaryColor, backgroundColor: `${brandSettings.primaryColor}10` }}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-text-primary">Morning Flow</p>
                      <div className="flex items-center gap-4 mt-2 text-body-sm text-text-secondary">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-4 w-4" />
                          Tomorrow
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          6:00 AM
                        </span>
                      </div>
                    </div>
                    <button
                      className="px-4 py-2 rounded-lg text-white text-sm font-medium"
                      style={{ backgroundColor: brandSettings.primaryColor }}
                    >
                      View Details
                    </button>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="grid grid-cols-2 gap-4">
                <button
                  className="p-4 rounded-xl text-white font-medium"
                  style={{ backgroundColor: brandSettings.primaryColor }}
                >
                  Book a Class
                </button>
                <button
                  className="p-4 rounded-xl font-medium border-2"
                  style={{ borderColor: brandSettings.primaryColor, color: brandSettings.primaryColor }}
                >
                  View Schedule
                </button>
              </div>
            </main>

            {/* Footer */}
            <footer className="p-4 border-t border-border text-center">
              <p className="text-body-sm text-text-disabled">
                Powered by {brandSettings.logoText}
              </p>
            </footer>
          </div>
        </div>
      </Card>

      {/* Validation Checklist */}
      <Card>
        <h3 className="text-body font-medium text-text-primary mb-4">Branding Checklist</h3>
        <div className="space-y-3">
          {[
            { label: 'Logo uploaded', status: true },
            { label: 'Primary color set', status: true },
            { label: 'Custom domain configured', status: true },
            { label: 'Favicon uploaded', status: false },
            { label: 'Email templates customized', status: false },
          ].map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              {item.status ? (
                <CheckCircle className="h-5 w-5 text-status-success" />
              ) : (
                <div className="w-5 h-5 rounded-full border-2 border-text-disabled" />
              )}
              <span className={`text-body ${item.status ? 'text-text-primary' : 'text-text-secondary'}`}>
                {item.label}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-4 pt-4 border-t border-border">
          <Link href="/settings/branding">
            <Button variant="secondary" className="w-full">
              Complete Setup
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  )
}

