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
        <div className="bg-sage-deep text-white relative z-20">
            <div className="max-w-7xl mx-auto px-6 h-12 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center">
                        <Zap className="h-3.5 w-3.5" />
                    </div>
                    <p className="text-body-sm font-medium">
                        <span className="hidden sm:inline">Free Trial Active:</span> {daysRemaining} days left in your trial.
                        <span className="hidden md:inline ml-2 opacity-80 font-normal">No charges will be made until your trial ends.</span>
                    </p>
                </div>

                <div className="flex items-center gap-4">
                    <button
                        onClick={onUpgrade}
                        className="flex items-center gap-2 bg-white text-sage-deep px-3 py-1 rounded-full text-body-xs font-bold hover:bg-sage-tint transition-all"
                    >
                        Upgrade Now
                        <ArrowRight className="h-3 w-3" />
                    </button>
                    <button
                        onClick={() => setIsVisible(false)}
                        className="p-1.5 hover:bg-white/10 rounded-full transition-colors"
                    >
                        <X className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </div>
    )
}
