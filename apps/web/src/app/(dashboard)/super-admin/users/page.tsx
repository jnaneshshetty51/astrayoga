'use client'

import { Users, UserPlus, Search, Filter, MoreVertical, Shield, Mail, Ban } from 'lucide-react'
import { Button, Card, Input, Badge } from '@/components/ui'
import { MOCK_USERS } from '@/lib/mock-data'

export default function UsersPage() {
    const users = MOCK_USERS

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-h2 text-text-primary">User Management</h1>
                    <p className="text-body text-text-secondary mt-1">
                        Manage platform users, roles, and security settings across all studios.
                    </p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" icon={Filter}>Filters</Button>
                    <Button variant="primary" icon={UserPlus}>Add Admin</Button>
                </div>
            </div>

            {/* Stats row */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {[
                    { label: 'Total Users', value: '1,284', change: '+12% this month' },
                    { label: 'Active Owners', value: '412', change: '+5% this month' },
                    { label: 'Total Instructors', value: '872', change: '+15% this month' },
                    { label: 'Security Alerts', value: '2', change: 'Requires review', color: 'error' },
                ].map((stat, i) => (
                    <Card key={i} className="p-4 bg-white/50 backdrop-blur-sm border-white/20">
                        <p className="text-label text-text-secondary">{stat.label}</p>
                        <p className="text-h3 text-text-primary mt-1">{stat.value}</p>
                        <p className={`text-body-xs mt-1 ${stat.color === 'error' ? 'text-status-error' : 'text-status-success'}`}>
                            {stat.change}
                        </p>
                    </Card>
                ))}
            </div>

            {/* Search & Table */}
            <Card className="overflow-hidden border-white/20 shadow-xl">
                <div className="p-4 border-b border-sage/10 bg-sage-tint/30 flex flex-col md:flex-row gap-4">
                    <div className="relative flex-1">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-text-disabled" />
                        <Input className="pl-10" placeholder="Search by name, email, or studio..." />
                    </div>
                    <div className="flex gap-2">
                        <select className="bg-white border border-sage/20 rounded-lg px-4 py-2 text-body-sm text-text-primary focus:outline-none focus:ring-2 focus:ring-sage/20">
                            <option>All Roles</option>
                            <option>Owner</option>
                            <option>Instructor</option>
                            <option>Super Admin</option>
                        </select>
                    </div>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="bg-sage-tint/10">
                                <th className="px-6 py-4 text-label text-text-secondary">User</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Role</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Studio</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Status</th>
                                <th className="px-6 py-4 text-label text-text-secondary">Last Login</th>
                                <th className="px-6 py-4 text-label text-text-secondary text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-sage/5">
                            {users.map((user) => (
                                <tr key={user.id} className="hover:bg-sage-tint/5 transition-colors">
                                    <td className="px-6 py-4">
                                        <div>
                                            <p className="text-body font-medium text-text-primary">{user.name}</p>
                                            <p className="text-body-sm text-text-secondary">{user.email}</p>
                                        </div>
                                    </td>
                                    <td className="px-6 py-4">
                                        <Badge variant="neutral">{user.role}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-primary">{user.studio}</td>
                                    <td className="px-6 py-4">
                                        <Badge variant={user.status === 'Active' ? 'success' : 'warning'}>{user.status}</Badge>
                                    </td>
                                    <td className="px-6 py-4 text-body-sm text-text-secondary">{user.lastLogin}</td>
                                    <td className="px-6 py-4 text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" icon={Shield} title="Permissions" />
                                            <Button variant="ghost" size="sm" icon={Mail} title="Email" />
                                            <Button variant="ghost" size="sm" icon={Ban} className="text-status-error hover:bg-status-error/10" title="Block" />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </Card>
        </div>
    )
}
