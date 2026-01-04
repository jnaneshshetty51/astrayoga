'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Home,
  Calendar,
  Clock,
  User,
  CreditCard,
  LogOut,
} from 'lucide-react'

const portalNavigation = [
  { name: 'Home', href: '/portal', icon: Home },
  { name: 'My Schedule', href: '/portal/schedule', icon: Calendar },
  { name: 'Book Class', href: '/portal/book', icon: Clock },
  { name: 'Attendance', href: '/portal/attendance', icon: User },
  { name: 'Membership', href: '/portal/membership', icon: CreditCard },
]

export default function PortalLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="min-h-screen bg-sand">
      {/* Header */}
      <header className="bg-white border-b border-border sticky top-0 z-50">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/portal" className="flex items-center gap-2">
              <div className="w-8 h-8 bg-sage rounded-lg flex items-center justify-center">
                <span className="text-white font-semibold">A</span>
              </div>
              <span className="text-body font-semibold text-text-primary">AstraYoga</span>
            </Link>
            <div className="flex items-center gap-4">
              <span className="text-body-sm text-text-secondary hidden sm:block">Welcome, Neha</span>
              <button className="flex items-center gap-2 px-3 py-1.5 text-body-sm text-text-secondary hover:text-text-primary hover:bg-sage-tint rounded-lg transition-colors">
                <LogOut className="h-4 w-4" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-white border-b border-border">
        <div className="max-w-5xl mx-auto px-4">
          <div className="flex items-center gap-1 overflow-x-auto py-2">
            {portalNavigation.map((item) => {
              const Icon = item.icon
              const isActive = pathname === item.href
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-body-sm font-medium whitespace-nowrap transition-colors ${
                    isActive
                      ? 'bg-sage text-white'
                      : 'text-text-secondary hover:bg-sage-tint hover:text-text-primary'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {item.name}
                </Link>
              )
            })}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-4 py-6">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-border py-4 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-body-sm text-text-secondary">
            © 2026 AstraYoga. Questions? Contact us at support@astrayoga.com
          </p>
        </div>
      </footer>
    </div>
  )
}

