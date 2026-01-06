'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Users,
  Calendar,
  IndianRupee,
  Settings,
  UserCheck,
  AlertCircle,
  RefreshCcw,
  UserPlus,
  TrendingUp,
  LogOut,
  ChevronDown,
  Bell,
  MessageSquare,
  BarChart3,
  Target,
  Megaphone,
  Activity,
  Gauge,
  Building2,
  Zap,
  Brain,
  Store,
  Shield,
  Palette,
  CreditCard,
  MapPin,
  Check,
  RotateCcw,
  BarChart,
  ShoppingBag,
  Share2,
  Lock,
  LifeBuoy,
  FileSearch,
  Wrench,
  Globe,
  DollarSign,
  HeartPulse,
} from 'lucide-react'
import { Avatar, Badge } from '@/components/ui'
import { useAuth } from '@/contexts/AuthContext'

// Available locations for switcher
const LOCATIONS = [
  { id: '1', name: 'Koramangala', city: 'Bangalore' },
  { id: '2', name: 'Indiranagar', city: 'Bangalore' },
  { id: '3', name: 'HSR Layout', city: 'Bangalore' },
]

// Navigation items for Organization Admin (Phase 4 - Scale)
const orgAdminNavItems = [
  {
    section: 'Organization',
    items: [
      { name: 'Org Dashboard', href: '/org', icon: Building2 },
      { name: 'Locations', href: '/org/locations', icon: MapPin },
      { name: 'Alerts', href: '/alerts', icon: AlertCircle, badge: 4 },
    ],
  },
  {
    section: 'Revenue & Growth',
    items: [
      { name: 'Revenue Hub', href: '/revenue', icon: BarChart3 },
      { name: 'Affiliate Store', href: '/store', icon: Store },
      { name: 'Grow Your Studio', href: '/growth', icon: Target },
    ],
  },
  {
    section: 'Operations',
    items: [
      { name: 'Classes', href: '/classes', icon: Calendar },
      { name: 'Clients', href: '/clients', icon: Users },
      { name: 'Instructors', href: '/instructors', icon: UserCheck },
    ],
  },
  {
    section: 'Finance',
    items: [
      { name: 'Payments', href: '/payments', icon: IndianRupee },
      { name: 'Refunds', href: '/refunds', icon: RotateCcw },
      { name: 'Payouts', href: '/payouts', icon: IndianRupee },
      { name: 'Billing', href: '/settings/billing', icon: CreditCard },
    ],
  },
  {
    section: 'Growth & CRM',
    items: [
      { name: 'Renewals', href: '/renewals', icon: RefreshCcw },
      { name: 'Leads', href: '/leads', icon: UserPlus },
      { name: 'Campaigns', href: '/campaigns', icon: Megaphone },
      { name: 'Communications', href: '/communications', icon: MessageSquare },
    ],
  },
  {
    section: 'Automation & AI',
    items: [
      { name: 'Automation', href: '/automation', icon: Zap },
      { name: 'Insights', href: '/insights', icon: Brain },
    ],
  },
  {
    section: 'Analytics',
    items: [
      { name: 'Analytics Hub', href: '/analytics', icon: BarChart3 },
      { name: 'Advanced', href: '/analytics/advanced', icon: Activity },
      { name: 'Dashboards', href: '/analytics/dashboards', icon: LayoutDashboard },
    ],
  },
  {
    section: 'System',
    items: [
      { name: 'Settings', href: '/settings', icon: Settings },
      { name: 'Roles', href: '/settings/roles', icon: Shield },
      { name: 'Branding', href: '/settings/branding', icon: Palette },
      { name: 'Marketplace', href: '/marketplace', icon: Store },
      { name: 'Audit Logs', href: '/settings/audit', icon: Shield },
    ],
  },
]

