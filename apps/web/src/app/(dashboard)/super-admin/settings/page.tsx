'use client'

import { useState, useEffect } from 'react'
import {
    Save,
    Shield,
    CreditCard,
    Mail,
    Bell,
    Globe,
    Lock,
    MessageSquare,
    Loader2,
    AlertTriangle,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button } from '@/components/ui'
import { usePlatformSettings, useUpdatePlatformSettings } from '@/hooks/useSuperAdmin'

export default function SuperAdminSettings() {
    const { data: settings, isLoading: settingsLoading, error: settingsError } = usePlatformSettings()
    const updateSettingsMutation = useUpdatePlatformSettings()

    const [formData, setFormData] = useState({
        maintenanceMode: false,
        signupEnabled: true,
        baseCommission: 0,
        supportEmail: '',
    })

    // Update form data when settings load
    useEffect(() => {
        const displaySettings = settings || {
            maintenanceMode: false,
            signupEnabled: true,
            baseCommission: 5,
            supportEmail: 'support@astrayoga.com',
        }
        setFormData({
            maintenanceMode: displaySettings.maintenanceMode,
            signupEnabled: displaySettings.signupEnabled,
            baseCommission: Number(displaySettings.baseCommission),
            supportEmail: displaySettings.supportEmail || '',
        })
    }, [settings])

    const handleSave = async () => {
        try {
            await updateSettingsMutation.mutateAsync(formData)
        } catch (error) {
            // Error is handled by the mutation hook
        }
    }

    const handleToggleMaintenance = async () => {
        const newValue = !formData.maintenanceMode
        setFormData({ ...formData, maintenanceMode: newValue })
        try {
            await updateSettingsMutation.mutateAsync({ maintenanceMode: newValue })
        } catch (error) {
            // Revert on error
            setFormData({ ...formData, maintenanceMode: !newValue })
        }
    }

    return (
        <div className="space-y-6">
            <div className="flex items-start justify-between">
                <div>
                    <h1 className="text-h1 text-text-primary">Platform Settings</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Global configuration and platform-wide controls
                    </p>
                </div>
                <Button
                    variant="primary"
                    icon={Save}
                    loading={updateSettingsMutation.isPending}
                    onClick={handleSave}
                >
                    Save All Changes
                </Button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Navigation Sidebar for Settings */}
                <div className="space-y-2">
                    {[
                        { name: 'General', icon: Globe, active: true },
                        { name: 'Billing & Commission', icon: CreditCard },
                        { name: 'Support & Help', icon: Mail },
                        { name: 'Communications', icon: MessageSquare },
                        { name: 'Security & Access', icon: Shield },
                        { name: 'Maintenance', icon: Lock },
                    ].map((item) => (
                        <button
                            key={item.name}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-body font-medium transition-all ${item.active
                                ? 'bg-sage text-white shadow-md'
                                : 'bg-white text-text-secondary hover:bg-sage-tint hover:text-text-primary'
                                }`}
                        >
                            <item.icon className="h-5 w-5" />
                            {item.name}
                        </button>
                    ))}
                </div>

                {/* Settings Content */}
                <div className="lg:col-span-2 space-y-6">
                    {/* Error State */}
                    {settingsError && (
                        <Card className="border-status-error/20 bg-status-error/5">
                            <div className="flex items-center gap-3 p-4">
                                <AlertTriangle className="h-5 w-5 text-status-error" />
                                <div>
                                    <p className="text-body font-medium text-status-error">Failed to load platform settings</p>
                                    <p className="text-body-sm text-text-secondary">
                                        {settingsError instanceof Error ? settingsError.message : 'Please try again later'}
                                    </p>
                                </div>
                            </div>
                        </Card>
                    )}

                    {settingsLoading ? (
                        <div className="space-y-6">
                            {[1, 2, 3].map((i) => (
                                <Card key={i}>
                                    <div className="animate-pulse space-y-4 p-6">
                                        <div className="h-6 bg-sand rounded w-1/3" />
                                        <div className="h-10 bg-sand rounded w-full" />
                                        <div className="h-10 bg-sand rounded w-full" />
                                    </div>
                                </Card>
                            ))}
                        </div>
                    ) : (
                        <>
                            <Card>
                                <CardHeader title="General Configuration" />
                                <div className="space-y-4">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-1.5">
                                            <label className="text-body-sm font-medium text-text-primary">Platform Name</label>
                                            <input
                                                type="text"
                                                className="w-full px-4 py-2 bg-sand rounded-lg border-none focus:ring-2 focus:ring-sage"
                                                defaultValue="AstraYoga"
                                                disabled
                                            />
                                        </div>
                                        <div className="space-y-1.5">
                                            <label className="text-body-sm font-medium text-text-primary">Support Email</label>
                                            <input
                                                type="email"
                                                className="w-full px-4 py-2 bg-sand rounded-lg border-none focus:ring-2 focus:ring-sage"
                                                value={formData.supportEmail}
                                                onChange={(e) => setFormData({ ...formData, supportEmail: e.target.value })}
                                            />
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between py-2">
                                        <div>
                                            <p className="text-body font-medium text-text-primary">Enable Public Signups</p>
                                            <p className="text-body-sm text-text-secondary">Allow new yoga studios to register on their own</p>
                                        </div>
                                        <button
                                            onClick={() => setFormData({ ...formData, signupEnabled: !formData.signupEnabled })}
                                            className={`w-12 h-6 rounded-full relative cursor-pointer transition-colors ${formData.signupEnabled ? 'bg-sage' : 'bg-sand'
                                                }`}
                                        >
                                            <div className={`absolute top-1 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${formData.signupEnabled ? 'right-1' : 'left-1'
                                                }`} />
                                        </button>
                                    </div>
                                </div>
                            </Card>

                            <Card>
                                <CardHeader title="Platform Economics" />
                                <div className="space-y-4">
                                    <div className="space-y-1.5">
                                        <label className="text-body-sm font-medium text-text-primary">Global Commission (%)</label>
                                        <div className="relative">
                                            <input
                                                type="number"
                                                className="w-full px-4 py-2 bg-sand rounded-lg border-none focus:ring-2 focus:ring-sage"
                                                value={formData.baseCommission}
                                                onChange={(e) => setFormData({ ...formData, baseCommission: parseFloat(e.target.value) || 0 })}
                                            />
                                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-text-disabled">%</span>
                                        </div>
                                        <p className="text-xs text-text-secondary mt-1">Base fee charged to organizations on every transaction</p>
                                    </div>
                                </div>
                            </Card>

                            <Card className={`${formData.maintenanceMode ? 'border-status-error/20 bg-status-error/5' : 'border-border'}`}>
                                <CardHeader title="Maintenance Mode" />
                                <div className="flex items-center justify-between">
                                    <div className="pr-8">
                                        <p className={`text-body font-medium ${formData.maintenanceMode ? 'text-status-error' : 'text-text-primary'}`}>
                                            Platform maintenance
                                        </p>
                                        <p className="text-body-sm text-text-secondary">
                                            Put the entire platform in read-only mode for all users. Only Super Admins will be able to log in.
                                        </p>
                                    </div>
                                    <Button
                                        variant="secondary"
                                        className={`${formData.maintenanceMode
                                            ? 'bg-white border-status-error text-status-error hover:bg-status-error/10'
                                            : 'bg-white border-border hover:bg-sage-tint'
                                            }`}
                                        onClick={handleToggleMaintenance}
                                        loading={updateSettingsMutation.isPending}
                                    >
                                        {formData.maintenanceMode ? 'Deactivate' : 'Activate'}
                                    </Button>
                                </div>
                            </Card>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
