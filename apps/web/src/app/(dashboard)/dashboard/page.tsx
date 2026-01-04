'use client'

import { useAuth } from '@/contexts/AuthContext'
import OwnerDashboard from './OwnerDashboard'
import InstructorDashboard from './InstructorDashboard'

export default function DashboardPage() {
  const { user } = useAuth()

  if (user?.role === 'instructor') {
    return <InstructorDashboard />
  }

  return <OwnerDashboard />
}
