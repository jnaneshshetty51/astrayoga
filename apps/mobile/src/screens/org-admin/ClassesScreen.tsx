import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Button, Badge } from '../../components/ui';
import { FeatureGate } from '../../components';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Calendar, Plus, Clock, Users, Check, Trash2, X, Play } from 'lucide-react-native';
import { useOrgClasses } from '../../hooks/useOrganization';
import { useBulkActions } from '../../hooks/useAdmin';
import * as Haptics from 'expo-haptics';
import { Alert } from 'react-native';

export function OrgAdminClassesScreen() {
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'upcoming' | 'past'>('all');
  const [isSelectionMode, setIsSelectionMode] = useState(false);
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const { bulkDelete, bulkUpdateStatus } = useBulkActions();

  // Fetch classes
  const { data: classesData, isLoading, refetch } = useOrgClasses({ filter: selectedFilter });

  // Use real data or fallback to empty array
  const classes = classesData || [];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'past', label: 'Past' },
  ] as const;

  const toggleSelectionMode = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    setIsSelectionMode(!isSelectionMode);
    setSelectedClasses([]);
  };

  const toggleClassSelection = (classId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedClasses((prev) =>
      prev.includes(classId)
        ? prev.filter((id) => id !== classId)
        : [...prev, classId]
    );
  };

  const handleBulkDelete = () => {
    Alert.alert(
      'Delete Classes',
      `Are you sure you want to delete ${selectedClasses.length} selected classes?`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: async () => {
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
            try {
              await bulkDelete.mutateAsync({ type: 'classes', ids: selectedClasses });
              setSelectedClasses([]);
              setIsSelectionMode(false);
              Alert.alert('Success', 'Selected classes have been deleted.');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to delete classes.');
            }
          },
        },
      ]
    );
  };

  const handleBulkCancel = () => {
    Alert.alert(
      'Cancel Classes',
      `Are you sure you want to cancel ${selectedClasses.length} selected classes? Clients will be notified.`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: async () => {
            Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
            try {
              await bulkUpdateStatus.mutateAsync({
                type: 'classes',
                ids: selectedClasses,
                status: 'cancelled'
              });
              setSelectedClasses([]);
              setIsSelectionMode(false);
              Alert.alert('Success', 'Selected classes have been cancelled.');
            } catch (error: any) {
              Alert.alert('Error', error.message || 'Failed to cancel classes.');
            }
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Classes</Text>
          <Text style={styles.headerSubtitle}>
            Manage all classes across locations
          </Text>
        </View>
        <View style={styles.headerActions}>
          <TouchableOpacity
            style={styles.selectButton}
            onPress={toggleSelectionMode}
          >
            <Text style={styles.selectButtonText}>
              {isSelectionMode ? 'Cancel' : 'Select'}
            </Text>
          </TouchableOpacity>
          <FeatureGate
            requiredStatus={['TRIAL_ACTIVE', 'ACTIVE_PAID']}
            feature="adding classes"
            showUpgrade={true}
          >
            <Button
              variant="primary"
              size="sm"
              icon={<Plus size={18} color={colors.text.inverse} />}
              onPress={() => {
                // TODO: Navigate to create class screen
              }}
              title="Add"
            />
          </FeatureGate>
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
        {(classes.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <Calendar size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No classes found</Text>
          </Card>
        ) : (
          classes.map((classItem) => {
            const isSelected = selectedClasses.includes(classItem.id);
            return (
              <TouchableOpacity
                key={classItem.id}
                onLongPress={!isSelectionMode ? toggleSelectionMode : undefined}
                onPress={isSelectionMode ? () => toggleClassSelection(classItem.id) : undefined}
                activeOpacity={0.7}
              >
                <Card style={[styles.classCard, isSelected && styles.selectedCard] as any}>
                  {isSelectionMode && (
                    <View style={[styles.checkbox, isSelected && styles.checkboxActive] as any}>
                      {isSelected && <Check size={14} color={colors.text.inverse} />}
                    </View>
                  )}
                  <View style={styles.classHeader}>
                    <View style={styles.classInfo}>
                      <Text style={styles.className}>{classItem.name}</Text>
                      <Text style={styles.classInstructor}>
                        {classItem.instructor?.name || 'No instructor'}
                      </Text>
                    </View>
                    <Badge
                      label={classItem.status === 'cancelled' ? 'Cancelled' : classItem.booked >= classItem.capacity ? 'Full' : 'Available'}
                      variant={classItem.status === 'cancelled' ? 'error' : classItem.booked >= classItem.capacity ? 'warning' : 'success'}
                      size="sm"
                    />
                  </View>
                  <View style={styles.classDetails}>
                    <View style={styles.classDetail}>
                      <Calendar size={16} color={colors.text.secondary} />
                      <Text style={styles.classDetailText}>
                        {new Date(classItem.date).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'short',
                          year: 'numeric',
                        })}
                      </Text>
                    </View>
                    <View style={styles.classDetail}>
                      <Clock size={16} color={colors.text.secondary} />
                      <Text style={styles.classDetailText}>{classItem.time}</Text>
                    </View>
                    <View style={styles.classDetail}>
                      <Users size={16} color={colors.text.secondary} />
                      <Text style={styles.classDetailText}>
                        {classItem.booked}/{classItem.capacity}
                      </Text>
                    </View>
                  </View>
                  <Text style={styles.classLocation}>{classItem.location?.name || 'No location'}</Text>
                </Card>
              </TouchableOpacity>
            );
          })
        )}
      </ScrollView>

      {/* Bulk Action Bar */}
      {isSelectionMode && selectedClasses.length > 0 && (
        <View style={[styles.bulkActionBar, { paddingBottom: insets.bottom + spacing.md }] as any}>
          <Text style={styles.selectionCount}>
            {selectedClasses.length} Selected
          </Text>
          <View style={styles.bulkActions}>
            <TouchableOpacity
              style={[styles.bulkActionBtn, styles.cancelBtn]}
              onPress={handleBulkCancel}
            >
              <X size={20} color={colors.text.inverse} />
              <Text style={styles.bulkActionText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity
              style={[styles.bulkActionBtn, styles.deleteBtn]}
              onPress={handleBulkDelete}
            >
              <Trash2 size={20} color={colors.text.inverse} />
              <Text style={styles.bulkActionText}>Delete</Text>
            </TouchableOpacity>
          </View>
        </View>
      )}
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
    alignItems: 'center',
    padding: spacing.md,
    paddingBottom: spacing.sm,
  },
  headerActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  selectButton: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs,
  },
  selectButtonText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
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
  classCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
    position: 'relative',
  },
  selectedCard: {
    borderColor: colors.sage[500],
    borderWidth: 1,
    backgroundColor: colors.sage[50],
  },
  checkbox: {
    position: 'absolute',
    top: spacing.sm,
    right: spacing.sm,
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 1,
    borderColor: colors.border.default,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1,
  },
  checkboxActive: {
    backgroundColor: colors.sage[600],
    borderColor: colors.sage[600],
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  classInstructor: {
    ...typography.body,
    color: colors.text.secondary,
  },
  classDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.sm,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classDetailText: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  classLocation: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  bulkActionBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.background.secondary,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    padding: spacing.md,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    elevation: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },
  selectionCount: {
    ...typography.body,
    fontWeight: '600',
    color: colors.text.primary,
  },
  bulkActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bulkActionBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  cancelBtn: {
    backgroundColor: colors.warning.main,
  },
  deleteBtn: {
    backgroundColor: colors.error.main as any,
  },
  bulkActionText: {
    ...typography.buttonSm,
    color: colors.text.inverse,
  },
});

