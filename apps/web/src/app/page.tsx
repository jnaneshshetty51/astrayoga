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
  CheckCircle,
  Building2,
  User,
  AlertCircle,
  HelpCircle,
  IndianRupee,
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
      <section className="pt-32 pb-20 px-4 relative overflow-hidden bg-white">
        {/* Subtle Background Decoration */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10 pointer-events-none">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-sage/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-sage/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>
        </div>

        <div className="max-w-7xl mx-auto text-center">
          <Badge variant="neutral" className="mb-6 bg-sage-tint text-sage-deep border-none px-4 py-1.5 uppercase tracking-widest text-[10px] font-bold">
            Masterclass Studio Management
          </Badge>

          <h1 className="text-h1 text-text-primary md:text-[84px] mb-8 max-w-5xl mx-auto leading-[0.9] tracking-tight font-bold">
            Run Your Yoga Studio. <br />
            <span className="text-sage-deep italic font-light">Grow Your Revenue.</span>
          </h1>

          <p className="text-body text-text-secondary md:text-xl mb-12 max-w-2xl mx-auto leading-relaxed">
            All-in-one platform to manage classes, clients, payments, and earn beyond sessions. Join 200+ elite studios scaling through AstraYoga.
          </p>

          <div className="flex flex-col items-center justify-center gap-6 mb-16">
            <div className="flex flex-col items-center gap-4 w-full sm:w-auto">
              <Link href="/signup" className="w-full sm:w-auto">
                <Button size="lg" className="w-full sm:px-14 h-16 text-xl shadow-2xl shadow-sage/40 bg-sage-deep hover:bg-sage transition-all hover:scale-105 active:scale-95">
                  Start 7-Day Free Trial
                  <ArrowRight className="ml-3 h-6 w-6" />
                </Button>
              </Link>
              <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-xs text-text-secondary font-medium uppercase tracking-tighter">
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-status-success" /> No charge today</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-status-success" /> Cancel anytime</span>
                <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5 text-status-success" /> Auto-billing after trial</span>
              </div>
            </div>
            <Link href="/login" className="text-body-sm font-semibold text-text-secondary hover:text-sage-deep transition-colors">
              Already have an account? Sign In
            </Link>
          </div>

          {/* Device Mockup Preview */}
          <div className="relative max-w-5xl mx-auto mt-20">
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-sand to-transparent -z-10"></div>
            <div className="p-4 bg-white rounded-[32px] shadow-2xl border border-sage/10 relative z-10">
              <div className="rounded-[24px] overflow-hidden border border-sage/5 shadow-inner">
                <img
                  src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1200"
                  alt="AstraYoga Dashboard Preview"
                  className="w-full h-auto grayscale-[0.2] opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Who It's For */}
      <section className="py-24 bg-sand">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-h2 text-text-primary md:text-4xl font-bold">Built for Every Growth Stage</h2>
            <p className="text-body text-text-secondary mt-4 max-w-2xl mx-auto leading-relaxed">
              Whether you're a solo instructor or a multi-location empire, AstraYoga provides the tools to professionalize and scale.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: "Yoga Studio Owners",
                pain: "Drowning in admin work",
                benefit: "Automated billing & scheduling",
                icon: Building2
              },
              {
                title: "Independent Instructors",
                pain: "Inconsistent class income",
                benefit: "Passive retail commissions",
                icon: User
              },
              {
                title: "Boutique Wellness",
                pain: "Hard to track client growth",
                benefit: "Revenue-first CRM & analytics",
                icon: Sparkles
              },
              {
                title: "Multi-location Studios",
                pain: "Fragmented operations",
                benefit: "Unified platform control",
                icon: Layers
              }
            ].map((card, i) => (
              <Card key={i} className="p-8 border-none bg-white hover:shadow-xl transition-all group">
                <div className="w-12 h-12 rounded-xl bg-sage-tint flex items-center justify-center mb-6">
                  {/* Since I need Building2/User icons, I'll use placeholders if not imported */}
                  <div className="text-sage-deep italic font-bold">0{i + 1}</div>
                </div>
                <h3 className="text-body font-bold text-text-primary mb-4">{card.title}</h3>
                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 text-status-error/50 mt-0.5" />
                    <p className="text-body-sm text-text-secondary leading-tight italic">"{card.pain}"</p>
                  </div>
                  <div className="flex items-start gap-2">
                    <CheckCircle className="h-4 w-4 text-status-success mt-0.5" />
                    <p className="text-body-sm font-medium text-text-primary leading-tight">{card.benefit}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* The Problem (Empathy) */}
      <section className="py-24 bg-white border-y border-sage/5">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <Badge variant="neutral" className="mb-6 bg-status-error/5 text-status-error border-none px-4 py-1 uppercase tracking-widest text-[10px] font-bold">
            The Reality Check
          </Badge>
          <h2 className="text-h2 text-text-primary md:text-5xl font-bold mb-12">
            Running a studio shouldn't feel <br />
            <span className="text-status-error italic font-light font-serif">harder than teaching yoga.</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-left max-w-4xl mx-auto">
            <div className="space-y-6">
              {[
                "Too many disconnected tools to manage",
                "Manual tracking of clients & payments",
                "Inconsistent revenue month-over-month",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-status-error/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-status-error font-bold text-xs">×</span>
                  </div>
                  <p className="text-body text-text-secondary">{point}</p>
                </div>
              ))}
            </div>
            <div className="space-y-6">
              {[
                "No time left for actual marketing",
                "No additional income streams beyond mat space",
                "Operational burnout is closer than you think",
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-4">
                  <div className="w-6 h-6 rounded-full bg-status-error/10 flex items-center justify-center shrink-0 mt-1">
                    <span className="text-status-error font-bold text-xs">×</span>
                  </div>
                  <p className="text-body text-text-secondary">{point}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 p-8 bg-sand/30 rounded-[32px] border border-sage/10 relative overflow-hidden">
            <p className="text-xl text-text-primary font-medium italic relative z-10">
              "I built AstraYoga because I was tired of seeing brilliant teachers struggle with mediocre systems. It's time your business worked as hard as you do."
            </p>
            <p className="text-body-sm text-text-secondary mt-4">— Jnanesh Shetty, Founder of AstraYoga</p>
          </div>
        </div>
      </section>

      {/* The Solution - Feature Pillars */}
      <section id="features" className="py-32 bg-sand/20">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <Badge variant="neutral" className="mb-4 bg-sage-tint text-sage-deep border-none uppercase tracking-widest px-4 py-1 font-bold text-[10px]">Your Single Source of Truth</Badge>
            <h2 className="text-h2 text-text-primary mb-6 md:text-5xl font-bold">Everything You Need, <span className="text-sage-deep italic font-light">In One Professional Hub.</span></h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
              Stop switching tabs. AstraYoga integrates the four pillars of a modern, profitable studio into one seamless dashboard.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                icon: Building2,
                title: "Studio Management",
                desc: "Schedule classes, track attendance, and manage your instructors without the spreadsheets.",
                color: "bg-blue-50 text-blue-600",
              },
              {
                icon: IndianRupee,
                title: "Payments & Memberships",
                desc: "Automated recurring billing, one-time payments, and instant digital memberships.",
                color: "bg-status-success/10 text-status-success",
              },
              {
                icon: MessageSquare,
                title: "Growth & CRM",
                desc: "Professional marketing tools to fill classes and convert leads into loyal students.",
                color: "bg-status-error/10 text-status-error",
              },
              {
                icon: BarChart3,
                title: "Business Analytics",
                desc: "Real-time insights into your revenue, retention, and studio health.",
                color: "bg-purple-50 text-purple-600",
              }
            ].map((pillar, i) => (
              <Card key={i} className="p-8 border-none bg-white hover:shadow-2xl transition-all group relative overflow-hidden h-full flex flex-col shadow-sm">
                <div className="absolute top-0 right-0 w-24 h-24 bg-sage-tint/20 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:scale-110 transition-transform"></div>

                <div className={`w-14 h-14 rounded-2xl ${pillar.color} flex items-center justify-center mb-6 shadow-sm`}>
                  <pillar.icon className="h-7 w-7" />
                </div>

                <h3 className="text-h4 text-text-primary mb-4 font-bold">{pillar.title}</h3>
                <p className="text-body-sm text-text-secondary leading-relaxed mb-6 flex-1">
                  {pillar.desc}
                </p>
                <div className="pt-4 border-t border-sage/5 flex items-center justify-between">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-text-disabled group-hover:text-sage-deep transition-colors">Learn More</span>
                  <ArrowRight className="h-4 w-4 text-text-disabled group-hover:text-sage-deep group-hover:translate-x-1 transition-all" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How the Free Trial Works */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="neutral" className="mb-4 bg-sage-tint text-sage-deep border-none uppercase tracking-widest px-4 py-1 font-bold text-[10px]">Zero Risk. Total Clarity.</Badge>
            <h2 className="text-h2 text-text-primary md:text-5xl font-bold mb-6">Start Your Masterclass Journey</h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
              We've removed the friction. Here is exactly how your first 7 days with AstraYoga will look.
            </p>
          </div>

          <div className="relative">
            {/* Connection Line (Desktop) */}
            <div className="hidden lg:block absolute top-1/2 left-0 w-full h-0.5 bg-sage/10 -translate-y-1/2 -z-10"></div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { step: "01", title: "Sign up in minutes", desc: "No long forms. Just your basic studio details to get started." },
                { step: "02", title: "Authorize Trial", desc: "Set up your e-mandate. No charge will be made today." },
                { step: "03", title: "Use Everything", desc: "Full access to all Pro features for 7 days. No limits." },
                { step: "04", title: "Grow or Cancel", desc: "Auto-billing starts on Day 8, or cancel anytime before that." }
              ].map((item, i) => (
                <div key={i} className="bg-white p-8 rounded-[32px] border border-sage/10 shadow-sm relative group hover:border-sage-deep/30 transition-all">
                  <div className="w-12 h-12 rounded-full bg-sage-deep text-white flex items-center justify-center font-bold mb-6 group-hover:scale-110 transition-transform shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-body font-bold text-text-primary mb-3">{item.title}</h3>
                  <p className="text-body-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 text-center">
            <Link href="/signup">
              <Button size="lg" className="h-16 px-12 bg-sage-deep hover:bg-sage text-lg font-bold shadow-xl shadow-sage/20">
                Start Your Risk-Free Trial
              </Button>
            </Link>
            <p className="text-body-xs text-text-disabled mt-4 italic">You won't be charged during the trial period.</p>
          </div>
        </div>
      </section>

      {/* Features Snapshot */}
      <section className="py-24 bg-sand/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-20">
            <Badge variant="neutral" className="mb-4 bg-text-primary text-white border-none uppercase tracking-widest px-4 py-1 font-bold text-[10px]">Value Preview</Badge>
            <h2 className="text-h2 text-text-primary md:text-5xl font-bold">Unmatched Depth. <span className="text-sage-deep italic font-light">Unrivaled Ease.</span></h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Users, title: "Client Management", desc: "Detailed profiles, attendance history, and automatic birthday nudges." },
              { icon: Calendar, title: "Class Scheduling", desc: "Drag-and-drop scheduling with automatic waitlist management." },
              { icon: User, title: "Instructor Portal", desc: "Give your team their own dashboard to track classes and earnings." },
              { icon: IndianRupee, title: "Payments & Billing", desc: "Secure gateway integration with automated GST invoices." },
              { icon: BarChart3, title: "Reports & Analytics", desc: "Real-time revenue snapshots and client retention cohort heatmaps." },
              { icon: ShoppingBag, title: "Store & Affiliate", desc: "Integrated retail store with zero-inventory affiliate commissions." }
            ].map((feature, i) => (
              <div key={feature.title} className="flex gap-6 p-6 rounded-2xl hover:bg-white transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-white shadow-sm flex items-center justify-center shrink-0 group-hover:bg-sage-tint transition-colors">
                  <feature.icon className="h-6 w-6 text-sage-deep" />
                </div>
                <div>
                  <h4 className="text-body font-bold text-text-primary mb-2">{feature.title}</h4>
                  <p className="text-body-sm text-text-secondary leading-relaxed">{feature.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earn More Differentiator */}
      <section className="py-24 bg-sage-deep text-white overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl"></div>
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="neutral" className="mb-6 bg-white/10 text-white border-none px-4 py-1 uppercase tracking-widest text-[10px] font-bold">The AstraYoga Edge</Badge>
              <h2 className="text-h2 md:text-5xl font-bold mb-8 leading-tight">
                Earn More. <br />
                <span className="text-sage-tint italic font-light">Even When You're Not Teaching.</span>
              </h2>
              <p className="text-xl text-sage-tint mb-12 leading-relaxed font-light">
                AstraYoga is the only platform that turns your studio into a retail powerhouse without the inventory headache.
              </p>

              <div className="space-y-8">
                {[
                  { title: "Built-in Global Store", desc: "Your own digital storefront with premium yoga gear ready to ship." },
                  { title: "Affiliate Commissions", desc: "Earn up to 15% on every product referral automatically." },
                  { title: "Referral Rewards", desc: "Invite other teachers and earn platform credits or cash." },
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                      <Sparkles className="h-6 w-6 text-sage-tint" />
                    </div>
                    <div>
                      <h4 className="text-lg font-bold mb-1">{item.title}</h4>
                      <p className="text-sage-tint/80 text-body-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <Card className="bg-white/5 border-white/10 p-8 backdrop-blur-md rounded-[40px] shadow-2xl">
                <div className="space-y-6">
                  <div className="flex justify-between items-center pb-6 border-b border-white/10">
                    <p className="text-body-sm font-bold uppercase tracking-widest text-sage-tint">Passive Income Snapshot</p>
                    <Badge variant="success" className="bg-status-success text-white border-none">LIVE DATA</Badge>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="p-6 bg-white/5 rounded-2xl">
                      <p className="text-[10px] font-bold text-sage-tint uppercase tracking-widest mb-1">Store Sales</p>
                      <p className="text-3xl font-bold">₹42,300</p>
                    </div>
                    <div className="p-6 bg-sage-tint/20 rounded-2xl">
                      <p className="text-[10px] font-bold text-sage-deep uppercase tracking-widest mb-1">Your Commission</p>
                      <p className="text-3xl font-bold text-sage-deep">₹6,345</p>
                    </div>
                  </div>
                  <div className="p-6 bg-white/5 rounded-2xl border border-white/10 flex items-center justify-between">
                    <div>
                      <p className="text-body-sm font-bold">Next Payout</p>
                      <p className="text-body-xs text-sage-tint">Estimated for Oct 15th</p>
                    </div>
                    <Button size="sm" variant="secondary" className="bg-white text-sage-deep hover:bg-sand">Withdraw Cash</Button>
                  </div>
                </div>
              </Card>
              {/* Decorative Element */}
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-sage-tint/20 rounded-full blur-2xl -z-10"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Plans Preview */}
      <section id="pricing" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="neutral" className="mb-4 bg-sand text-text-secondary border-none uppercase tracking-widest px-4 py-1 font-bold text-[10px]">Simple. Transparent. Scalable.</Badge>
            <h2 className="text-h2 text-text-primary md:text-5xl font-bold mb-6">Choose Your Growth Path</h2>
            <p className="text-body text-text-secondary max-w-2xl mx-auto text-lg leading-relaxed">
              Start your 7-day free trial today. No hidden fees. No surprises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {[
              {
                name: "Starter",
                price: "2,499",
                desc: "Essential tools for solo teachers and boutique setups.",
                features: ["Up to 50 active clients", "Class scheduling", "Basic revenue tracking", "Email support"],
                cta: "Start Free Trial",
                popular: false
              },
              {
                name: "Growth",
                price: "5,999",
                desc: "Advanced features for studios looking to scale revenue.",
                features: ["Up to 250 active clients", "Automated waitlists", "Affiliate store access", "Priority chat support"],
                cta: "Start Free Trial",
                popular: true
              },
              {
                name: "Pro",
                price: "12,999",
                desc: "Unrestricted power for multi-location studio empires.",
                features: ["Unlimited active clients", "Multi-location support", "Custom analytics hub", "Dedicated account manager"],
                cta: "Start Free Trial",
                popular: false
              }
            ].map((plan, i) => (
              <Card key={i} className={`p-10 rounded-[40px] border-none flex flex-col h-full transition-all hover:scale-[1.02] shadow-sm hover:shadow-2xl ${plan.popular ? 'bg-sage-deep text-white shadow-sage-deep/20 lg:scale-105 z-10' : 'bg-sand/30 text-text-primary'}`}>
                {plan.popular && (
                  <Badge className="w-fit mb-6 bg-white text-sage-deep border-none font-bold text-[10px] tracking-widest px-4 py-1">MOST POPULAR</Badge>
                )}
                <h3 className="text-h4 font-bold mb-2">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mb-6">
                  <span className="text-h2 font-bold font-serif italic">₹{plan.price}</span>
                  <span className={`text-body-sm font-medium ${plan.popular ? 'text-sage-tint' : 'text-text-muted'}`}>/mo</span>
                </div>
                <p className={`text-body-sm mb-8 leading-relaxed ${plan.popular ? 'text-sage-tint' : 'text-text-secondary'}`}>{plan.desc}</p>

                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <CheckCircle className={`h-5 w-5 shrink-0 mt-0.5 ${plan.popular ? 'text-white' : 'text-sage-deep'}`} />
                      <span className="text-body-sm font-medium">{f}</span>
                    </li>
                  ))}
                </ul>

                <Link href="/signup">
                  <Button className={`w-full h-14 text-base font-bold rounded-2xl ${plan.popular ? 'bg-white text-sage-deep hover:bg-sand' : 'bg-sage-deep text-white hover:bg-sage'}`}>
                    {plan.cta}
                  </Button>
                </Link>
                <div className="mt-4 text-center">
                  <p className={`text-[10px] font-bold uppercase tracking-widest ${plan.popular ? 'text-sage-tint' : 'text-text-muted'}`}>Auto-billing starts after 7 days</p>
                </div>
              </Card>
            ))}
          </div>

          <div className="mt-16 text-center">
            <button className="text-body-sm font-bold text-text-secondary hover:text-sage-deep transition-colors underline underline-offset-8 decoration-sage/30">
              Compare all features in detail →
            </button>
          </div>
        </div>
      </section>

      {/* Social Proof / Trust */}
      <section className="py-24 bg-sand/30">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <Badge variant="neutral" className="mb-6 bg-sage-tint text-sage-deep border-none px-4 py-1 uppercase tracking-widest text-[10px] font-bold italic">Community Proof</Badge>
              <h2 className="text-h2 text-text-primary md:text-5xl font-bold mb-8">Trusted by Elite <span className="text-sage-deep italic font-light">Indian Studios.</span></h2>
              <p className="text-body text-text-secondary mb-12 max-w-lg leading-relaxed">
                Join 200+ yoga studios and independent instructors who have professionalized their operations and grown their revenue with AstraYoga.
              </p>
              <div className="flex flex-wrap gap-8 opacity-50 grayscale hover:grayscale-0 transition-all">
                {/* Placeholder Logos */}
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="h-8 w-24 bg-text-disabled/20 rounded-lg flex items-center justify-center font-bold text-xs uppercase tracking-tighter">STUDIO {i}</div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              {[
                {
                  quote: "AstraYoga didn't just help me manage my classes; it opened up a new revenue stream with the affiliate store that now covers half my studio's rent.",
                  author: "Priya Sharma",
                  role: "Studio Director, Vayu Yoga"
                },
                {
                  quote: "The automated billing and e-mandate setup is a game changer for the Indian market. No more chasing clients for monthly payments.",
                  author: "Rahul Verma",
                  role: "Independent Yoga Consultant"
                }
              ].map((testimony, i) => (
                <Card key={i} className="p-8 border-none bg-white shadow-soft hover:shadow-xl transition-all">
                  <p className="text-body italic text-text-primary mb-6">"{testimony.quote}"</p>
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-full bg-sage-tint flex items-center justify-center font-bold text-sage-deep">{testimony.author[0]}</div>
                    <div>
                      <p className="text-body-sm font-bold text-text-primary">{testimony.author}</p>
                      <p className="text-body-xs text-text-secondary">{testimony.role}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <Badge variant="neutral" className="mb-4 bg-sand text-text-secondary border-none uppercase tracking-widest px-4 py-1 font-bold text-[10px]">Got Questions?</Badge>
            <h2 className="text-h2 text-text-primary md:text-5xl font-bold">Frequently Asked</h2>
          </div>

          <div className="space-y-4">
            {[
              { q: "Is payment required for the 7-day trial?", a: "Yes, we require a payment authorization (e-mandate) to start the trial. However, you will NOT be charged until the trial period ends. This ensures a seamless transition to your chosen plan." },
              { q: "Can I cancel my trial anytime?", a: "Absolutely. You can cancel with a single click from your dashboard at any point during the 7 days without being billed." },
              { q: "Is my student data secure?", a: "Security is our top priority. We use industry-standard encryption and never share your data with third parties. You own your client list." },
              { q: "What happens if one of my payments fails?", a: "AstraYoga automatically retries failed payments and sends a polite notification to the client. You can also track and manage past-due accounts from your billing dashboard." },
            ].map((faq, i) => (
              <details key={i} className="group border border-sage/10 rounded-2xl overflow-hidden hover:border-sage-deep/30 transition-all">
                <summary className="flex items-center justify-between p-6 cursor-pointer list-none bg-sand/20 group-open:bg-white transition-colors">
                  <span className="text-body font-bold text-text-primary">{faq.q}</span>
                  <HelpCircle className="h-5 w-5 text-text-disabled group-open:rotate-180 transition-transform" />
                </summary>
                <div className="p-6 pt-0 bg-white">
                  <p className="text-body-sm text-text-secondary leading-relaxed">{faq.a}</p>
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 bg-white">
        <div className="max-w-5xl mx-auto px-4">
          <Card className="bg-sage-deep text-white p-16 text-center rounded-[48px] border-none shadow-[0_40px_80px_-20px_rgba(45,64,56,0.3)] relative overflow-hidden group">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/asfalt-light.png')] opacity-10"></div>
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-32 -mt-32 blur-3xl group-hover:bg-white/10 transition-all duration-700"></div>

            <div className="relative z-10 max-w-2xl mx-auto">
              <Badge className="bg-white/20 text-white border-none px-6 py-1.5 mb-8 text-[10px] font-bold tracking-widest uppercase">Take the Leap</Badge>
              <h2 className="text-h2 text-white mb-8 md:text-5xl leading-tight font-bold">Start Managing and Growing Your Studio Today.</h2>
              <p className="text-xl text-sage-tint mb-12 leading-relaxed font-light">
                Professionalize your business, unlock passive revenue, and refocus on what you love most: Teaching Yoga.
              </p>

              <div className="flex flex-col items-center gap-6">
                <Link href="/signup" className="w-full sm:w-auto">
                  <Button variant="secondary" size="lg" className="w-full bg-white text-sage-deep hover:bg-sand shadow-2xl px-12 h-16 text-lg font-bold">
                    Start 7-Day Free Trial
                  </Button>
                </Link>
                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-body-xs text-sage-tint uppercase tracking-tighter">
                  <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5" /> No charge today</span>
                  <span className="flex items-center gap-1.5"><CheckCircle className="h-3.5 w-3.5" /> Cancel anytime</span>
                </div>
              </div>
            </div>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-sand border-t border-sage/10">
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
                The world's leading revenue-first studio management platform. Built for Indian Yoga practitioners and studio owners.
              </p>
              <div className="pt-4 flex gap-4">
                <Link href="/signup">
                  <Button size="sm" variant="outline" className="border-sage/20 text-text-secondary">Start Trial</Button>
                </Link>
              </div>
            </div>

            <div className="space-y-6">
              <h5 className="font-bold text-text-primary uppercase tracking-widest text-[10px]">Product</h5>
              <ul className="space-y-4 text-body-sm text-text-secondary">
                <li><Link href="#features" className="hover:text-sage-deep transition-colors">Features</Link></li>
                <li><Link href="#pricing" className="hover:text-sage-deep transition-colors">Pricing</Link></li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Affiliate Store</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Mobile App</li>
              </ul>
            </div>

            <div className="space-y-6">
              <h5 className="font-bold text-text-primary uppercase tracking-widest text-[10px]">Company</h5>
              <ul className="space-y-4 text-body-sm text-text-secondary">
                <li className="hover:text-sage-deep cursor-pointer transition-colors">About Us</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Privacy Policy</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Terms of Service</li>
                <li className="hover:text-sage-deep cursor-pointer transition-colors">Contact Support</li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-sage/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-body-xs text-text-muted italic">
              © 2026 AstraYoga Platform. A product by AstraWellness India.
            </p>
            <div className="flex gap-8 text-body-xs text-text-muted font-bold uppercase tracking-widest">
              <a href="#" className="hover:text-sage-deep transition-colors">Instagram</a>
              <a href="#" className="hover:text-sage-deep transition-colors">LinkedIn</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
