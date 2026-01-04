import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useAuth } from './AuthContext';
import { useOrganizationStats, useLocations } from '../hooks';
import type { OrganizationStats, Location } from '../api/services/organization';

interface OrganizationContextType {
  // Organization data
  currentOrganization: {
    id: string;
    name: string;
    email?: string;
  } | null;

  // Stats
  stats: OrganizationStats | null;
  isLoadingStats: boolean;
  refreshStats: () => Promise<void>;

  // Locations
  locations: Location[];
  isLoadingLocations: boolean;
  refreshLocations: () => Promise<void>;
  selectedLocationId: string | null;
  setSelectedLocationId: (id: string | null) => void;
  selectedLocation: Location | null;

  // Organization settings
  isMaintenanceMode: boolean;
  isSignupEnabled: boolean;

  // Actions
  clearOrganization: () => void;
}

const OrganizationContext = createContext<OrganizationContextType | undefined>(undefined);

interface OrganizationProviderProps {
  children: ReactNode;
}

export function OrganizationProvider({ children }: OrganizationProviderProps) {
  const { user } = useAuth();
  const [selectedLocationId, setSelectedLocationId] = useState<string | null>(null);

  // Determine if user is an org admin
  const isOrgAdmin = user?.role === 'ORG_ADMIN' || user?.role === 'FINANCE' || user?.role === 'SUPER_ADMIN';
  const organizationId = user?.organizationId || null;

  // Fetch organization stats
  const {
    data: statsData,
    isLoading: isLoadingStats,
    refetch: refetchStats,
  } = useOrganizationStats();

  // Fetch locations
  const {
    data: locationsData,
    isLoading: isLoadingLocations,
    refetch: refetchLocations,
  } = useLocations();

  const locations = locationsData || [];
  const stats = statsData || null;

  // Get selected location
  const selectedLocation = locations.find(loc => loc.id === selectedLocationId) || null;

  // Set default location if user has one
  useEffect(() => {
    if (user?.locationId && !selectedLocationId && locations.length > 0) {
      setSelectedLocationId(user.locationId);
    }
  }, [user?.locationId, selectedLocationId, locations]);

  // Set first location as default if none selected
  useEffect(() => {
    if (!selectedLocationId && locations.length > 0) {
      setSelectedLocationId(locations[0].id);
    }
  }, [locations, selectedLocationId]);

  const refreshStats = async () => {
    await refetchStats();
  };

  const refreshLocations = async () => {
    await refetchLocations();
  };

  const clearOrganization = () => {
    setSelectedLocationId(null);
  };

  // Build current organization info
  const currentOrganization = organizationId && user?.organizationId ? {
    id: organizationId,
    name: user.organizationId, // TODO: Fetch actual org name from API
  } : null;

  const value: OrganizationContextType = {
    currentOrganization,
    stats,
    isLoadingStats,
    refreshStats,
    locations,
    isLoadingLocations,
    refreshLocations,
    selectedLocationId,
    setSelectedLocationId,
    selectedLocation,
    isMaintenanceMode: false, // TODO: Fetch from API
    isSignupEnabled: true, // TODO: Fetch from API
    clearOrganization,
  };

  return (
    <OrganizationContext.Provider value={value}>
      {children}
    </OrganizationContext.Provider>
  );
}

export function useOrganization() {
  const context = useContext(OrganizationContext);
  if (context === undefined) {
    throw new Error('useOrganization must be used within an OrganizationProvider');
  }
  return context;
}

