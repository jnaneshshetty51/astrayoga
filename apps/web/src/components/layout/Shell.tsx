'use client'

import { ReactNode } from 'react'
import { useAuth } from '@/contexts/AuthContext'
import Sidebar from './Sidebar'
import TrialBanner from './TrialBanner'
import { Bell, Search, Loader2 } from 'lucide-react'
import { useRouter } from 'next/navigation'
import { differenceInDays } from 'date-fns'

interface ShellProps {
  children: ReactNode
  title?: string
  subtitle?: string
  actions?: ReactNode
}

export default function Shell({ children, title, subtitle, actions }: ShellProps) {
  const { user, isLoading } = useAuth()
  const router = useRouter()

  const trialDaysRemaining = user?.trialEndAt
    ? Math.max(0, Math.ceil(differenceInDays(new Date(user.trialEndAt), new Date())))
    : 7 // Default to 7 if missing but in trial

  const showTrialBanner = user?.subscriptionStatus === 'TRIAL_ACTIVE'

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
          <p className="text-body text-text-secondary">Loading...</p>
        </div>
      </div>
    )
  }

  // Don't render if no user (AuthContext will redirect)
  if (!user) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center">
        <div className="text-center">
          <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
          <p className="text-body text-text-secondary">Redirecting to login...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-sand">
      {showTrialBanner && (
        <TrialBanner
          daysRemaining={trialDaysRemaining}
          onUpgrade={() => router.push('/settings/billing')}
        />
      )}
      <Sidebar />

      {/* Main Content */}
      <div className="pl-64">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-border sticky top-0 z-10">
          <div className="h-full px-6 flex items-center justify-between">
            {/* Search */}
            <div className="relative w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
              <input
                type="text"
                placeholder="Search classes, clients, instructors..."
                className="w-full pl-10 pr-4 py-2 bg-sand border-0 rounded-button text-body placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage"
              />
            </div>

            {/* Right Actions */}
            <div className="flex items-center gap-4">
              <button className="relative p-2 text-text-secondary hover:bg-sage-tint rounded-button transition-colors">
                <Bell className="h-5 w-5" />
                <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-terracotta rounded-full" />
              </button>
              <div className="flex items-center gap-2 text-body-sm text-text-secondary">
                <span>Welcome,</span>
                <span className="font-medium text-text-primary">{user.name}</span>
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="p-6">
          {/* Page Header */}
          {(title || actions) && (
            <div className="flex items-start justify-between mb-6">
              <div>
                {title && <h1 className="text-h1 text-text-primary">{title}</h1>}
                {subtitle && (
                  <p className="text-body text-text-secondary mt-1">{subtitle}</p>
                )}
              </div>
              {actions && <div className="flex items-center gap-3">{actions}</div>}
            </div>
          )}

          {/* Content */}
          <div className="animate-fade-in">{children}</div>
        </main>
      </div>
    </div>
  )
}
