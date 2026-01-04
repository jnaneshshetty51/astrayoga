'use client'

import { useState } from 'react'
import Link from 'next/link'
import {
  ArrowLeft,
  Shield,
  Plus,
  Edit2,
  Trash2,
  Users,
  Check,
  X,
  ChevronRight,
  Building2,
  IndianRupee,
  Calendar,
  Settings,
  BarChart3,
  MessageSquare,
} from 'lucide-react'
import { Card, CardHeader, Badge, Button, Avatar } from '@/components/ui'

// Role definitions
const roles = [
  {
    id: 1,
    name: 'Organization Admin',
    description: 'Full access to all features across all locations',
    userCount: 1,
    type: 'system',
    color: 'bg-terracotta',
    permissions: {
      locations: ['view', 'create', 'edit', 'delete'],
      clients: ['view', 'create', 'edit', 'delete'],
      finances: ['view', 'create', 'edit', 'delete', 'approve'],
      staff: ['view', 'create', 'edit', 'delete'],
      settings: ['view', 'edit'],
      reports: ['view', 'export'],
      automation: ['view', 'create', 'edit', 'delete'],
    },
  },
  {
    id: 2,
    name: 'Location Manager',
    description: 'Full access to assigned location only',
    userCount: 3,
    type: 'system',
    color: 'bg-sage',
    permissions: {
      locations: ['view'],
      clients: ['view', 'create', 'edit'],
      finances: ['view'],
      staff: ['view', 'edit'],
      settings: ['view'],
      reports: ['view', 'export'],
      automation: ['view'],
    },
  },
  {
    id: 3,
    name: 'Finance Manager',
    description: 'Access to financial data and reports',
    userCount: 1,
    type: 'system',
    color: 'bg-status-info',
    permissions: {
      locations: ['view'],
      clients: ['view'],
      finances: ['view', 'create', 'edit', 'approve'],
      staff: ['view'],
      settings: [],
      reports: ['view', 'export'],
      automation: [],
    },
  },
  {
    id: 4,
    name: 'Instructor',
    description: 'Limited access to own classes and attendance',
    userCount: 12,
    type: 'system',
    color: 'bg-status-warning',
    permissions: {
      locations: [],
      clients: ['view'],
      finances: ['view'],
      staff: [],
      settings: [],
      reports: [],
      automation: [],
    },
  },
]

// Users with roles
const usersWithRoles = [
  { id: 1, name: 'Priya Sharma', email: 'priya@astrayoga.com', role: 'Organization Admin', location: 'All' },
  { id: 2, name: 'Arjun Reddy', email: 'arjun@astrayoga.com', role: 'Location Manager', location: 'Indiranagar' },
  { id: 3, name: 'Meera Singh', email: 'meera@astrayoga.com', role: 'Location Manager', location: 'HSR Layout' },
  { id: 4, name: 'Rahul Gupta', email: 'rahul@astrayoga.com', role: 'Finance Manager', location: 'All' },
]

// Permission categories
const permissionCategories = [
  { id: 'locations', name: 'Locations', icon: Building2 },
  { id: 'clients', name: 'Clients', icon: Users },
  { id: 'finances', name: 'Finances', icon: IndianRupee },
  { id: 'staff', name: 'Staff', icon: Users },
  { id: 'settings', name: 'Settings', icon: Settings },
  { id: 'reports', name: 'Reports', icon: BarChart3 },
  { id: 'automation', name: 'Automation', icon: MessageSquare },
]