// Navigation items for Location Manager (delegated operations)
const locationManagerNavItems = [
  {
    section: 'Overview',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
      { name: 'Growth', href: '/growth', icon: TrendingUp },
      { name: 'Alerts', href: '/alerts', icon: AlertCircle, badge: 2 },
    ],
  },
  {
    section: 'Operations',
    items: [
      { name: 'Classes', href: '/classes', icon: Calendar },
      { name: 'Clients', href: '/clients', icon: Users },
      { name: 'Instructors', href: '/instructors', icon: UserCheck },
      { name: 'Attendance', href: '/attendance', icon: UserCheck },
    ],
  },
  {
    section: 'Finance',
    items: [
      { name: 'Payments', href: '/payments', icon: IndianRupee },
      { name: 'Refunds', href: '/refunds', icon: RotateCcw },
      { name: 'Payouts', href: '/payouts', icon: IndianRupee },
    ],
  },
  {
    section: 'Growth & CRM',
    items: [
      { name: 'Renewals', href: '/renewals', icon: RefreshCcw },
      { name: 'Leads', href: '/leads', icon: UserPlus },
      { name: 'Communications', href: '/communications', icon: MessageSquare },
    ],
  },
  {
    section: 'Reports',
    items: [
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
    ],
  },
  {
    section: 'System',
    items: [
      { name: 'Settings', href: '/settings', icon: Settings },
    ],
  },
]

// Navigation items for Finance Role (restricted)
const financeNavItems = [
  {
    section: 'Overview',
    items: [
      { name: 'Billing', href: '/settings/billing', icon: CreditCard },
    ],
  },
  {
    section: 'Finance',
    items: [
      { name: 'Payments', href: '/payments', icon: IndianRupee },
      { name: 'Refunds', href: '/refunds', icon: RotateCcw },
      { name: 'Payouts', href: '/payouts', icon: IndianRupee },
      { name: 'Usage', href: '/settings/billing/usage', icon: BarChart3 },
      { name: 'Contracts', href: '/settings/billing/contracts', icon: Shield },
    ],
  },
  {
    section: 'Reports',
    items: [
      { name: 'Analytics', href: '/analytics', icon: BarChart3 },
      { name: 'Audit Logs', href: '/settings/audit', icon: Shield },
    ],
  },
]

