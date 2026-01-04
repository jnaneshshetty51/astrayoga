'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Palette,
  Upload,
  Eye,
  Save,
  Globe,
  Image,
  Type,
  Paintbrush,
  CheckCircle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Input } from '@/components/ui'

// Current branding settings
const currentBranding = {
  logo: '/logo.png',
  logoLight: '/logo-light.png',
  favicon: '/favicon.ico',
  primaryColor: '#6B8E73',
  secondaryColor: '#C9A76C',
  accentColor: '#C17E61',
  fontFamily: 'Inter',
  customDomain: 'studio.astrayoga.com',
  domainVerified: true,
}

// Font options
const fontOptions = [
  { id: 'inter', name: 'Inter', sample: 'Aa Bb Cc 123' },
  { id: 'poppins', name: 'Poppins', sample: 'Aa Bb Cc 123' },
  { id: 'roboto', name: 'Roboto', sample: 'Aa Bb Cc 123' },
  { id: 'opensans', name: 'Open Sans', sample: 'Aa Bb Cc 123' },
]

export default function BrandingSettingsPage() {
  const [primaryColor, setPrimaryColor] = useState(currentBranding.primaryColor)
  const [secondaryColor, setSecondaryColor] = useState(currentBranding.secondaryColor)
  const [accentColor, setAccentColor] = useState(currentBranding.accentColor)
  const [selectedFont, setSelectedFont] = useState('inter')
  const [customDomain, setCustomDomain] = useState(currentBranding.customDomain)
  const [hasChanges, setHasChanges] = useState(false)

  const handleColorChange = (setter: any) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setter(e.target.value)
    setHasChanges(true)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Branding Settings</h1>
          <p className="text-body text-text-secondary mt-1">
            Customize your studio's appearance for clients
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/settings/branding/preview">
            <Button variant="secondary" icon={Eye}>
              Preview
            </Button>
          </Link>
          <Button variant="primary" icon={Save} disabled={!hasChanges}>
            Save Changes
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Settings */}
        <div className="lg:col-span-2 space-y-6">
          {/* Logo Upload */}
          <Card>
            <CardHeader title="Logo" subtitle="Upload your studio logo" icon={<Image className="h-5 w-5 text-sage-deep" />} />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Primary Logo */}
              <div>
                <p className="text-body-sm text-text-secondary mb-3">Primary Logo (Dark backgrounds)</p>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-sage transition-colors cursor-pointer">
                  <div className="w-32 h-32 bg-sage-tint rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl font-bold text-sage-deep">A</span>
                  </div>
                  <Button variant="secondary" size="sm" icon={Upload}>
                    Upload Logo
                  </Button>
                  <p className="text-body-sm text-text-disabled mt-2">PNG, SVG · Max 2MB</p>
                </div>
              </div>

              {/* Light Logo */}
              <div>
                <p className="text-body-sm text-text-secondary mb-3">Light Logo (Light backgrounds)</p>
                <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-sage transition-colors cursor-pointer bg-sage-deep">
                  <div className="w-32 h-32 bg-white/10 rounded-xl mx-auto mb-4 flex items-center justify-center">
                    <span className="text-3xl font-bold text-white">A</span>
                  </div>
                  <Button variant="secondary" size="sm" icon={Upload}>
                    Upload Logo
                  </Button>
                  <p className="text-body-sm text-white/60 mt-2">PNG, SVG · Max 2MB</p>
                </div>
              </div>
            </div>

            {/* Favicon */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-body-sm text-text-secondary mb-3">Favicon</p>
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-sage-tint rounded-lg flex items-center justify-center">
                  <span className="text-xl font-bold text-sage-deep">A</span>
                </div>
                <div>
                  <Button variant="secondary" size="sm" icon={Upload}>
                    Upload Favicon
                  </Button>
                  <p className="text-body-sm text-text-disabled mt-1">ICO or PNG, 32x32px</p>
                </div>
              </div>
            </div>
          </Card>

          {/* Colors */}
          <Card>
            <CardHeader title="Brand Colors" subtitle="Define your color palette" icon={<Paintbrush className="h-5 w-5 text-sage-deep" />} />
            <div className="mt-6 grid grid-cols-1 md:grid-cols-3 gap-6">
              {/* Primary Color */}
              <div>
                <p className="text-body-sm text-text-secondary mb-2">Primary Color</p>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={primaryColor}
                    onChange={handleColorChange(setPrimaryColor)}
                    className="w-14 h-14 rounded-lg cursor-pointer border-0"
                  />
                  <Input
                    value={primaryColor}
                    onChange={handleColorChange(setPrimaryColor)}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Secondary Color */}
              <div>
                <p className="text-body-sm text-text-secondary mb-2">Secondary Color</p>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={secondaryColor}
                    onChange={handleColorChange(setSecondaryColor)}
                    className="w-14 h-14 rounded-lg cursor-pointer border-0"
                  />
                  <Input
                    value={secondaryColor}
                    onChange={handleColorChange(setSecondaryColor)}
                    className="flex-1"
                  />
                </div>
              </div>

              {/* Accent Color */}
              <div>
                <p className="text-body-sm text-text-secondary mb-2">Accent Color</p>
                <div className="flex items-center gap-3">
                  <input
                    type="color"
                    value={accentColor}
                    onChange={handleColorChange(setAccentColor)}
                    className="w-14 h-14 rounded-lg cursor-pointer border-0"
                  />
                  <Input
                    value={accentColor}
                    onChange={handleColorChange(setAccentColor)}
                    className="flex-1"
                  />
                </div>
              </div>
            </div>

            {/* Color Preview */}
            <div className="mt-6 pt-6 border-t border-border">
              <p className="text-body-sm text-text-secondary mb-3">Preview</p>
              <div className="flex items-center gap-4">
                <button
                  style={{ backgroundColor: primaryColor }}
                  className="px-6 py-2 rounded-lg text-white font-medium"
                >
                  Primary Button
                </button>
                <button
                  style={{ backgroundColor: secondaryColor }}
                  className="px-6 py-2 rounded-lg text-white font-medium"
                >
                  Secondary
                </button>
                <span
                  style={{ color: accentColor }}
                  className="font-medium"
                >
                  Accent Link
                </span>
              </div>
            </div>
          </Card>

          {/* Typography */}
          <Card>
            <CardHeader title="Typography" subtitle="Choose your brand font" icon={<Type className="h-5 w-5 text-sage-deep" />} />
            <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-3">
              {fontOptions.map((font) => (
                <button
                  key={font.id}
                  onClick={() => {
                    setSelectedFont(font.id)
                    setHasChanges(true)
                  }}
                  className={`p-4 rounded-lg border-2 text-left transition-all ${
                    selectedFont === font.id
                      ? 'border-sage bg-sage-tint'
                      : 'border-border hover:border-sage-soft'
                  }`}
                >
                  <p className="text-body font-medium text-text-primary">{font.name}</p>
                  <p className="text-h3 text-text-secondary mt-2" style={{ fontFamily: font.name }}>
                    {font.sample}
                  </p>
                </button>
              ))}
            </div>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Custom Domain */}
          <Card>
            <CardHeader title="Custom Domain" icon={<Globe className="h-5 w-5 text-sage-deep" />} />
            <div className="mt-4">
              <Input
                value={customDomain}
                onChange={(e) => {
                  setCustomDomain(e.target.value)
                  setHasChanges(true)
                }}
                placeholder="studio.yourdomain.com"
              />
              {currentBranding.domainVerified ? (
                <div className="flex items-center gap-2 mt-3 text-status-success">
                  <CheckCircle className="h-4 w-4" />
                  <span className="text-body-sm">Domain verified</span>
                </div>
              ) : (
                <Button variant="secondary" size="sm" className="mt-3">
                  Verify Domain
                </Button>
              )}
              <p className="text-body-sm text-text-disabled mt-3">
                Point your domain's CNAME to: cname.astrayoga.com
              </p>
            </div>
          </Card>

          {/* Current Settings */}
          <Card className="bg-sand border-0">
            <h3 className="text-body font-medium text-text-primary mb-4">Current Settings</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Font</span>
                <span className="text-body-sm text-text-primary">Inter</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Primary</span>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 rounded" style={{ backgroundColor: primaryColor }} />
                  <span className="text-body-sm text-text-primary">{primaryColor}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-body-sm text-text-secondary">Domain</span>
                <span className="text-body-sm text-text-primary">{customDomain}</span>
              </div>
            </div>
          </Card>

          {/* Preview CTA */}
          <Card className="bg-gradient-to-br from-sage-tint to-sand">
            <div className="text-center">
              <Eye className="h-8 w-8 text-sage-deep mx-auto mb-3" />
              <h3 className="text-body font-medium text-text-primary">See it in action</h3>
              <p className="text-body-sm text-text-secondary mt-1 mb-4">
                Preview how clients will see your branded portal
              </p>
              <Link href="/settings/branding/preview">
                <Button variant="primary" className="w-full">
                  Open Preview
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