export default function RolesPermissionsPage() {
  const [selectedRole, setSelectedRole] = useState(roles[0])
  const [showUserList, setShowUserList] = useState(false)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Link href="/settings" className="p-2 hover:bg-sage-tint rounded-lg transition-colors">
          <ArrowLeft className="h-5 w-5 text-text-secondary" />
        </Link>
        <div className="flex-1">
          <h1 className="text-h1 text-text-primary">Roles & Permissions</h1>
          <p className="text-body text-text-secondary mt-1">
            Manage access control for your organization
          </p>
        </div>
        <Button variant="primary" icon={Plus}>
          Create Custom Role
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Roles List */}
        <div className="space-y-4">
          <h2 className="text-h3 text-text-primary">Roles</h2>
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selectedRole.id === role.id
                  ? 'border-sage bg-sage-tint'
                  : 'border-border bg-white hover:border-sage-soft'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg ${role.color} flex items-center justify-center`}>
                  <Shield className="h-5 w-5 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="text-body font-medium text-text-primary">{role.name}</h3>
                    {role.type === 'system' && (
                      <Badge variant="neutral" size="sm">System</Badge>
                    )}
                  </div>
                  <p className="text-body-sm text-text-secondary">{role.userCount} users</p>
                </div>
                <ChevronRight className={`h-5 w-5 ${
                  selectedRole.id === role.id ? 'text-sage-deep' : 'text-text-disabled'
                }`} />
              </div>
            </button>
          ))}
        </div>

        {/* Role Details */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <div className="flex items-start justify-between mb-6">
              <div className="flex items-center gap-4">
                <div className={`w-14 h-14 rounded-xl ${selectedRole.color} flex items-center justify-center`}>
                  <Shield className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h2 className="text-h2 text-text-primary">{selectedRole.name}</h2>
                  <p className="text-body text-text-secondary">{selectedRole.description}</p>
                </div>
              </div>
              {selectedRole.type !== 'system' && (
                <div className="flex items-center gap-2">
                  <Button variant="secondary" size="sm" icon={Edit2}>
                    Edit
                  </Button>
                  <Button variant="ghost" size="sm" icon={Trash2} className="text-status-error">
                    Delete
                  </Button>
                </div>
              )}
            </div>

            {/* Permissions Matrix */}
            <div className="space-y-4">
              <h3 className="text-body font-medium text-text-primary">Permissions</h3>
              <div className="border border-border rounded-lg overflow-hidden">
                <table className="w-full">
                  <thead className="bg-sand">
                    <tr>
                      <th className="px-4 py-3 text-left text-body-sm font-medium text-text-secondary">Module</th>
                      <th className="px-4 py-3 text-center text-body-sm font-medium text-text-secondary">View</th>
                      <th className="px-4 py-3 text-center text-body-sm font-medium text-text-secondary">Create</th>
                      <th className="px-4 py-3 text-center text-body-sm font-medium text-text-secondary">Edit</th>
                      <th className="px-4 py-3 text-center text-body-sm font-medium text-text-secondary">Delete</th>
                      <th className="px-4 py-3 text-center text-body-sm font-medium text-text-secondary">Approve</th>
                    </tr>
                  </thead>
                  <tbody>
                    {permissionCategories.map((category) => {
                      const perms = selectedRole.permissions[category.id as keyof typeof selectedRole.permissions] || []
                      const Icon = category.icon
                      return (
                        <tr key={category.id} className="border-t border-border">
                          <td className="px-4 py-3">
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-text-secondary" />
                              <span className="text-body text-text-primary">{category.name}</span>
                            </div>
                          </td>
                          {['view', 'create', 'edit', 'delete', 'approve'].map((action) => (
                            <td key={action} className="px-4 py-3 text-center">
                              {perms.includes(action) ? (
                                <Check className="h-5 w-5 text-status-success mx-auto" />
                              ) : (
                                <X className="h-5 w-5 text-text-disabled mx-auto" />
                              )}
                            </td>
                          ))}
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </Card>

          {/* Users with this role */}
          <Card>
            <CardHeader
              title={`Users with ${selectedRole.name} role`}
              subtitle={`${selectedRole.userCount} users`}
              action={
                <Button variant="secondary" size="sm" icon={Plus}>
                  Assign User
                </Button>
              }
            />
            <div className="mt-4 space-y-3">
              {usersWithRoles
                .filter((u) => u.role === selectedRole.name)
                .slice(0, 4)
                .map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-3 bg-sand rounded-lg">
                    <div className="flex items-center gap-3">
                      <Avatar name={user.name} size="sm" />
                      <div>
                        <p className="text-body font-medium text-text-primary">{user.name}</p>
                        <p className="text-body-sm text-text-secondary">{user.email}</p>
                      </div>
                    </div>
                    <Badge variant="neutral" size="sm">{user.location}</Badge>
                  </div>
                ))}
              {selectedRole.userCount > 4 && (
                <button className="w-full py-2 text-body-sm text-sage-deep hover:underline">
                  View all {selectedRole.userCount} users
                </button>
              )}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