// Navigation items for Instructor (restricted)
const instructorNavItems = [
  {
    section: 'Overview',
    items: [
      { name: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
    ],
  },
  {
    section: 'My Classes',
    items: [
      { name: 'Schedule', href: '/classes', icon: Calendar },
      { name: 'Attendance', href: '/attendance', icon: UserCheck },
    ],
  },
  {
    section: 'Earnings',
    items: [
      { name: 'My Earnings', href: '/payouts', icon: IndianRupee },
    ],
  },
]

// Navigation items for Super Admin (Platform Owner)
const superAdminNavItems = [
  {
    section: 'Executive',
    items: [
      { name: 'Overview', href: '/super-admin/dashboard', icon: HeartPulse },
      { name: 'Studios', href: '/super-admin/organizations', icon: Building2 },
      { name: 'Users', href: '/super-admin/users', icon: Users },
    ],
  },
  {
    section: 'Finance',
    items: [
      { name: 'Subscriptions', href: '/super-admin/revenue', icon: CreditCard },
      { name: 'Payments', href: '/super-admin/payments', icon: DollarSign },
    ],
  },
  {
    section: 'Commerce',
    items: [
      { name: 'Marketplace', href: '/super-admin/marketplace', icon: ShoppingBag },
      { name: 'Affiliates', href: '/super-admin/affiliates', icon: Share2 },
    ],
  },
  {
    section: 'Growth',
    items: [
      { name: 'Analytics', href: '/super-admin/analytics', icon: BarChart },
      { name: 'Marketing', href: '/super-admin/marketing', icon: Megaphone },
    ],
  },
  {
    section: 'Operations',
    items: [
      { name: 'Support', href: '/super-admin/support', icon: LifeBuoy },
      { name: 'Security', href: '/super-admin/security', icon: Lock },
    ],
  },
  {
    section: 'Infrastructure',
    items: [
      { name: 'System Config', href: '/super-admin/config', icon: Wrench },
      { name: 'Audit Logs', href: '/super-admin/logs', icon: FileSearch },
      { name: 'Settings', href: '/super-admin/settings', icon: Settings },
    ],
  },
]

export default function Sidebar() {
  const pathname = usePathname()
  const { user, logout, currentLocationId, setCurrentLocationId } = useAuth()
  const [showLocationPicker, setShowLocationPicker] = useState(false)

  // Select navigation based on user role
  const getNavItems = () => {
    switch (user?.role) {
      case 'super_admin':
        return superAdminNavItems
      case 'org_admin':
        return orgAdminNavItems
      case 'location_manager':
        return locationManagerNavItems
      case 'finance':
        return financeNavItems
      case 'instructor':
        return instructorNavItems
      case 'owner': // Legacy support
        return orgAdminNavItems
      default:
        return instructorNavItems
    }
  }

  const navItems = getNavItems()

  // Get role display name
  const getRoleDisplayName = () => {
    switch (user?.role) {
      case 'super_admin':
        return 'Platform Owner'
      case 'org_admin':
        return 'Org Admin'
      case 'location_manager':
        return 'Location Manager'
      case 'finance':
        return 'Finance'
      case 'instructor':
        return 'Instructor'
      case 'owner':
        return 'Owner'
      default:
        return 'User'
    }
  }

  // Check if user can switch locations
  const canSwitchLocations = user?.role === 'org_admin' || user?.role === 'owner'

  // Get current location name
  const getCurrentLocationName = () => {
    if (currentLocationId) {
      const location = LOCATIONS.find((l) => l.id === currentLocationId)
      return location?.name || 'All Locations'
    }
    if (user?.locationName) {
      return user.locationName
    }
    return 'All Locations'
  }

  const isActive = (href: string) => {
    if (href === '/dashboard') {
      return pathname === '/dashboard'
    }
    if (href === '/org') {
      return pathname === '/org' || pathname.startsWith('/org/')
    }
    return pathname.startsWith(href)
  }

  const handleLocationSelect = (locationId: string | null) => {
    setCurrentLocationId(locationId)
    setShowLocationPicker(false)
  }

  // Check if a route is locked for Free users
  const isLockedForFreeUser = (href: string) => {
    if (user?.subscriptionStatus !== 'FREE') return false
    const lockedPrefixes = ['/revenue', '/store', '/growth', '/clients', '/payments', '/analytics', '/marketing', '/automation', '/insights', '/renewals', '/leads', '/campaigns', '/communications']
    return lockedPrefixes.some(prefix => href === prefix || href.startsWith(prefix + '/'))
  }

  return (
    <aside className="w-64 h-screen bg-white border-r border-border flex flex-col fixed left-0 top-0">
      {/* Logo */}
      <div className="h-16 flex items-center px-6 border-b border-border">
        <Link href={user?.role === 'org_admin' ? '/org' : '/dashboard'} className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-sage flex items-center justify-center">
            <span className="text-white font-semibold text-lg">A</span>
          </div>
          <span className="text-xl font-semibold text-text-primary">AstraYoga</span>
        </Link>
      </div>

      {/* Location Switcher (for org_admin) */}
      {canSwitchLocations && (
        <div className="px-3 py-3 border-b border-border">
          <div className="relative">
            <button
              onClick={() => setShowLocationPicker(!showLocationPicker)}
              className="w-full flex items-center justify-between gap-2 px-3 py-2 bg-sage-tint rounded-lg hover:bg-sage-soft transition-colors"
            >
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-sage-deep" />
                <span className="text-body-sm font-medium text-sage-deep">
                  {getCurrentLocationName()}
                </span>
              </div>
              <ChevronDown className={`h-4 w-4 text-sage-deep transition-transform ${showLocationPicker ? 'rotate-180' : ''}`} />
            </button>

            {showLocationPicker && (
              <div className="absolute top-full left-0 right-0 mt-1 bg-white rounded-lg shadow-lg border border-border z-50">
                <button
                  onClick={() => handleLocationSelect(null)}
                  className={`w-full flex items-center justify-between px-3 py-2 text-left hover:bg-sage-tint transition-colors rounded-t-lg ${!currentLocationId ? 'bg-sage-tint' : ''
                    }`}
                >
                  <span className="text-body-sm text-text-primary">All Locations</span>
                  {!currentLocationId && <Check className="h-4 w-4 text-sage-deep" />}
                </button>
                {LOCATIONS.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleLocationSelect(location.id)}
                    className={`w-full flex items-center justify-between px-3 py-2 text-left hover:bg-sage-tint transition-colors last:rounded-b-lg ${currentLocationId === location.id ? 'bg-sage-tint' : ''
                      }`}
                  >
                    <div>
                      <span className="text-body-sm text-text-primary">{location.name}</span>
                      <span className="text-body-sm text-text-disabled ml-1">({location.city})</span>
                    </div>
                    {currentLocationId === location.id && <Check className="h-4 w-4 text-sage-deep" />}
                  </button>
                ))}
              </div>
            )}
          </div>
          <p className="text-body-sm text-text-disabled mt-1 px-1">
            {currentLocationId ? 'Viewing single location' : 'Viewing all locations'}
          </p>
        </div>
      )}

      {/* Location Context Display (for location_manager/instructor) */}
      {!canSwitchLocations && user?.locationName && (
        <div className="px-3 py-3 border-b border-border">
          <div className="flex items-center gap-2 px-3 py-2 bg-sage-tint/50 rounded-lg">
            <MapPin className="h-4 w-4 text-sage-deep" />
            <span className="text-body-sm font-medium text-sage-deep">
              {user.locationName}
            </span>
          </div>
        </div>
      )}

      {/* Navigation */}
      <nav className="flex-1 py-4 px-3 overflow-y-auto">
        {navItems.map((section) => (
          <div key={section.section} className="mb-6">
            <p className="px-3 mb-2 text-label uppercase text-text-secondary">
              {section.section}
            </p>
            <ul className="space-y-1">
              {section.items.map((item) => {
                const active = isActive(item.href)
                const locked = isLockedForFreeUser(item.href)

                const content = (
                  <div
                    className={`flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 group ${active
                      ? 'bg-sage-tint text-sage-deep font-medium'
                      : locked
                        ? 'text-text-disabled cursor-not-allowed opacity-60'
                        : 'text-text-secondary hover:bg-sage-tint/50 hover:text-text-primary'
                      }`}
                  >
                    <div className="flex items-center gap-3">
                      <item.icon
                        className={`h-5 w-5 ${active
                          ? 'text-sage-deep'
                          : locked
                            ? 'text-text-disabled'
                            : 'text-text-secondary group-hover:text-sage'
                          }`}
                      />
                      <span className={locked ? 'line-through decoration-text-disabled/30' : ''}>{item.name}</span>
                    </div>
                    {locked ? (
                      <Shield className="h-3.5 w-3.5 text-text-disabled" />
                    ) : (
                      'badge' in item && (item as any).badge && (item as any).badge > 0 && (
                        <Badge variant="error" size="sm">
                          {(item as any).badge}
                        </Badge>
                      )
                    )}
                  </div>
                )

                if (locked) {
                  return (
                    <li key={item.name} title="Free Trial Required">
                      {content}
                    </li>
                  )
                }

                return (
                  <li key={item.name}>
                    <Link href={item.href}>
                      {content}
                    </Link>
                  </li>
                )
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* User Section */}
      <div className="p-4 border-t border-border bg-sage-tint/30">
        <div className="flex items-center gap-3">
          <Avatar name={user?.name || 'User'} size="md" />
          <div className="flex-1 min-w-0">
            <p className="text-body font-medium text-text-primary truncate">
              {user?.name || 'User'}
            </p>
            <p className="text-body-sm text-text-secondary">
              {getRoleDisplayName()}
            </p>
          </div>
          <button
            onClick={logout}
            className="p-2 rounded-lg text-text-secondary hover:text-status-error hover:bg-status-error/10 transition-colors"
            title="Logout"
          >
            <LogOut className="h-5 w-5" />
          </button>
        </div>
      </div>
    </aside>
  )
}
