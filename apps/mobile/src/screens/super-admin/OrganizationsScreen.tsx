import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TextInput,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Badge } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { Building2, Search } from 'lucide-react-native';
import { useSuperAdminOrganizations } from '../../hooks/useSuperAdmin';

export function SuperAdminOrganizationsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'active' | 'inactive'>('all');

  // Fetch organizations
  const { data: organizationsData, isLoading, refetch } = useSuperAdminOrganizations({
    search: searchQuery || undefined,
    status: selectedFilter === 'all' ? undefined : selectedFilter,
  });

  const organizations = organizationsData || [];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'active', label: 'Active' },
    { key: 'inactive', label: 'Inactive' },
  ] as const;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Organizations</Text>
          <Text style={styles.headerSubtitle}>
            {organizations.length} total organizations
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search organizations..."
            placeholderTextColor={colors.text.disabled}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      {/* Filters */}
      <View style={styles.filters}>
        {filters.map((filter) => (
          <TouchableOpacity
            key={filter.key}
            style={[
              styles.filterButton,
              selectedFilter === filter.key && styles.filterButtonActive,
            ]}
            onPress={() => setSelectedFilter(filter.key)}
          >
            <Text
              style={[
                styles.filterText,
                selectedFilter === filter.key && styles.filterTextActive,
              ]}
            >
              {filter.label}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {(organizations.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <Building2 size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No organizations found</Text>
          </Card>
        ) : (
          organizations.map((org) => (
            <Card key={org.id} style={styles.orgCard}>
              <View style={styles.orgHeader}>
                <View style={styles.orgIcon}>
                  <Building2 size={24} color={colors.sage[600]} />
                </View>
                <View style={styles.orgInfo}>
                  <Text style={styles.orgName}>{org.name}</Text>
                  <Text style={styles.orgEmail}>{org.email}</Text>
                  <Text style={styles.orgDate}>
                    Joined: {new Date(org.createdAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </Text>
                </View>
                <Badge
                  variant={org.isActive ? 'success' : 'neutral'}
                  size="sm"
                >
                  {org.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </View>
              <View style={styles.orgStats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{org.totalUsers}</Text>
                  <Text style={styles.statLabel}>Users</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{org.totalLocations}</Text>
                  <Text style={styles.statLabel}>Locations</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{org.totalClasses}</Text>
                  <Text style={styles.statLabel}>Classes</Text>
                </View>
              </View>
            </Card>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    padding: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerTitle: {
    ...typography.h1,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  headerSubtitle: {
    ...typography.body,
    color: colors.text.secondary,
  },
  searchContainer: {
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
  },
  searchInputContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    gap: spacing.sm,
  },
  searchInput: {
    flex: 1,
    ...typography.body,
    color: colors.text.primary,
  },
  filters: {
    flexDirection: 'row',
    paddingHorizontal: spacing.md,
    paddingBottom: spacing.sm,
    gap: spacing.sm,
  },
  filterButton: {
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
  },
  filterButtonActive: {
    backgroundColor: colors.sage[500],
  },
  filterText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  filterTextActive: {
    color: colors.text.inverse,
    fontWeight: '600',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
    paddingTop: spacing.sm,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: 200,
  },
  emptyText: {
    ...typography.h3,
    color: colors.text.primary,
    marginTop: spacing.md,
  },
  orgCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  orgHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  orgIcon: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  orgInfo: {
    flex: 1,
  },
  orgName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  orgEmail: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  orgDate: {
    ...typography.caption,
    color: colors.text.disabled,
  },
  orgStats: {
    flexDirection: 'row',
    gap: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  stat: {
    alignItems: 'flex-start',
  },
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.secondary,
  },
});

