'use client'

import React from 'react'
import Link from 'next/link'
import { LogOut } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { ProtectedRoute } from '@/lib/auth/guards'

export default function TrialLayout({ children }: { children: React.ReactNode }) {
    const { logout } = useAuth()

    return (
        <ProtectedRoute>
            <div className="min-h-screen bg-sand/30 flex flex-col">
                {/* Simple Header */}
                <header className="h-16 bg-white border-b border-border px-6 flex items-center justify-between sticky top-0 z-50">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-lg bg-sage-deep flex items-center justify-center">
                            <span className="text-white font-bold">A</span>
                        </div>
                        <span className="text-xl font-bold text-text-primary tracking-tight">AstraYoga</span>
                    </Link>

                    <button
                        onClick={logout}
                        className="flex items-center gap-2 text-text-secondary hover:text-status-error transition-colors text-sm font-medium"
                    >
                        <LogOut className="h-4 w-4" />
                        Sign Out
                    </button>
                </header>

                {/* Focused Content */}
                <main className="flex-1">
                    {children}
                </main>
            </div>
        </ProtectedRoute>
    )
}
