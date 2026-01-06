'use client'

import { ReactNode, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { hasPermission, type Permission, type UserRole } from './permissions';
import { Loader2 } from 'lucide-react';

interface ProtectedRouteProps {
  children: ReactNode;
  requiredPermission?: Permission;
  requiredRole?: UserRole;
  allowedRoles?: UserRole[];
  fallback?: ReactNode;
}

/**
 * Route guard component that checks authentication and permissions
 */
export function ProtectedRoute({
  children,
  requiredPermission,
  requiredRole,
  allowedRoles,
  fallback,
}: ProtectedRouteProps) {
  const { isAuthenticated, user, isLoading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      // Save the attempted path to redirect after login
      const returnUrl = pathname !== '/login' ? pathname : undefined;
      if (returnUrl) {
        localStorage.setItem('auth_return_url', returnUrl);
      }
      router.push('/');
      return;
    }

    // Block Free users from restricted pages
    if (!isLoading && isAuthenticated && user?.subscriptionStatus === 'FREE') {
      const lockedPrefixes = ['/revenue', '/store', '/growth', '/clients', '/payments', '/analytics', '/marketing', '/automation', '/insights', '/renewals', '/leads', '/campaigns', '/communications'];
      const isLocked = lockedPrefixes.some(prefix => pathname === prefix || pathname.startsWith(prefix + '/'));

      if (isLocked) {
        console.warn('Access denied: Restricted page for FREE user');
        router.push('/dashboard?status=free');
      }
    }
  }, [isAuthenticated, isLoading, router, pathname, user?.subscriptionStatus]);

  // Show loading state
  if (isLoading) {
    return (
      fallback || (
        <div className="min-h-screen bg-sand flex items-center justify-center">
          <div className="text-center">
            <Loader2 className="h-8 w-8 text-sage animate-spin mx-auto mb-4" />
            <p className="text-body text-text-secondary">Loading...</p>
          </div>
        </div>
      )
    );
  }

  // Not authenticated
  if (!isAuthenticated || !user) {
    return null; // Will redirect in useEffect
  }

  // Check role requirement
  if (requiredRole && user.role !== requiredRole) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h2 className="text-h2 text-text-primary mb-2">Access Denied</h2>
          <p className="text-body text-text-secondary">
            You don't have permission to access this page. Required role: {requiredRole}
          </p>
        </div>
      </div>
    );
  }

  // Check allowed roles
  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h2 className="text-h2 text-text-primary mb-2">Access Denied</h2>
          <p className="text-body text-text-secondary">
            You don't have permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  // Double check locked routes for Free users to prevent flash of content
  if (user.subscriptionStatus === 'FREE') {
    const lockedPrefixes = ['/revenue', '/store', '/growth', '/clients', '/payments', '/analytics', '/marketing', '/automation', '/insights', '/renewals', '/leads', '/campaigns', '/communications'];
    const isLocked = lockedPrefixes.some(prefix => pathname === prefix || pathname.startsWith(prefix + '/'));
    if (isLocked) return null;
  }

  // Check permission requirement
  if (requiredPermission && !hasPermission(user.role as UserRole, requiredPermission)) {
    return (
      <div className="min-h-screen bg-sand flex items-center justify-center p-4">
        <div className="text-center max-w-md">
          <h2 className="text-h2 text-text-primary mb-2">Access Denied</h2>
          <p className="text-body text-text-secondary">
            You don't have the required permission to access this page.
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}

/**
 * Hook to check if user can access a route/feature
 */
export function useCanAccess(permission?: Permission, role?: UserRole, allowedRoles?: UserRole[]): boolean {
  const { isAuthenticated, user } = useAuth();

  if (!isAuthenticated || !user) return false;

  if (role && user.role !== role) return false;

  if (allowedRoles && !allowedRoles.includes(user.role)) return false;

  if (permission && !hasPermission(user.role as UserRole, permission)) return false;

  return true;
}

/**
 * Component that conditionally renders based on permissions
 */
interface PermissionGuardProps {
  children: ReactNode;
  permission?: Permission;
  role?: UserRole;
  allowedRoles?: UserRole[];
  fallback?: ReactNode;
}

export function PermissionGuard({
  children,
  permission,
  role,
  allowedRoles,
  fallback = null,
}: PermissionGuardProps) {
  const canAccess = useCanAccess(permission, role, allowedRoles);
  return canAccess ? <>{children}</> : <>{fallback}</>;
}

