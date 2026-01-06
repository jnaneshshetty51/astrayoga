'use client'
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import { AuthService } from '@/lib/api/services/auth'
import { TokenManager } from '@/lib/api/client'
import { initSession, clearSession, isSessionValid, setupSessionTimeout, setupActivityListeners } from '@/lib/auth/session'
import { parseApiError } from '@/lib/api/client'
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
  subscriptionStatus?: 'FREE' | 'TRIAL_ACTIVE' | 'ACTIVE_PAID' | 'PAST_DUE' | 'CANCELLED'
  trialEndAt?: string
}

interface AuthContextType {
  isAuthenticated: boolean
  user: User | null
  isLoading: boolean
  currentLocationId: string | null
  rememberMe: boolean
  setCurrentLocationId: (id: string | null) => void
  login: (email: string, password: string, rememberMe?: boolean) => Promise<{ success: boolean; error?: string }>
  register: (name: string, email: string, password: string) => Promise<{ success: boolean; error?: string }>
  logout: () => Promise<void>
  getRedirectPath: () => string
  refreshUser: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Auth context implementation strictly using API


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
    subscriptionStatus: apiUser.subscriptionStatus as any,
    trialEndAt: apiUser.trialEndAt,
  }
}

export const AuthContextProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentLocationId, setCurrentLocationId] = useState<string | null>(null)
  const [rememberMe, setRememberMe] = useState(false)
  const router = useRouter()
  const pathname = usePathname()

  // Get redirect path based on role and subscription status
  const getRedirectPath = (): string => {
    if (!user) return '/login'

    // For Org Admins and Owners, route based on subscription status
    if (user.role === 'org_admin' || user.role === 'owner') {
      if (user.subscriptionStatus === 'FREE') {
        return '/dashboard?status=free'
      }
      if (user.subscriptionStatus === 'PAST_DUE') {
        return '/settings/billing?status=past_due'
      }
      return '/dashboard'
    }

    switch (user.role) {
      case 'super_admin':
        return '/super-admin/dashboard'
      case 'location_manager':
        return user.locationId ? `/org/locations/${user.locationId}` : '/dashboard'
      case 'finance':
        return '/settings/billing'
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

        if (accessToken) {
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
      if (pathname === '/login' || pathname === '/signup') {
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

  const login = async (email: string, password: string, remember: boolean = false): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)
    setRememberMe(remember)

    try {
      // Real API call with email and password
      const loginResult = await AuthService.login({ email, password })
      console.log('Login successful:', loginResult)

      const userData = apiUserToUser(loginResult.user)
      setIsAuthenticated(true)
      setUser(userData)

      // Initialize session
      initSession(userData.id, userData.email, userData.role, remember)

      // Save to localStorage
      localStorage.setItem('astrayoga_auth', JSON.stringify({
        isAuthenticated: true,
        user: userData,
        currentLocationId: userData.locationId || null,
      }))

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
    } catch (error) {
      const apiError = parseApiError(error)
      console.error('Login failed:', apiError.message, { apiError, originalError: error })
      setIsLoading(false)
      return { success: false, error: apiError.message || 'Invalid email or password.' }
    }
  }

  const register = async (name: string, email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    setIsLoading(true)

    try {
      const signupResult = await AuthService.register({ name, email, password })

      const userData = apiUserToUser(signupResult.user)
      setIsAuthenticated(true)
      setUser(userData)

      // Initialize session
      initSession(userData.id, userData.email, userData.role, false)

      // Store in localStorage for persistence
      localStorage.setItem('astrayoga_auth', JSON.stringify({
        isAuthenticated: true,
        user: userData,
        currentLocationId: userData.locationId || null,
      }))

      setIsLoading(false)

      // Redirect to dashboard
      router.push(getRedirectPath())

      return { success: true }
    } catch (error) {
      const apiError = parseApiError(error)
      console.error('Registration failed:', apiError.message, { apiError, originalError: error })
      setIsLoading(false)
      return { success: false, error: apiError.message || 'Registration failed.' }
    }
  }

  const logout = async (): Promise<void> => {
    setIsAuthenticated(false)
    setUser(null)
    setRememberMe(false)

    // Clear session
    clearSession()

    // Clear tokens
    try {
      await AuthService.logout()
    } catch (error) {
      // Continue with logout even if API call fails
      console.warn('Logout API call failed:', error)
    }

    // Clear localStorage
    localStorage.removeItem('astrayoga_auth')
    localStorage.removeItem('auth_return_url')

    router.push('/')
  }

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated,
        user,
        isLoading,
        currentLocationId,
        setCurrentLocationId,
        rememberMe,
        login,
        register,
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
