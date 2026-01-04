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
import { Card, Avatar, Badge, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { UserCog, Search, Plus } from 'lucide-react-native';
import { useLocationStaff } from '../../hooks/useLocation';

export function LocationStaffScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch location staff
  const { data: staffData, isLoading, refetch } = useLocationStaff();

  const staff = staffData || [];

  const filteredStaff = staff.filter((member) =>
    searchQuery
      ? member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      member.email.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Staff</Text>
          <Text style={styles.headerSubtitle}>
            Manage staff members at this location
          </Text>
        </View>
        <Button
          title="Assign"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={() => {
            // TODO: Navigate to assign staff screen
          }}
        />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search staff..."
            placeholderTextColor={colors.text.disabled}
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
        </View>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {(filteredStaff.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <UserCog size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No staff members assigned</Text>
            <Text style={styles.emptySubtext}>
              Assign staff members to manage this location
            </Text>
          </Card>
        ) : (
          filteredStaff.map((member) => (
            <Card key={member.id} style={styles.staffCard}>
              <View style={styles.staffHeader}>
                <Avatar
                  name={member.name}
                  size="lg"
                  source={undefined}
                />
                <View style={styles.staffInfo}>
                  <Text style={styles.staffName}>{member.name}</Text>
                  <Text style={styles.staffEmail}>{member.email}</Text>
                  <Text style={styles.staffPhone}>{member.phone}</Text>
                </View>
                <Badge
                  variant={member.isActive ? 'success' : 'neutral'}
                  size="sm"
                >
                  {member.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </View>
              <View style={styles.staffDetails}>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Role:</Text>
                  <Text style={styles.detailValue}>{member.role}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Text style={styles.detailLabel}>Assigned:</Text>
                  <Text style={styles.detailValue}>
                    {new Date(member.assignedAt).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                      year: 'numeric',
                    })}
                  </Text>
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
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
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
    marginBottom: spacing.xs,
  },
  emptySubtext: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
  },
  staffCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  staffHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  staffInfo: {
    flex: 1,
  },
  staffName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  staffEmail: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  staffPhone: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  staffDetails: {
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    gap: spacing.sm,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  detailLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  detailValue: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
  },
});

