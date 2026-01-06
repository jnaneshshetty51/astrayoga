import Link from 'next/link'
import {
  ArrowRight,
  Sparkles,
  Users,
  Calendar,
  TrendingUp,
  ShieldCheck,
  Layers,
  ShoppingBag,
  BarChart3,
  Target,
  MessageSquare,
  CheckCircle
} from 'lucide-react'
import { Button, Card, Badge } from '@/components/ui'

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
                  <Button variant="primary" size="sm">Start Free Trial</Button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-12 px-4 relative overflow-hidden">
        {/* Subtle Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-sage/20 mb-8 shadow-sm scale-110">
            <span className="flex h-2 w-2 rounded-full bg-status-success animate-pulse"></span>
            <span className="text-body-xs text-text-primary font-bold uppercase tracking-wider italic">Revenue-First Studio Management</span>
          </div>

          <h1 className="text-h1 text-text-primary md:text-[80px] mb-8 max-w-5xl mx-auto leading-[0.95] tracking-tight font-bold">
            Built to Multiply <br />
            <span className="text-sage-deep italic font-light drop-shadow-sm">Your Studio Revenue.</span>
          </h1>

          <p className="text-body text-text-secondary md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            Standardize your management while unlocking four distinct revenue streams. Join 200+ elite studios scaling through SaaS, Retail, and MaaS.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-16">
            <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
              <Link href="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:px-12 h-16 text-xl shadow-2xl shadow-sage/40 bg-sage-deep hover:bg-sage transition-all hover:scale-105 active:scale-95">
                  Start Your Free Trial
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-xs text-text-secondary font-medium uppercase tracking-tighter">
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3 w-3 text-status-success" /> 7-Day Free Trial</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3 w-3 text-status-success" /> No charge today</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3 w-3 text-status-success" /> Cancel anytime</span>
              </div>
            </div>
            <Link href="/login" className="w-full sm:w-auto group">
              <Button variant="outline" size="lg" className="w-full sm:px-10 h-16 text-xl bg-white/50 backdrop-blur-sm border-sage/20 hover:border-sage-deep hover:text-sage-deep transition-all">
                See it in Action
              </Button>
            </Link>
          </div>

          {/* Social Proof Bar */}
          <div className="flex flex-wrap justify-center items-center gap-x-12 gap-y-6 pt-8 border-t border-sage/10 grayscale opacity-60">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5" />
              <span className="text-body-sm font-bold tracking-tight">200+ ACTIVE STUDIOS</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="h-5 w-5" />
              <span className="text-body-sm font-bold tracking-tight">4.9/5 USER RATING</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5" />
              <span className="text-body-sm font-bold tracking-tight">TRUSTED BY ELITE YOGIS</span>
            </div>
          </div>
        </div>
      </section>

      {/* The Four Pillars of Monetization */}
      <section id="features" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <Badge variant="neutral" className="mb-4 bg-sand text-text-secondary border-none uppercase tracking-widest px-4 py-1">The AstraYoga Method</Badge>
            <h2 className="text-h2 text-text-primary mb-6 md:text-5xl">Stack Your Revenue Streams</h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
              Why settle for simple management? AstraYoga integrates four distinct profit centers into one professional dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Layers,
                title: "SaaS Engine",
                desc: "Enterprise-grade membership and recurring subscription management with automated billing.",
                color: "bg-blue-50 text-blue-600",
                stats: "99% Retention Rate"
              },
              {
                icon: ShoppingBag,
                title: "Affiliate Retail",
                desc: "Drop-shipped yoga gear and apparel integrated into your studio store. Zero inventory, pure profit.",
                color: "bg-status-success/10 text-status-success",
                stats: "15% Commission avg."
              },
              {
                icon: Target,
                title: "Growth MaaS",
                desc: "Professional 'Marketing-as-a-Service' to fill your classes via Instagram Ads and Google Ads.",
                color: "bg-status-error/10 text-status-error",
                stats: "20+ Leads/Month"
              },
              {
                icon: BarChart3,
                title: "Unified Hub",
                desc: "One central wallet for all earnings. Track every rupee from subscriptions, store, and services.",
                color: "bg-purple-50 text-purple-600",
                stats: "Real-time Payouts"
              }
            ].map((pillar, i) => (
              <Card key={i} className="p-8 border-none bg-sand/20 hover:shadow-2xl transition-all group relative overflow-hidden h-full flex flex-col">
                <div className="absolute top-0 right-0 w-24 h-24 bg-white/40 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform"></div>

                <div className={`w-14 h-14 rounded-2xl ${pillar.color} flex items-center justify-center mb-6 shadow-sm`}>
                  <pillar.icon className="h-7 w-7" />
                </div>

                <h3 className="text-h4 text-text-primary mb-4 font-bold">{pillar.title}</h3>
                <p className="text-body-sm text-text-secondary leading-relaxed mb-6 flex-1">
                  {pillar.desc}
                </p>

                <div className="pt-4 border-t border-white flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-muted">{pillar.stats}</span>
                  <ArrowRight className="h-4 w-4 text-text-disabled group-hover:text-sage-deep group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Revenue Hub Visual */}
      <section className="py-24 bg-sand/30 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8">
              <div>
                <Badge variant="info" className="mb-4 px-4 py-1">Advanced Analytics</Badge>
                <h2 className="text-h2 text-text-primary leading-tight md:text-5xl">
                  Watch Your Studio <br /> <span className="text-sage-deep font-light italic">Actually Grow.</span>
                </h2>
                <p className="text-body text-text-secondary mt-8 max-w-xl text-lg leading-relaxed">
                  Stop flying blind. Our Revenue Hub doesn't just show spreadsheets—it provides actionable growth "Smart Tasks" that tell you exactly how to fill your next class.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage-deep flex items-center justify-center">
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-body-sm font-bold text-text-primary italic">Live Attendance Tracking</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage-deep flex items-center justify-center">
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-body-sm font-bold text-text-primary italic">Automated Waitlists</span>
                  </div>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage-deep flex items-center justify-center">
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-body-sm font-bold text-text-primary italic">One-Click Withdrawals</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-6 h-6 rounded-full bg-sage-deep flex items-center justify-center">
                      <CheckCircle className="h-3.5 w-3.5 text-white" />
                    </div>
                    <span className="text-body-sm font-bold text-text-primary italic">Multi-Channel Marketing</span>
                  </div>
                </div>
              </div>

              <div className="pt-6">
                <Link href="/signup">
                  <Button size="lg" className="h-16 px-10 shadow-xl shadow-sage/20 bg-text-primary hover:bg-black transition-all group">
                    Build Your Empire
                    <TrendingUp className="ml-3 h-5 w-5 group-hover:-translate-y-1 transition-transform" />
                  </Button>
                </Link>
              </div>
            </div>

            {/* High-Fidelity UI Mockup */}
            <div className="relative scale-110 translate-x-12">
              <div className="absolute inset-0 bg-sage-deep rounded-[40px] rotate-3 scale-95 opacity-5 blur-2xl"></div>
              <Card className="p-0 border-none bg-white shadow-[0_50px_100px_-20px_rgba(45,64,56,0.15)] relative z-10 overflow-hidden rounded-[32px]">
                {/* Dashboard Bar */}
                <div className="h-14 bg-sand/50 border-b border-sand px-6 flex items-center justify-between">
                  <div className="flex gap-2">
                    <div className="w-3 h-3 rounded-full bg-status-error/20"></div>
                    <div className="w-3 h-3 rounded-full bg-status-warning/20"></div>
                    <div className="w-3 h-3 rounded-full bg-status-success/20"></div>
                  </div>
                  <div className="flex gap-4">
                    <div className="h-2 w-12 bg-sage/20 rounded-full"></div>
                    <div className="h-2 w-12 bg-sage/20 rounded-full"></div>
                  </div>
                </div>

                <div className="p-8 space-y-8">
                  {/* Stats Row */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-sage/5 rounded-2xl space-y-1">
                      <p className="text-[10px] font-bold text-sage-deep uppercase tracking-widest">Total Monthly Revenue</p>
                      <p className="text-3xl font-bold text-text-primary">₹1,84,500</p>
                      <p className="text-[10px] text-status-success font-bold">+12% from last month</p>
                    </div>
                    <div className="p-6 bg-purple-50 rounded-2xl space-y-1">
                      <p className="text-[10px] font-bold text-purple-600 uppercase tracking-widest">Passive Commissions</p>
                      <p className="text-3xl font-bold text-text-primary">₹24,900</p>
                      <p className="text-[10px] text-purple-400 font-bold">Generated while sleeping</p>
                    </div>
                  </div>

                  {/* Graph Area */}
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <p className="text-sm font-bold text-text-primary uppercase tracking-tight">Revenue Trajectory</p>
                      <div className="flex gap-2">
                        <div className="h-1.5 w-6 bg-sage rounded-full"></div>
                        <div className="h-1.5 w-6 bg-sand rounded-full"></div>
                      </div>
                    </div>
                    <div className="h-40 bg-sand/30 rounded-2xl flex items-end gap-3 p-4">
                      {[30, 45, 35, 70, 55, 90, 85, 100].map((h, i) => (
                        <div key={i} className="flex-1 bg-gradient-to-t from-sage/40 to-sage/10 rounded-t-xl group hover:from-sage hover:to-sage-tint transition-all" style={{ height: `${h}%` }}></div>
                      ))}
                    </div>
                  </div>

                  {/* Action Item */}
                  <div className="p-6 bg-amber-50 rounded-2xl border border-amber-100 flex items-center justify-between group cursor-pointer hover:bg-amber-100 transition-all">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center text-amber-600">
                        <Target className="h-6 w-6" />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-amber-900">Low Attendance Alert</p>
                        <p className="text-xs text-amber-700">"Morning Vinyasa" is 40% full. Launch ad campaign?</p>
                      </div>
                    </div>
                    <ArrowRight className="h-5 w-5 text-amber-400 group-hover:translate-x-1 transition-all" />
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Transparent Pricing Section */}
      <section id="pricing" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="neutral" className="mb-4 bg-sand text-text-secondary border-none uppercase tracking-widest px-4 py-1">Plans Preview</Badge>
            <h2 className="text-h2 text-text-primary mb-6 md:text-5xl">Transparent Pricing</h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto text-lg">
              Start your 7-day free trial. No charge today. Cancel anytime.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                name: 'Starter',
                price: '2,499',
                description: 'Perfect for independent instructors and small studios.',
                features: ['Up to 50 clients', 'Basic Scheduling', 'Essential Revenue Hub', '1 Location'],
                cta: 'Start with Starter',
                popular: false
              },
              {
                name: 'Growth',
                price: '5,999',
                description: 'Scale your revenue with advanced marketing and automation.',
                features: ['Up to 250 clients', 'Full Automation', 'Growth MaaS Access', 'Up to 3 Locations'],
                cta: 'Scale with Growth',
                popular: true
              },
              {
                name: 'Pro',
                price: '12,999',
                description: 'Enterprise-grade features for multi-location empires.',
                features: ['Unlimited Clients', 'Custom Analytics', 'Priority Support', 'Unlimited Locations'],
                cta: 'Join as Pro',
                popular: false
              }
            ].map((plan, i) => (
              <Card key={i} className={`p-8 rounded-[32px] flex flex-col h-full border-none transition-all hover:translate-y-[-8px] shadow-sm hover:shadow-2xl ${plan.popular ? 'bg-sage-deep text-white shadow-sage-deep/20 lg:scale-105 active:scale-100 z-10' : 'bg-sand/20 text-text-primary'}`}>
                {plan.popular && (
                  <Badge variant="success" className="w-fit mb-6 bg-white text-sage-deep border-none font-bold">MOST POPULAR</Badge>
                )}
                <h3 className="text-h4 font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-h2 font-bold italic">₹{plan.price}</span>
                  <span className={`text-body-sm font-medium ${plan.popular ? 'text-sage-tint' : 'text-text-muted'}`}>/ month</span>
                </div>
                <p className={`text-body-sm mb-8 leading-relaxed ${plan.popular ? 'text-sage-tint' : 'text-text-secondary'}`}>{plan.description}</p>

                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center gap-3">
                      <CheckCircle className={`h-5 w-5 flex-shrink-0 ${plan.popular ? 'text-white' : 'text-sage-deep'}`} />
                      <span className="text-body-sm font-medium">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/signup">
                  <Button className={`w-full h-14 text-base font-bold shadow-lg ${plan.popular ? 'bg-white text-sage-deep hover:bg-sand' : 'bg-sage-deep text-white hover:bg-sage'}`}>
                    {plan.cta}
                  </Button>
                </Link>
                <p className={`text-[10px] text-center mt-4 font-bold uppercase tracking-widest ${plan.popular ? 'text-sage-tint' : 'text-text-muted'}`}>
                  Auto-billing starts after 7 days
                </p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <Card className="bg-sage-deep text-white p-16 text-center rounded-[48px] border-none shadow-[0_40px_80px_-20px_rgba(45,64,56,0.3)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <Badge className="bg-white/20 text-white border-none px-6 py-1.5 mb-8 text-xs font-bold tracking-widest uppercase">Take the Next Step</Badge>
              <h2 className="text-h2 text-white mb-8 md:text-5xl leading-tight">Join the Elite 1% of Studio Owners.</h2>
              <p className="text-xl text-sage-tint mb-12 leading-relaxed font-light">
                Standardize your operations, multiply your revenue, and lead your community with AstraYoga. Start your 7-day masterclass today.
              </p>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full bg-white text-sage-deep hover:bg-sage-tint shadow-2xl px-12 h-16 text-lg font-bold">
                    Join AstraYoga Now
                  </Button>
                </Link>
                <Link href="/login" className="w-full sm:w-auto">
                  <Button variant="outline" size="lg" className="w-full border-white/30 text-white hover:bg-white/10 px-10 h-16 text-lg">
                    View Enterprise Plan
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-sand/30 border-t border-sage/10">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
            <div className="col-span-1 md:col-span-2 space-y-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-sage-deep flex items-center justify-center">
                  <span className="text-white font-bold leading-none">A</span>
                </div>
                <span className="text-2xl text-text-primary font-bold tracking-tight">AstraYoga</span>
              </div>
              <p className="text-body-sm text-text-secondary max-w-sm leading-relaxed">
                The world's leading revenue-first studio management platform. Built by practitioners, for founders.
              </p>
              <div className="flex gap-4">
                <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-sage/10 flex items-center justify-center hover:bg-sage-tint transition-all cursor-pointer">
                  <Target className="h-4 w-4 text-text-secondary" />
                </div>
                <div className="w-8 h-8 rounded-full bg-white shadow-sm border border-sage/10 flex items-center justify-center hover:bg-sage-tint transition-all cursor-pointer">
                  <Users className="h-4 w-4 text-text-secondary" />
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <h5 className="font-bold text-text-primary uppercase tracking-widest text-xs">Platform</h5>
              <ul className="space-y-4 text-body-sm text-text-secondary">
                <li className="hover:text-sage-deep cursor-pointer transition-colors">SaaS Engine</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Affiliate Store</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Growth MaaS</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">ROI Analytics</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h5 className="font-bold text-text-primary uppercase tracking-widest text-xs">Company</h5>
              <ul className="space-y-4 text-body-sm text-text-secondary">
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Our Story</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Manifesto</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Contact</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Enterprise</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-sage/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-body-xs text-text-muted italic">
              © 2026 AstraYoga Platform. Revenue-First Management.
            </p>
            <div className="flex gap-8 text-body-xs text-text-muted font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-sage-deep">Terms</a>
              <a href="#" className="hover:text-sage-deep">Privacy</a>
              <a href="#" className="hover:text-sage-deep">Security</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
