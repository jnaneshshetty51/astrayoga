import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge } from '../../components/ui';
import { Clock, MapPin, Users, ChevronLeft, ChevronRight, Calendar } from 'lucide-react-native';
import { useInstructorSchedule } from '../../hooks';
import { InstructorClass } from '../../api/types';
import { useNavigateToRootStack } from '../../navigation/hooks';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;

export function InstructorScheduleScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  
  // Get the start of the current week (Monday)
  const getWeekStart = (date: Date): Date => {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is Sunday
    return new Date(d.setDate(diff));
  };

  const [currentWeekStart, setCurrentWeekStart] = useState(() => getWeekStart(new Date()));

  // Format week start date for API (ISO format: YYYY-MM-DD)
  const weekStartFormatted = useMemo(() => {
    const weekStart = new Date(currentWeekStart);
    weekStart.setHours(0, 0, 0, 0);
    return weekStart.toISOString().split('T')[0];
  }, [currentWeekStart]);

  // Fetch schedule from API
  const {
    data: scheduleData,
    isLoading,
    isRefetching,
    refetch,
  } = useInstructorSchedule(weekStartFormatted);

  const weekSchedule = scheduleData || {};

  const getTotalClasses = useMemo(() => {
    return Object.values(weekSchedule).flat().length;
  }, [weekSchedule]);

  const getTotalHours = useMemo(() => {
    const totalMinutes = Object.values(weekSchedule)
      .flat()
      .reduce((sum, classes) => {
        return sum + classes.reduce((classSum, c) => classSum + c.duration, 0);
      }, 0);
    return Math.round(totalMinutes / 60);
  }, [weekSchedule]);

  const getTotalStudents = useMemo(() => {
    return Object.values(weekSchedule)
      .flat()
      .reduce((sum, classes) => {
        return sum + classes.reduce((classSum, c) => classSum + c.totalStudents, 0);
      }, 0);
  }, [weekSchedule]);

  const getWeekRange = () => {
    const start = new Date(currentWeekStart);
    const end = new Date(start);
    end.setDate(end.getDate() + 6);
    return `${start.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} - ${end.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}`;
  };

  const navigateWeek = (direction: 'prev' | 'next') => {
    const newDate = new Date(currentWeekStart);
    newDate.setDate(newDate.getDate() + (direction === 'next' ? 7 : -7));
    setCurrentWeekStart(getWeekStart(newDate));
  };

  // Check if a day is today
  const isDayToday = (dayName: string) => {
    const today = new Date();
    const dayIndex = DAYS.indexOf(dayName as typeof DAYS[number]);
    const weekStartDay = currentWeekStart.getDay();
    const dayOfWeek = weekStartDay === 0 ? 6 : weekStartDay - 1; // Convert Sunday=0 to Monday=0
    const dayDate = new Date(currentWeekStart);
    dayDate.setDate(currentWeekStart.getDate() + dayIndex);
    
    return (
      dayDate.getDate() === today.getDate() &&
      dayDate.getMonth() === today.getMonth() &&
      dayDate.getFullYear() === today.getFullYear()
    );
  };

  // Format time for display
  const formatTime = (timeString: string): string => {
    if (timeString.includes(':')) {
      const [hours, minutes] = timeString.split(':').map(Number);
      const period = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
    }
    return timeString;
  };

  const renderClassCard = (classItem: InstructorClass) => (
    <Card
      key={classItem.id}
      variant="outlined"
      style={styles.classCard}
      padding="md"
      onPress={() => navigateToRootStack.toClassDetail(classItem.id)}
    >
      <View style={styles.classHeader}>
        <Text style={styles.classTime}>{formatTime(classItem.time)}</Text>
        <Text style={styles.classDuration}>{classItem.duration} min</Text>
      </View>
      <Text style={styles.className}>{classItem.name}</Text>
      <View style={styles.classDetails}>
        <View style={styles.classDetail}>
          <MapPin size={12} color={colors.text.muted} />
          <Text style={styles.classDetailText}>{classItem.room}</Text>
        </View>
        <View style={styles.classDetail}>
          <Users size={12} color={colors.text.muted} />
          <Text style={styles.classDetailText}>
            {classItem.totalStudents} {classItem.totalStudents === 1 ? 'student' : 'students'}
          </Text>
        </View>
      </View>
      {classItem.status === 'in_progress' && (
        <Badge label="In Progress" variant="info" size="sm" style={styles.statusBadge} />
      )}
      {classItem.status === 'completed' && (
        <Badge label="Completed" variant="success" size="sm" style={styles.statusBadge} />
      )}
    </Card>
  );

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      {/* Header */}
      <View style={styles.header}>
        <Text style={styles.title}>Weekly Schedule</Text>
      </View>

      {/* Week Navigator */}
      <View style={styles.weekNav}>
        <TouchableOpacity
          style={styles.weekNavButton}
          onPress={() => navigateWeek('prev')}
        >
          <ChevronLeft size={20} color={colors.text.primary} />
        </TouchableOpacity>
        <Text style={styles.weekRange}>{getWeekRange()}</Text>
        <TouchableOpacity
          style={styles.weekNavButton}
          onPress={() => navigateWeek('next')}
        >
          <ChevronRight size={20} color={colors.text.primary} />
        </TouchableOpacity>
      </View>

      {/* Week Stats */}
      <View style={styles.statsRow}>
        <Card style={styles.statCard} padding="md">
          <Text style={styles.statValue}>{getTotalClasses}</Text>
          <Text style={styles.statLabel}>Classes</Text>
        </Card>
        <Card style={styles.statCard} padding="md">
          <Text style={styles.statValue}>{getTotalHours}h</Text>
          <Text style={styles.statLabel}>Teaching</Text>
        </Card>
        <Card style={styles.statCard} padding="md">
          <Text style={styles.statValue}>{getTotalStudents}</Text>
          <Text style={styles.statLabel}>Students</Text>
        </Card>
      </View>

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={refetch}
            colors={[colors.sage[500]]}
            tintColor={colors.sage[500]}
          />
        }
      >
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading schedule...</Text>
          </View>
        ) : (
          DAYS.map((day) => {
            const classes = weekSchedule[day] || [];
            const isToday = isDayToday(day);

            return (
              <View key={day} style={styles.daySection}>
                <View style={styles.dayHeader}>
                  <Text style={[styles.dayName, isToday && styles.dayNameToday]}>
                    {day}
                  </Text>
                  {isToday && <Badge label="Today" variant="sage" size="sm" />}
                  {classes.length === 0 && (
                    <Text style={styles.dayOff}>No classes</Text>
                  )}
                </View>

                {classes.length > 0 ? (
                  classes.map(renderClassCard)
                ) : (
                  <View style={styles.emptyDayContainer}>
                    <Calendar size={24} color={colors.text.muted} />
                    <Text style={styles.emptyDayText}>No classes scheduled</Text>
                  </View>
                )}
              </View>
            );
          })
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  header: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.md,
    paddingBottom: spacing.md,
  },
  title: {
    ...typography.h2,
    color: colors.text.primary,
  },
  weekNav: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  weekNavButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.background.secondary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  weekRange: {
    ...typography.h5,
    color: colors.text.primary,
  },
  statsRow: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingHorizontal: spacing.lg,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  daySection: {
    marginBottom: spacing.lg,
  },
  dayHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
    marginBottom: spacing.sm,
  },
  dayName: {
    ...typography.h5,
    color: colors.text.secondary,
  },
  dayNameToday: {
    color: colors.sage[600],
  },
  dayOff: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontStyle: 'italic',
  },
  classCard: {
    marginBottom: spacing.sm,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  classTime: {
    ...typography.button,
    color: colors.sage[600],
  },
  classDuration: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  className: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.sm,
  },
  classDetails: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  classDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classDetailText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  statusBadge: {
    marginTop: spacing.sm,
    alignSelf: 'flex-start',
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  emptyDayContainer: {
    alignItems: 'center',
    paddingVertical: spacing.xl,
    backgroundColor: colors.sand[100],
    borderRadius: borderRadius.md,
  },
  emptyDayText: {
    ...typography.bodySm,
    color: colors.text.muted,
    marginTop: spacing.sm,
  },
});

