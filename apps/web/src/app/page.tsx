'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@/contexts/AuthContext'
import { Loader2 } from 'lucide-react'

export default function Home() {
  const router = useRouter()
  const { user, isLoading } = useAuth()

  useEffect(() => {
    if (!isLoading) {
      if (user) {
        router.push('/dashboard')
      } else {
        router.push('/login')
      }
    }
  }, [user, isLoading, router])

  return (
    <div className="min-h-screen bg-sand flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
        <p className="text-body text-text-secondary">Loading AstraYoga...</p>
      </div>
    </div>
  )
}
