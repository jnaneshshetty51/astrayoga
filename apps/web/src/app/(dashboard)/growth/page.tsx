'use client'

import {
  Target,
  Megaphone,
  MessageSquare,
  Instagram,
  Sparkles,
  Users,
  TrendingUp,
  Zap,
  ArrowRight,
  PlayCircle,
  BarChart3,
  Search,
  Loader2
} from 'lucide-react'
import { Card, Button, Badge } from '@/components/ui'
import { MOCK_MARKETING_SERVICES } from '@/lib/mock-data'
import { useMarketingServices } from '@/hooks/useMonetization'

export default function GrowthHubPage() {
  const { data: services, isLoading } = useMarketingServices()

  const getIconForType = (type: string) => {
    switch (type.toLowerCase()) {
      case 'ads': return Target
      case 'social': return Instagram
      case 'automation': return MessageSquare
      default: return Sparkles
    }
  }

  const getColorForType = (type: string) => {
    switch (type.toLowerCase()) {
      case 'ads': return 'text-status-error'
      case 'social': return 'text-pink-500'
      case 'automation': return 'text-status-success'
      default: return 'text-purple-500'
    }
  }

  return (
    <div className="space-y-10 animate-fade-in pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h1 className="text-h1 text-text-primary">Grow Your Studio</h1>
          <p className="text-body text-text-secondary mt-1">
            Marketing-as-a-Service (MaaS) to scale your classes and community.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" icon={BarChart3}>View Marketing ROI</Button>
          <Button variant="primary" icon={Zap} iconPosition="right">Get Growth Audit</Button>
        </div>
      </div>

      {/* Featured Service Card */}
      <Card className="p-0 border-none bg-gradient-to-br from-sage to-sage-deep text-white shadow-2xl overflow-hidden relative group">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 rounded-full translate-x-1/2 -translate-y-1/2 transition-transform group-hover:scale-110"></div>
        <div className="flex flex-col lg:flex-row items-center gap-10 p-10 relative z-10">
          <div className="flex-1 space-y-6 text-center lg:text-left">
            <Badge className="bg-white/20 text-white border-0 px-4 py-1.5 uppercase font-bold tracking-widest">Most Popular</Badge>
            <h2 className="text-h1 text-white leading-tight">Fill Your Classes with<br />Expert Ad Management</h2>
            <p className="text-sage-tint text-lg max-w-xl mx-auto lg:mx-0">
              We manage your entire marketing funnel—from creative design to ad placement—guaranteeing 20+ leads in your first month.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
              <Button size="lg" className="bg-white text-sage-deep hover:bg-sage-tint border-0 font-bold px-8">
                Request Strategy Call
              </Button>
              <Button variant="outline" size="lg" className="border-white/30 text-white bg-white/5 hover:bg-white/10" icon={PlayCircle}>
                Watch Case Study
              </Button>
            </div>
          </div>
          <div className="w-full lg:w-80 space-y-4">
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 p-6 text-center" hover={false}>
              <p className="text-body-xs text-sage-tint uppercase font-bold tracking-widest">Target Leads</p>
              <p className="text-h2 text-white mt-1">120-150</p>
              <p className="text-body-xs text-sage-tint mt-1">Avg per campaign</p>
            </Card>
            <Card className="bg-white/10 backdrop-blur-md border border-white/20 p-6 text-center" hover={false}>
              <p className="text-body-xs text-sage-tint uppercase font-bold tracking-widest">Avg Cost Per Lead</p>
              <p className="text-h2 text-white mt-1">₹85</p>
              <div className="flex items-center justify-center gap-1 text-status-success text-body-xs mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>12% Lower than industry avg</span>
              </div>
            </Card>
          </div>
        </div>
      </Card>

      {/* Service Catalog */}
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <h3 className="text-h3 text-text-primary font-bold">Marketing Services Catalog</h3>
          <div className="hidden md:flex items-center gap-2">
            <Badge variant="neutral">Social Media</Badge>
            <Badge variant="neutral">Advertising</Badge>
            <Badge variant="neutral">Automation</Badge>
          </div>
        </div>

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Array(4).fill(0).map((_, i) => (
              <div key={i} className="h-48 animate-pulse bg-sand/20 rounded-card" />
            ))}
          </div>
        ) : (services && services.length > 0) || MOCK_MARKETING_SERVICES.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {(services || MOCK_MARKETING_SERVICES).map((service) => {
              const Icon = getIconForType(service.type)
              return (
                <Card key={service.id} className="p-8 border-none bg-white shadow-xl hover:shadow-2xl transition-all duration-300 group">
                  <div className="flex flex-col md:flex-row gap-8">
                    <div className={`w-20 h-20 rounded-3xl bg-sand flex items-center justify-center shrink-0 ${getColorForType(service.type)} transform transition-transform group-hover:rotate-6`}>
                      <Icon className="h-10 w-10" />
                    </div>
                    <div className="flex-1 space-y-4">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-h4 text-text-primary font-bold">{service.name}</h4>
                          <div className="flex gap-2 mt-2">
                            <Badge variant="info" size="sm" className="bg-sage/5 text-sage-deep border-sage/10 uppercase text-[9px] tracking-wider">{service.type}</Badge>
                          </div>
                        </div>
                      </div>
                      <p className="text-body-sm text-text-secondary leading-relaxed">
                        {service.description}
                      </p>
                      <div className="flex items-center justify-between pt-4 border-t border-sand">
                        <p className="text-h4 text-text-primary font-bold">₹{Number(service.price).toLocaleString()}</p>
                        <Button variant="ghost" size="sm" className="text-sage-deep font-bold p-0 group">
                          Learn More <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              )
            })}
          </div>
        ) : (
          <Card className="p-12 text-center border-none bg-white">
            <Megaphone className="h-12 w-12 text-text-disabled mx-auto mb-4" />
            <h3 className="text-h4 text-text-primary font-bold">No services available</h3>
            <p className="text-body-sm text-text-secondary mt-1">Our marketing experts are currently updating the catalog.</p>
          </Card>
        )}
      </div>

      {/* Trust Quote */}
      <Card className="p-8 border-none bg-sand/30 text-center space-y-6">
        <div className="flex justify-center -space-x-3">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-sage/20 shadow-sm overflow-hidden flex items-center justify-center text-sage-deep font-bold text-xs uppercase">
              U{i}
            </div>
          ))}
          <div className="w-12 h-12 rounded-full border-4 border-white bg-sage text-white shadow-sm flex items-center justify-center font-bold text-xs">
            +120
          </div>
        </div>
        <p className="text-body text-text-primary font-medium max-w-2xl mx-auto italic">
          "The Ad Management service alone recovered my entire AstraYoga subscription cost in just two weeks of new studio signups."
        </p>
        <p className="text-body-sm text-text-secondary">
          <strong>Rahul Kumar</strong> — Founder, Prana Flow Yoga
        </p>
      </Card>
    </div>
  )
}
