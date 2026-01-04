import { ReactNode } from 'react'
import { Sparkles } from 'lucide-react'

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-sand flex">
      {/* Left Panel - Branding */}
      <div className="hidden lg:flex lg:w-1/2 bg-sage-tint relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0">
          <div className="absolute top-20 left-20 w-64 h-64 bg-sage/10 rounded-full blur-3xl" />
          <div className="absolute bottom-40 right-10 w-80 h-80 bg-sage/15 rounded-full blur-3xl" />
          <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-status-success/10 rounded-full blur-2xl" />
        </div>

        {/* Content */}
        <div className="relative z-10 flex flex-col justify-between p-12 w-full">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-xl bg-sage flex items-center justify-center">
              <Sparkles className="h-6 w-6 text-white" />
            </div>
            <span className="text-2xl font-medium text-text-primary">AstraYoga</span>
          </div>

          {/* Main Message */}
          <div className="max-w-md">
            <h1 className="text-4xl font-medium text-text-primary leading-tight">
              Simplify your studio,
              <br />
              <span className="text-sage-deep">amplify your practice</span>
            </h1>
            <p className="mt-6 text-lg text-text-secondary leading-relaxed">
              The complete management platform designed for yoga studios. 
              Track classes, manage instructors, and grow your community.
            </p>
          </div>

          {/* Testimonial or Stats */}
          <div className="bg-white/60 backdrop-blur-sm rounded-card p-6 max-w-sm">
            <p className="text-body text-text-secondary italic">
              "AstraYoga transformed how we run our studio. Everything is in one place now."
            </p>
            <div className="mt-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sage-deep flex items-center justify-center text-white font-medium">
                P
              </div>
              <div>
                <p className="text-body font-medium text-text-primary">Priya Sharma</p>
                <p className="text-body-sm text-text-secondary">Serenity Yoga Studio</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Auth Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">{children}</div>
      </div>
    </div>
  )
}

