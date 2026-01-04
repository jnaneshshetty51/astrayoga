/**
 * Permission system for role-based access control
 */

export type UserRole = 'org_admin' | 'location_manager' | 'finance' | 'owner' | 'instructor' | 'client' | 'super_admin';

export type Permission =
  // Classes
  | 'classes.view'
  | 'classes.create'
  | 'classes.edit'
  | 'classes.delete'
  | 'classes.book'
  | 'classes.cancel'

  // Clients
  | 'clients.view'
  | 'clients.create'
  | 'clients.edit'
  | 'clients.delete'

  // Instructors
  | 'instructors.view'
  | 'instructors.create'
  | 'instructors.edit'
  | 'instructors.delete'

  // Payments
  | 'payments.view'
  | 'payments.create'
  | 'payments.refund'

  // Payouts
  | 'payouts.view'
  | 'payouts.manage'

  // Attendance
  | 'attendance.view'
  | 'attendance.mark'
  | 'attendance.adjust'

  // Analytics
  | 'analytics.view'
  | 'analytics.advanced'

  // Settings
  | 'settings.view'
  | 'settings.manage'
  | 'settings.billing'

  // Organization
  | 'org.view'
  | 'org.manage'
  | 'org.locations.manage'

  // Leads
  | 'leads.view'
  | 'leads.create'
  | 'leads.edit'
  | 'leads.delete'

  // Communications
  | 'communications.send'
  | 'communications.templates.manage'

  // Reports
  | 'reports.view'
  | 'reports.create'
  | 'reports.export';

/**
 * Permission matrix: Maps roles to their allowed permissions
 */
const PERMISSIONS: Record<UserRole, Permission[]> = {
  super_admin: [
    // Super admin has full access to everything PLUS platform level access
    'classes.view',
    'classes.create',
    'classes.edit',
    'classes.delete',
    'clients.view',
    'clients.create',
    'clients.edit',
    'clients.delete',
    'instructors.view',
    'instructors.create',
    'instructors.edit',
    'instructors.delete',
    'payments.view',
    'payments.create',
    'payments.refund',
    'payouts.view',
    'payouts.manage',
    'attendance.view',
    'attendance.mark',
    'attendance.adjust',
    'analytics.view',
    'analytics.advanced',
    'settings.view',
    'settings.manage',
    'settings.billing',
    'org.view',
    'org.manage',
    'org.locations.manage',
    'leads.view',
    'leads.create',
    'leads.edit',
    'leads.delete',
    'communications.send',
    'communications.templates.manage',
    'reports.view',
    'reports.create',
    'reports.export',
  ],
  org_admin: [
    // Full access to everything
    'classes.view',
    'classes.create',
    'classes.edit',
    'classes.delete',
    'clients.view',
    'clients.create',
    'clients.edit',
    'clients.delete',
    'instructors.view',
    'instructors.create',
    'instructors.edit',
    'instructors.delete',
    'payments.view',
    'payments.create',
    'payments.refund',
    'payouts.view',
    'payouts.manage',
    'attendance.view',
    'attendance.mark',
    'attendance.adjust',
    'analytics.view',
    'analytics.advanced',
    'settings.view',
    'settings.manage',
    'settings.billing',
    'org.view',
    'org.manage',
    'org.locations.manage',
    'leads.view',
    'leads.create',
    'leads.edit',
    'leads.delete',
    'communications.send',
    'communications.templates.manage',
    'reports.view',
    'reports.create',
    'reports.export',
  ],

  location_manager: [
    // Can manage their location
    'classes.view',
    'classes.create',
    'classes.edit',
    'classes.delete',
    'clients.view',
    'clients.create',
    'clients.edit',
    'instructors.view',
    'instructors.create',
    'instructors.edit',
    'payments.view',
    'payments.create',
    'attendance.view',
    'attendance.mark',
    'attendance.adjust',
    'analytics.view',
    'settings.view',
    'leads.view',
    'leads.create',
    'leads.edit',
    'communications.send',
    'reports.view',
    'reports.export',
  ],

  finance: [
    // Financial operations only
    'clients.view',
    'payments.view',
    'payments.create',
    'payments.refund',
    'payouts.view',
    'payouts.manage',
    'analytics.view',
    'reports.view',
    'reports.create',
    'reports.export',
    'settings.billing',
  ],

  owner: [
    // Legacy owner role - same as org_admin for now
    'classes.view',
    'classes.create',
    'classes.edit',
    'classes.delete',
    'clients.view',
    'clients.create',
    'clients.edit',
    'clients.delete',
    'instructors.view',
    'instructors.create',
    'instructors.edit',
    'instructors.delete',
    'payments.view',
    'payments.create',
    'payments.refund',
    'payouts.view',
    'payouts.manage',
    'attendance.view',
    'attendance.mark',
    'attendance.adjust',
    'analytics.view',
    'analytics.advanced',
    'settings.view',
    'settings.manage',
    'settings.billing',
    'org.view',
    'org.manage',
    'org.locations.manage',
    'leads.view',
    'leads.create',
    'leads.edit',
    'leads.delete',
    'communications.send',
    'communications.templates.manage',
    'reports.view',
    'reports.create',
    'reports.export',
  ],

  instructor: [
    // Can view and manage classes, attendance
    'classes.view',
    'classes.edit',
    'attendance.view',
    'attendance.mark',
    'clients.view',
    'analytics.view',
  ],

  client: [
    // Self-service only
    'classes.view',
    'classes.book',
    'classes.cancel',
    'attendance.view',
  ],
};

/**
 * Check if a user role has a specific permission
 */
export function hasPermission(role: UserRole | undefined, permission: Permission): boolean {
  if (!role) return false;
  return PERMISSIONS[role]?.includes(permission) ?? false;
}

/**
 * Check if user has any of the given permissions
 */
export function hasAnyPermission(role: UserRole | undefined, permissions: Permission[]): boolean {
  return permissions.some(permission => hasPermission(role, permission));
}

/**
 * Check if user has all of the given permissions
 */
export function hasAllPermissions(role: UserRole | undefined, permissions: Permission[]): boolean {
  return permissions.every(permission => hasPermission(role, permission));
}

/**
 * Get all permissions for a role
 */
export function getPermissions(role: UserRole | undefined): Permission[] {
  if (!role) return [];
  return PERMISSIONS[role] ?? [];
}

