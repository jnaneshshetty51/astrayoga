import { ReactNode } from 'react'
import { Shell } from '@/components/layout'
import { ProtectedRoute } from '@/lib/auth/guards'

export default function DashboardLayout({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute>
      <Shell>{children}</Shell>
    </ProtectedRoute>
  )
}

