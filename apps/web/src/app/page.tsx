import Link from 'next/link'
import {
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  TrendingUp,
  ShieldCheck,
  Layers
} from 'lucide-react'
import { Button, Card } from '@/components/ui'

export default function Home() {
  return (
    <div className="min-h-screen bg-sand overflow-x-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-sage/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-sage flex items-center justify-center">
                <span className="text-white font-bold">A</span>
              </div>
              <span className="text-h3 text-text-primary font-bold">AstraYoga</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-body-sm text-text-secondary hover:text-sage transition-colors">Features</a>
              <a href="#about" className="text-body-sm text-text-secondary hover:text-sage transition-colors">About</a>
              <div className="flex items-center gap-4 ml-4">
                <Link href="/login">
                  <Button variant="outline" size="sm">Sign In</Button>
                </Link>
                <Link href="/signup">
                  <Button variant="primary" size="sm">Get Started</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sage/10 border border-sage/20 mb-6">
            <Sparkles className="h-4 w-4 text-sage-deep" />
            <span className="text-body-sm text-sage-deep font-medium">Standardizing Yoga Studio Management</span>
          </div>
          <h1 className="text-h1 text-text-primary md:text-6xl mb-6 max-w-4xl mx-auto leading-tight">
            Elevate Your Yoga Studio with <span className="text-sage-deep">AstraYoga</span>
          </h1>
          <p className="text-body text-text-secondary md:text-xl mb-10 max-w-2xl mx-auto">
            The all-in-one platform for modern yoga studios. Manage classes, track growth, and engage your community with effortless elegance.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:px-10 h-14 text-lg">
                Start Free Trial
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/login" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:px-10 h-14 text-lg bg-white">
                View Demo
              </Button>
            </Link>
          </div>

          {/* Hero Visual Mockup */}
          <div className="mt-20 relative">
            <div className="absolute inset-0 bg-gradient-to-t from-sand via-transparent to-transparent z-10 h-full w-full"></div>
            <div className="bg-white rounded-2xl shadow-2xl p-4 md:p-8 transform perspective-1000 rotate-x-2 border border-sage/20 relative">
              <div className="flex items-center gap-4 mb-8 pb-4 border-b border-sand">
                <div className="flex gap-2">
                  <div className="w-3 h-3 rounded-full bg-status-error/40"></div>
                  <div className="w-3 h-3 rounded-full bg-status-warning/40"></div>
                  <div className="w-3 h-3 rounded-full bg-status-success/40"></div>
                </div>
                <div className="h-6 w-1/3 bg-sand rounded-full"></div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="col-span-2 space-y-6">
                  <div className="h-40 bg-sage/5 rounded-xl border border-sage/10 animate-pulse"></div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-24 bg-sand rounded-xl"></div>
                    <div className="h-24 bg-sand rounded-xl"></div>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="h-full min-h-[300px] bg-sand rounded-xl"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-h2 text-text-primary mb-4">Precision-Built Management</h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto">
              Everything you need to run your studio, from attendance tracking to advanced financial analytics.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: Calendar,
                title: "Seamless Scheduling",
                desc: "Intelligent class management with real-time occupancy and automated waitlists."
              },
              {
                icon: Users,
                title: "Community Growth",
                desc: "Track student progress, manage memberships, and build lasting relationships."
              },
              {
                icon: TrendingUp,
                title: "Advanced Analytics",
                desc: "Deep insights into revenue, attendance patterns, and instructor performance."
              },
              {
                icon: ShieldCheck,
                title: "Strict Security",
                desc: "Enterprise-grade data protection and role-based access control for your staff."
              },
              {
                icon: Layers,
                title: "Multi-Location",
                desc: "Manage multiple branches from a single unified super-admin dashboard."
              },
              {
                icon: Sparkles,
                title: "Premium Experience",
                desc: "A beautiful, calm interface designed for yoga practitioners and owners alike."
              }
            ].map((feature, i) => (
              <Card key={i} className="p-8 border-none bg-sand/30 hover:shadow-lg transition-all group">
                <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center mb-6 shadow-sm group-hover:bg-sage transition-colors">
                  <feature.icon className="h-6 w-6 text-sage-deep group-hover:text-white" />
                </div>
                <h3 className="text-h4 text-text-primary mb-3">{feature.title}</h3>
                <p className="text-body-sm text-text-secondary leading-relaxed">
                  {feature.desc}
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonial / Social Proof */}
      <section className="py-24 bg-sage-deep text-white">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex justify-center mb-8">
            {[1, 2, 3, 4, 5].map(i => <div key={i} className="w-6 h-6 text-status-warning mx-0.5 animate-pulse">★</div>)}
          </div>
          <blockquote className="text-2xl md:text-4xl font-light italic mb-8 max-w-4xl mx-auto leading-relaxed">
            "AstraYoga has completely transformed how we manage our retreat centers. The interface is as calming as a morning vinyasa flow."
          </blockquote>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-sage-soft"></div>
            <div className="text-left">
              <p className="font-bold">Elena Vance</p>
              <p className="text-sage-soft text-sm">Founder, Serenity Yoga Collective</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-sand">
        <div className="max-w-5xl mx-auto px-4">
          <Card className="bg-sage text-white p-12 text-center rounded-3xl border-none shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-32 -mt-32"></div>
            <div className="relative z-10">
              <h2 className="text-h2 text-white mb-6">Ready to find your studio's flow?</h2>
              <p className="text-lg text-sage-tint mb-10 max-w-xl mx-auto">
                Join hundreds of studios scaling their impact with AstraYoga's premium management suite.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full bg-white text-sage-deep hover:bg-sage-tint">
                    Launch Your Studio
                  </Button>
                </Link>
                <Link href="/login" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full border-white text-white hover:bg-white/10">
                    Talk to Support
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 bg-white border-t border-sand">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-sage flex items-center justify-center">
                <span className="text-white text-xs font-bold">A</span>
              </div>
              <span className="text-lg text-text-primary font-bold">AstraYoga</span>
            </div>
            <div className="flex gap-8 text-body-sm text-text-secondary">
              <a href="#" className="hover:text-sage">Terms</a>
              <a href="#" className="hover:text-sage">Privacy</a>
              <a href="#" className="hover:text-sage">Contact</a>
            </div>
            <p className="text-body-sm text-text-muted">
              © 2026 AstraYoga Platform. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
