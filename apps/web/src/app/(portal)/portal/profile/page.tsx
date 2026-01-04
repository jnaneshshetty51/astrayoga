'use client'

import React, { useState, useRef, useEffect } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  User,
  Mail,
  Phone,
  Camera,
  Save,
  AlertTriangle,
  Trash2,
} from 'lucide-react'
import { Card, CardHeader, Button, Input, Avatar, Badge } from '@/components/ui'
import { useUserProfile, useUpdateProfile, useUploadProfileImage, useDeleteAccount } from '@/hooks/useUser'
import { useAuth } from '@/contexts/AuthContext'
import { SkeletonCard, SkeletonAvatar } from '@/components/ui'
import { Loader2 } from 'lucide-react'

export default function ProfilePage() {
  const { user: authUser } = useAuth()
  const { data: user, isLoading } = useUserProfile()
  const updateMutation = useUpdateProfile()
  const uploadMutation = useUploadProfileImage()
  const deleteMutation = useDeleteAccount()
  
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    healthInfo: '',
  })

  // Update form data when user data loads
  React.useEffect(() => {
    if (user) {
      setFormData({
        name: user.name || '',
        email: user.email || '',
        phone: user.phone || '',
        emergencyContactName: '',
        emergencyContactPhone: '',
        healthInfo: '',
      })
    }
  }, [user])

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    // Validate file type
    if (!file.type.startsWith('image/')) {
      alert('Please select an image file')
      return
    }

    // Validate file size (max 5MB)
    if (file.size > 5 * 1024 * 1024) {
      alert('Image size should be less than 5MB')
      return
    }

    try {
      await uploadMutation.mutateAsync(file)
    } catch (error) {
      // Error toast is handled in the hook
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      await updateMutation.mutateAsync(formData)
    } catch (error) {
      // Error toast is handled in the hook
    }
  }

  const handleDeleteAccount = async () => {
    try {
      await deleteMutation.mutateAsync()
      // Redirect will be handled by auth context
    } catch (error) {
      // Error toast is handled in the hook
    }
  }

  const displayUser = user || authUser

  if (isLoading) {
    return (
      <div className="space-y-6">
        <SkeletonCard />
        <SkeletonCard />
      </div>
    )
  }

  if (!displayUser) {
    return (
      <Card className="text-center py-12">
        <AlertTriangle className="h-12 w-12 text-status-warning mx-auto mb-4" />
        <h2 className="text-h2 text-text-primary mb-2">User Not Found</h2>
        <p className="text-body text-text-secondary">Unable to load user profile</p>
      </Card>
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/portal" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div>
          <h1 className="text-h1 text-text-primary">Edit Profile</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage your personal information
          </p>
        </div>
      </div>

      {/* Profile Picture */}
      <Card>
        <CardHeader title="Profile Picture" />
        <div className="mt-4 flex items-center gap-6">
          <div className="relative">
            <Avatar
              src={displayUser.profileImage}
              name={displayUser.name}
              size="lg"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              className="absolute bottom-0 right-0 p-2 bg-sage rounded-full text-white hover:bg-sage-deep transition-colors shadow-lg"
            >
              <Camera className="h-4 w-4" />
            </button>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleImageUpload}
              className="hidden"
            />
          </div>
          <div>
            <p className="text-body font-medium text-text-primary">{displayUser.name}</p>
            <p className="text-body-sm text-text-secondary mt-1">
              Click the camera icon to change your profile picture
            </p>
            {uploadMutation.isPending && (
              <p className="text-body-sm text-text-secondary mt-2 flex items-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" />
                Uploading...
              </p>
            )}
          </div>
        </div>
      </Card>

      {/* Personal Information */}
      <Card>
        <CardHeader title="Personal Information" />
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <Input
            label="Full Name"
            value={formData.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            required
          />

          <Input
            label="Email"
            type="email"
            value={formData.email}
            onChange={(e) => handleInputChange('email', e.target.value)}
            required
          />

          <Input
            label="Phone Number"
            type="tel"
            value={formData.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            required
          />

          <div className="pt-4 border-t border-border">
            <Button
              type="submit"
              variant="primary"
              disabled={updateMutation.isPending}
              icon={Save}
            >
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Emergency Contact */}
      <Card>
        <CardHeader title="Emergency Contact" />
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <Input
            label="Contact Name"
            value={formData.emergencyContactName}
            onChange={(e) => handleInputChange('emergencyContactName', e.target.value)}
            placeholder="Name of emergency contact"
          />

          <Input
            label="Contact Phone"
            type="tel"
            value={formData.emergencyContactPhone}
            onChange={(e) => handleInputChange('emergencyContactPhone', e.target.value)}
            placeholder="Phone number"
          />

          <div className="pt-4 border-t border-border">
            <Button
              type="submit"
              variant="primary"
              disabled={updateMutation.isPending}
              icon={Save}
            >
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Health Information */}
      <Card>
        <CardHeader title="Health Information" />
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          <div>
            <label className="block text-body-sm font-medium text-text-primary mb-1.5">
              Health Notes
            </label>
            <textarea
              value={formData.healthInfo}
              onChange={(e) => handleInputChange('healthInfo', e.target.value)}
              placeholder="Any health conditions, injuries, or notes for instructors..."
              rows={4}
              className="w-full px-4 py-3 bg-white border border-border rounded-input text-body text-text-primary placeholder:text-text-disabled focus:outline-none focus:ring-2 focus:ring-sage focus:border-sage resize-none"
            />
          </div>

          <div className="pt-4 border-t border-border">
            <Button
              type="submit"
              variant="primary"
              disabled={updateMutation.isPending}
              icon={Save}
            >
              {updateMutation.isPending ? 'Saving...' : 'Save Changes'}
            </Button>
          </div>
        </form>
      </Card>

      {/* Danger Zone */}
      <Card className="border-2 border-status-error/20">
        <CardHeader 
          title="Danger Zone" 
          subtitle="Irreversible actions"
        />
        <div className="mt-4 p-4 bg-status-error/5 rounded-lg">
          <div className="flex items-start justify-between">
            <div>
              <h3 className="text-body font-medium text-text-primary">Delete Account</h3>
              <p className="text-body-sm text-text-secondary mt-1">
                Permanently delete your account and all associated data. This action cannot be undone.
              </p>
            </div>
            <Button
              variant="ghost"
              onClick={() => setShowDeleteConfirm(true)}
              className="text-status-error hover:bg-status-error/10"
              icon={Trash2}
            >
              Delete Account
            </Button>
          </div>
        </div>
      </Card>

      {/* Delete Confirmation Modal */}
      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md">
            <div className="text-center">
              <div className="w-16 h-16 bg-status-error/10 rounded-full flex items-center justify-center mx-auto mb-4">
                <AlertTriangle className="h-8 w-8 text-status-error" />
              </div>
              <h2 className="text-h2 text-text-primary">Delete Account?</h2>
              <p className="text-body text-text-secondary mt-2">
                Are you sure you want to delete your account? This action cannot be undone and all your data will be permanently deleted.
              </p>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                variant="secondary"
                className="flex-1"
                onClick={() => setShowDeleteConfirm(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                className="flex-1 bg-status-error hover:bg-status-error/90"
                onClick={handleDeleteAccount}
                disabled={deleteMutation.isPending}
              >
                {deleteMutation.isPending ? 'Deleting...' : 'Delete Account'}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  )
}

