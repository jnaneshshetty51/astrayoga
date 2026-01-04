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
import { Card, Avatar, Badge } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import { GraduationCap, Search, Calendar, TrendingUp, Award } from 'lucide-react-native';
import { useInstructor } from '../../hooks';

// TODO: Create API endpoint and hook for student list
// This is a placeholder - will need backend implementation

export function StudentsScreen() {
  const insets = useSafeAreaInsets();
  const [searchQuery, setSearchQuery] = useState('');

  // TODO: Fetch students from API
  // const { data: students, isLoading, refetch } = useInstructorStudents();

  // Mock data structure
  const students = [
    {
      id: '1',
      name: 'Priya Sharma',
      email: 'priya@example.com',
      profileImage: undefined,
      totalClasses: 24,
      attendanceRate: 85,
      lastClass: '2026-01-14',
      streak: 5,
      favoriteClasses: ['Vinyasa', 'Hatha'],
    },
    {
      id: '2',
      name: 'Rahul Verma',
      email: 'rahul@example.com',
      profileImage: undefined,
      totalClasses: 18,
      attendanceRate: 92,
      lastClass: '2026-01-15',
      streak: 8,
      favoriteClasses: ['Power Yoga'],
    },
  ];

  const filteredStudents = students.filter((student) =>
    searchQuery
      ? student.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>Students</Text>
          <Text style={styles.headerSubtitle}>
            {filteredStudents.length} students
          </Text>
        </View>
      </View>

      {/* Search */}
      <View style={styles.searchContainer}>
        <View style={styles.searchInputContainer}>
          <Search size={20} color={colors.text.secondary} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search students..."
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
        {filteredStudents.length === 0 ? (
          <Card style={styles.emptyCard}>
            <GraduationCap size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No students found</Text>
          </Card>
        ) : (
          filteredStudents.map((student) => (
            <Card key={student.id} style={styles.studentCard}>
              <TouchableOpacity
                style={styles.studentHeader}
                onPress={() => {
                  // TODO: Navigate to student detail screen
                  // navigation.navigate('UserDetail', { userId: student.id, role: 'client' });
                }}
              >
                <Avatar
                  name={student.name}
                  size={56}
                  imageUri={student.profileImage}
                />
                <View style={styles.studentInfo}>
                  <Text style={styles.studentName}>{student.name}</Text>
                  <Text style={styles.studentEmail}>{student.email}</Text>
                </View>
                <Badge variant="success" size="sm">
                  {student.attendanceRate}%
                </Badge>
              </TouchableOpacity>

              <View style={styles.studentStats}>
                <View style={styles.stat}>
                  <Calendar size={16} color={colors.text.secondary} />
                  <Text style={styles.statValue}>{student.totalClasses}</Text>
                  <Text style={styles.statLabel}>Classes</Text>
                </View>
                <View style={styles.stat}>
                  <TrendingUp size={16} color={colors.success.main} />
                  <Text style={styles.statValue}>{student.streak}</Text>
                  <Text style={styles.statLabel}>Day Streak</Text>
                </View>
                <View style={styles.stat}>
                  <Award size={16} color={colors.sage[600]} />
                  <Text style={styles.statValue}>
                    {new Date(student.lastClass).toLocaleDateString('en-IN', {
                      day: 'numeric',
                      month: 'short',
                    })}
                  </Text>
                  <Text style={styles.statLabel}>Last Class</Text>
                </View>
              </View>

              {student.favoriteClasses.length > 0 && (
                <View style={styles.favoritesContainer}>
                  <Text style={styles.favoritesLabel}>Favorites:</Text>
                  <View style={styles.favoritesTags}>
                    {student.favoriteClasses.map((fav, index) => (
                      <View key={index} style={styles.favoriteTag}>
                        <Text style={styles.favoriteText}>{fav}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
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
  studentCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  studentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.md,
    gap: spacing.sm,
  },
  studentInfo: {
    flex: 1,
  },
  studentName: {
    ...typography.h3,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  studentEmail: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  studentStats: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  stat: {
    alignItems: 'flex-start',
    gap: spacing.xs / 2,
  },
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
    marginTop: spacing.xs / 2,
  },
  statLabel: {
    ...typography.caption,
    color: colors.text.secondary,
  },
  favoritesContainer: {
    marginTop: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  favoritesLabel: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
  },
  favoritesTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.xs,
  },
  favoriteTag: {
    paddingHorizontal: spacing.sm,
    paddingVertical: spacing.xs / 2,
    backgroundColor: colors.sage[100],
    borderRadius: 12,
  },
  favoriteText: {
    ...typography.caption,
    color: colors.sage[700],
  },
});

