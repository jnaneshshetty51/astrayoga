import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Badge, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { Calendar, Plus, Clock, Users } from 'lucide-react-native';
import { useLocationClasses } from '../../hooks/useLocation';

export function LocationClassesScreen() {
  const insets = useSafeAreaInsets();
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'today' | 'upcoming' | 'past'>('all');

  // Fetch location classes
  const { data: classesData, isLoading, refetch } = useLocationClasses({
    filter: selectedFilter === 'today' ? 'today' : selectedFilter
  });

  const classes = classesData || [];

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'today', label: 'Today' },
    { key: 'upcoming', label: 'Upcoming' },
    { key: 'past', label: 'Past' },
  ] as const;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Classes</Text>
          <Text style={styles.headerSubtitle}>
            Manage classes at this location
          </Text>
        </View>
        <Button
          title="Add"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={() => {
            // TODO: Navigate to create class screen
          }}
        />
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
          classes.map((classItem) => (
            <Card key={classItem.id} style={styles.classCard}>
              <View style={styles.classHeader}>
                <View style={styles.classInfo}>
                  <Text style={styles.className}>{classItem.name}</Text>
                  <Text style={styles.classInstructor}>
                    {classItem.instructor?.name || 'No instructor'}
                  </Text>
                </View>
                <Badge
                  variant={classItem.status === 'cancelled' ? 'error' : classItem.booked >= classItem.capacity ? 'warning' : 'success'}
                  size="sm"
                >
                  {classItem.status === 'cancelled' ? 'Cancelled' : classItem.booked >= classItem.capacity ? 'Full' : 'Available'}
                </Badge>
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
});

