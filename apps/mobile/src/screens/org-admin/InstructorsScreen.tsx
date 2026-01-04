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
import { GraduationCap, Search, Plus, Star } from 'lucide-react-native';
import { useOrgInstructors } from '../../hooks/useOrganization';

export function OrgAdminInstructorsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  // Fetch instructors
  const { data: instructorsData, isLoading, refetch } = useOrgInstructors({ search: searchQuery });

  // Use real data or fallback to empty array
  const instructors = instructorsData || [];

  const filteredInstructors = instructors.filter((instructor) =>
    searchQuery
      ? instructor.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      instructor.email.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Instructors</Text>
          <Text style={styles.headerSubtitle}>
            {filteredInstructors.length} total instructors
          </Text>
        </View>
        <Button
          title="Add"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={() => {
            // TODO: Navigate to add instructor screen
          }}
        />
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search instructors..."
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
        {(filteredInstructors.length === 0 && !isLoading) ? (
          <Card style={styles.emptyCard}>
            <GraduationCap size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No instructors found</Text>
          </Card>
        ) : (
          filteredInstructors.map((instructor) => (
            <Card key={instructor.id} style={styles.instructorCard}>
              <View style={styles.instructorHeader}>
                <Avatar
                  name={instructor.name}
                  size="lg"
                  source={undefined}
                />
                <View style={styles.instructorInfo}>
                  <Text style={styles.instructorName}>{instructor.name}</Text>
                  <View style={styles.ratingContainer}>
                    <Star size={16} color={colors.sage[600]} fill={colors.sage[600]} />
                    <Text style={styles.rating}>{instructor.rating}</Text>
                  </View>
                  <Text style={styles.instructorEmail}>{instructor.email}</Text>
                  <Text style={styles.instructorPhone}>{instructor.phone}</Text>
                </View>
                <Badge variant="success" size="sm">
                  {instructor.status}
                </Badge>
              </View>
              <View style={styles.specializations}>
                {instructor.specializations.map((spec, index) => (
                  <View key={index} style={styles.specializationTag}>
                    <Text style={styles.specializationText}>{spec}</Text>
                  </View>
                ))}
              </View>
              <View style={styles.instructorStats}>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{instructor.totalClasses}</Text>
                  <Text style={styles.statLabel}>Classes</Text>
                </View>
                <View style={styles.stat}>
                  <Text style={styles.statValue}>{instructor.totalStudents}</Text>
                  <Text style={styles.statLabel}>Students</Text>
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
  },
  instructorCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  instructorHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  instructorInfo: {
    flex: 1,
  },
  instructorName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs / 2,
    marginBottom: spacing.xs / 2,
  },
  rating: {
    ...typography.bodySm,
    color: colors.text.primary,
    fontWeight: '600',
  },
  instructorEmail: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs / 2,
  },
  instructorPhone: {
    ...typography.bodyXs,
    color: colors.text.disabled,
  },
  specializations: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
    marginBottom: spacing.md,
  },
  specializationTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    borderRadius: 12,
    backgroundColor: colors.sage[100],
  },
  specializationText: {
    ...typography.bodyXs,
    color: colors.sage[700],
  },
  instructorStats: {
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
    ...typography.bodyXs,
    color: colors.text.secondary,
  },
});

