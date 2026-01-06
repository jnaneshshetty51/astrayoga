'use client'

import { Zap, X, CreditCard, ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface TrialBannerProps {
    daysRemaining: number
    onUpgrade: () => void
}

export default function TrialBanner({ daysRemaining, onUpgrade }: TrialBannerProps) {
    const [isVisible, setIsVisible] = useState(true)

    if (!isVisible) return null

    return (
        <div className="bg-gradient-to-r from-sage-deep via-sage to-sage-deep text-white relative z-50 shadow-lg border-b border-white/10">
            <div className="max-w-7xl mx-auto px-6 h-14 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="w-8 h-8 rounded-xl bg-white/10 flex items-center justify-center backdrop-blur-md border border-white/20 shadow-inner">
                        <Zap className="h-4 w-4 text-amber-300 fill-amber-300 animate-pulse" />
                    </div>
                    <div className="flex flex-col sm:flex-row sm:items-center gap-0 sm:gap-3">
                        <p className="text-sm font-bold tracking-tight">
                            7-Day Masterclass Trial <span className="mx-2 opacity-50 hidden sm:inline">|</span>
                        </p>
                        <p className="text-body-xs font-medium text-sage-tint flex items-center gap-2">
                            <span className="w-24 h-1.5 bg-white/10 rounded-full overflow-hidden inline-block align-middle">
                                <span
                                    className="h-full bg-status-success block transition-all duration-1000"
                                    style={{ width: `${(daysRemaining / 7) * 100}%` }}
                                />
                            </span>
                            {daysRemaining} {daysRemaining === 1 ? 'day' : 'days'} remaining
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={onUpgrade}
                        className="flex items-center gap-2 bg-white text-sage-deep px-5 py-2 rounded-xl text-xs font-bold hover:bg-sand transition-all shadow-xl hover:scale-105 active:scale-95"
                    >
                        Upgrade & Unlock Permanent Access
                        <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                    <button
                        onClick={() => setIsVisible(false)}
                        className="p-2 hover:bg-white/10 rounded-xl transition-colors opacity-60 hover:opacity-100"
                        title="Dismiss"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}
