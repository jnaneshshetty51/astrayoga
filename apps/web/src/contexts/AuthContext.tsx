'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { AuthService } from '@/lib/api/services/auth'
import { TokenManager } from '@/lib/api/client'
import { initSession, clearSession, isSessionValid, setupSessionTimeout, setupActivityListeners } from '@/lib/auth/session'
import { parseApiError } from '@/lib/api/client'
import { detectIdentifierType } from '@/lib/utils/validation'
import type { User as ApiUser } from '@/lib/api/types'

// Extended user roles
export type UserRole = 'org_admin' | 'location_manager' | 'finance' | 'owner' | 'instructor' | 'client' | 'super_admin'

export interface User {
  id: string
  name: string
  role: UserRole
  phone: string
  email: string
  locationId?: string
  locationName?: string
  organizationId?: string
  profileImage?: string
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  isLoading: boolean
  pendingIdentifier: string | null
  currentLocationId: string | null
  rememberMe: boolean
  setCurrentLocationId: (id: string | null) => void
  login: (identifier: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>
  verifyOtp: (otp: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  getRedirectPath: () => string
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Fallback to test users if API is not available
const USE_API = process.env.NEXT_PUBLIC_USE_MOCK_AUTH !== 'true'

const TEST_USERS: Record<string, User> = {
  'admin@astrayoga.com': {
    id: 'admin-1',
    name: 'Priya Sharma',
    role: 'org_admin',
    phone: '9876543210',
    email: 'admin@astrayoga.com',
    organizationId: 'org-1',
  },
  '9876543210': {
    id: 'admin-1',
    name: 'Priya Sharma',
    role: 'org_admin',
    phone: '9876543210',
    email: 'admin@astrayoga.com',
    organizationId: 'org-1',
  },
  'manager@astrayoga.com': {
    id: 'manager-1',
    name: 'Arjun Reddy',
    role: 'location_manager',
    phone: '9876543212',
    email: 'manager@astrayoga.com',
    locationId: '1',
    locationName: 'Koramangala',
    organizationId: 'org-1',
  },
  '9876543212': {
    id: 'manager-1',
    name: 'Arjun Reddy',
    role: 'location_manager',
    phone: '9876543212',
    email: 'manager@astrayoga.com',
    locationId: '1',
    locationName: 'Koramangala',
    organizationId: 'org-1',
  },
  'finance@astrayoga.com': {
    id: 'finance-1',
    name: 'Rahul Gupta',
    role: 'finance',
    phone: '9876543213',
    email: 'finance@astrayoga.com',
    organizationId: 'org-1',
  },
  '9876543213': {
    id: 'finance-1',
    name: 'Rahul Gupta',
    role: 'finance',
    phone: '9876543213',
    email: 'finance@astrayoga.com',
    organizationId: 'org-1',
  },
  'instructor@astrayoga.com': {
    id: 'instructor-1',
    name: 'Ananya Kumar',
    role: 'instructor',
    phone: '9876543211',
    email: 'instructor@astrayoga.com',
    locationId: '1',
    locationName: 'Koramangala',
    organizationId: 'org-1',
  },
  '9876543211': {
    id: 'instructor-1',
    name: 'Ananya Kumar',
    role: 'instructor',
    phone: '9876543211',
    email: 'instructor@astrayoga.com',
    locationId: '1',
    locationName: 'Koramangala',
    organizationId: 'org-1',
  },
  'superadmin@astrayoga.com': {
    id: 'super-admin-1',
    name: 'Super Admin',
    role: 'super_admin',
    phone: '9876543219',
    email: 'superadmin@astrayoga.com',
    organizationId: 'platform',
  },
  '9876543219': {
    id: 'super-admin-1',
    name: 'Super Admin',
    role: 'super_admin',
    phone: '9876543219',
    email: 'superadmin@astrayoga.com',
    organizationId: 'platform',
  },
}

const TEST_OTP = '123456'

// Convert API user to app user
function apiUserToUser(apiUser: ApiUser): User {
  return {
    id: apiUser.id,
    name: apiUser.name,
    role: apiUser.role as UserRole,
    phone: apiUser.phone,
    email: apiUser.email,
    locationId: apiUser.locationId,
    locationName: apiUser.locationName,
    organizationId: apiUser.organizationId,
    profileImage: apiUser.profileImage,
  }
}

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [pendingIdentifier, setPendingIdentifier] = useState<string | null>(null)
  const [currentLocationId, setCurrentLocationId] = useState<string | null>(null)
  const [rememberMe, setRememberMe] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Get redirect path based on role
  const getRedirectPath = (): string => {
    if (!user) return '/login'

    switch (user.role) {
      case 'super_admin':
        return '/super-admin/dashboard'
      case 'org_admin':
        return '/org'
      case 'location_manager':
        return user.locationId ? `/org/locations/${user.locationId}` : '/dashboard'
      case 'finance':
        return '/billing'
      case 'owner':
        return '/growth'
      case 'instructor':
        return '/dashboard'
      case 'client':
        return '/portal'
      default:
        return '/dashboard'
    }
  }

  // Refresh user data from API
  const refreshUser = async () => {
    if (!USE_API) return

    try {
      const apiUser = await AuthService.getCurrentUser()
      const userData = apiUserToUser(apiUser)
      setUser(userData)
      setIsAuthenticated(true)

      // Update session
      initSession(userData.id, userData.email, userData.role, rememberMe)

      // Save to localStorage for persistence
      localStorage.setItem('astrayoga_auth', JSON.stringify({
        isAuthenticated: true,
        user: userData,
        currentLocationId,
      }))
    } catch (error) {
      console.error('Failed to refresh user:', error)
      // If refresh fails, logout
      await logout()
    }
  }

  // Check authentication on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if we have tokens
        const accessToken = TokenManager.getAccessToken()

        if (accessToken && USE_API) {
          // Try to get user from API
          try {
            const apiUser = await AuthService.getCurrentUser()
            const userData = apiUserToUser(apiUser)

            // Check session validity
            if (isSessionValid()) {
              setIsAuthenticated(true)
              setUser(userData)
              initSession(userData.id, userData.email, userData.role, rememberMe)
            } else {
              // Session expired, clear and logout
              await logout()
              return
            }
          } catch (error) {
            // API call failed, try localStorage fallback
            const storedAuth = localStorage.getItem('astrayoga_auth')
            if (storedAuth) {
              try {
                const { isAuthenticated: storedIsAuthenticated, user: storedUser } = JSON.parse(storedAuth)
                if (storedIsAuthenticated && storedUser && isSessionValid()) {
                  setIsAuthenticated(storedIsAuthenticated)
                  setUser(storedUser)
                } else {
                  await logout()
                  return
                }
              } catch {
                await logout()
                return
              }
            } else {
              await logout()
              return
            }
          }
        } else {
          // No token, check localStorage for test mode
          const storedAuth = localStorage.getItem('astrayoga_auth')
          if (storedAuth) {
            try {
              const { isAuthenticated: storedIsAuthenticated, user: storedUser, currentLocationId: storedLocationId } = JSON.parse(storedAuth)
              if (storedIsAuthenticated && storedUser && isSessionValid()) {
                setIsAuthenticated(storedIsAuthenticated)
                setUser(storedUser)
                setCurrentLocationId(storedLocationId || storedUser.locationId || null)
              }
            } catch {
              localStorage.removeItem('astrayoga_auth')
            }
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [])

  // Setup session timeout and activity listeners
  useEffect(() => {
    if (!isAuthenticated || !user) return

    const cleanupTimeout = setupSessionTimeout(() => {
      console.log('Session expired, logging out...')
      logout()
    }, (remainingTime) => {
      // Optional: Show warning when session is about to expire
      const minutes = Math.floor(remainingTime / 60000)
      if (minutes <= 5) {
        console.warn(`Session will expire in ${minutes} minute(s)`)
        // TODO: Show toast notification
      }
    })

    const cleanupActivity = setupActivityListeners()

    return () => {
      cleanupTimeout()
      cleanupActivity()
    }
  }, [isAuthenticated, user])

  // Redirect authenticated users away from auth pages
  useEffect(() => {
    if (!isLoading && isAuthenticated && user) {
      if (pathname === '/login' || pathname === '/verify') {
        const redirectPath = getRedirectPath()
        router.push(redirectPath)
      }
    }
  }, [isAuthenticated, isLoading, pathname, router, user])

  // Save location context when it changes
  useEffect(() => {
    if (isAuthenticated && user) {
      const storedAuth = localStorage.getItem('astrayoga_auth')
      if (storedAuth) {
        const parsed = JSON.parse(storedAuth)
        parsed.currentLocationId = currentLocationId
        localStorage.setItem('astrayoga_auth', JSON.stringify(parsed))
      }
    }
  }, [currentLocationId, isAuthenticated, user])

  const login = async (identifier: string, remember: boolean = false): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    setRememberMe(remember)

    try {
      if (USE_API) {
        // Real API call - detect if identifier is email or phone
        const identifierType = detectIdentifierType(identifier)
        const loginData = identifierType === 'email'
          ? { email: identifier }
          : { phone: identifier }
        const loginResult = await AuthService.login(loginData)
        console.log('Login request successful:', loginResult)
        setPendingIdentifier(identifier)
        setIsLoading(false)
        return { success: true }
      } else {
        // Mock login for development
        return new Promise((resolve) => {
          setTimeout(() => {
            const normalizedIdentifier = identifier.toLowerCase().trim()
            if (TEST_USERS[normalizedIdentifier]) {
              setPendingIdentifier(normalizedIdentifier)
              console.log(`🔐 OTP sent to ${identifier}`)
              console.log(`📱 Use OTP: ${TEST_OTP}`)
              setIsLoading(false)
              resolve({ success: true })
            } else {
              console.log(`❌ User not found: ${identifier}`)
              setIsLoading(false)
              resolve({ success: false, error: 'User not found. Please check your credentials.' })
            }
          }, 800)
        })
      }
    } catch (error) {
      const apiError = parseApiError(error)
      console.error('Login failed:', apiError.message, { apiError, originalError: error })
      setIsLoading(false)
      return { success: false, error: apiError.message || 'User not found. Please check your credentials.' }
    }
  }

  const verifyOtp = async (otp: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    try {
      if (USE_API && pendingIdentifier) {
        // Real API call - detect if identifier is email or phone
        const identifierType = detectIdentifierType(pendingIdentifier)
        const verifyData = identifierType === 'email'
          ? { email: pendingIdentifier, otp }
          : { phone: pendingIdentifier, otp }
        const response = await AuthService.verifyOtp(verifyData)

        const userData = apiUserToUser(response.user)
        setIsAuthenticated(true)
        setUser(userData)

        // Initialize session
        initSession(userData.id, userData.email, userData.role, rememberMe)

        // Save to localStorage
        localStorage.setItem('astrayoga_auth', JSON.stringify({
          isAuthenticated: true,
          user: userData,
          currentLocationId: userData.locationId || null,
        }))

        setPendingIdentifier(null)
        setIsLoading(false)

        // Redirect to appropriate page
        const returnUrl = localStorage.getItem('auth_return_url')
        if (returnUrl) {
          localStorage.removeItem('auth_return_url')
          router.push(returnUrl)
        } else {
          router.push(getRedirectPath())
        }

        return { success: true }
      } else {
        // Mock verify for development
        return new Promise((resolve) => {
          setTimeout(() => {
            if (otp === TEST_OTP && pendingIdentifier) {
              const userData = TEST_USERS[pendingIdentifier]
              if (userData) {
                setIsAuthenticated(true)
                setUser(userData)

                // Initialize session
                initSession(userData.id, userData.email, userData.role, rememberMe)

                localStorage.setItem('astrayoga_auth', JSON.stringify({
                  isAuthenticated: true,
                  user: userData,
                  currentLocationId: userData.locationId || null,
                }))

                setPendingIdentifier(null)
                setIsLoading(false)

                const returnUrl = localStorage.getItem('auth_return_url')
                if (returnUrl) {
                  localStorage.removeItem('auth_return_url')
                  router.push(returnUrl)
                } else {
                  router.push(getRedirectPath())
                }

                resolve({ success: true })
                return
              }
            }
            console.log(`❌ Invalid OTP`)
            setIsLoading(false)
            resolve({ success: false, error: 'Invalid OTP' })
          }, 800)
        })
      }
    } catch (error) {
      const apiError = parseApiError(error)
      console.error('OTP verification failed:', apiError)
      setIsLoading(false)
      return { success: false, error: apiError.message }
    }
  }

  const logout = async (): Promise<void> => {
    setIsAuthenticated(false)
    setUser(null)
    setPendingIdentifier(null)
    setRememberMe(false)

    // Clear session
    clearSession()

    // Clear tokens
    if (USE_API) {
      try {
        await AuthService.logout()
      } catch (error) {
        // Continue with logout even if API call fails
        console.warn('Logout API call failed:', error)
      }
    }

    // Clear localStorage
    localStorage.removeItem('astrayoga_auth')
    localStorage.removeItem('auth_return_url')

    router.push('/login')
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        isLoading,
        pendingIdentifier,
        currentLocationId,
        setCurrentLocationId,
        rememberMe,
        login,
        verifyOtp,
        logout,
        getRedirectPath,
        refreshUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthContextProvider')
  }
  return context
}
