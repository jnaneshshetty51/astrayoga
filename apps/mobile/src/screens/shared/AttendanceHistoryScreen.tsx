import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Share,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge } from '../../components/ui';
import { Calendar, Check, X, Clock, TrendingUp, Download, Filter } from 'lucide-react-native';
import { useAttendanceHistory, useAttendanceStats } from '../../hooks';
import { AttendanceRecord } from '../../api/types';
import { useNavigateToRootStack } from '../../navigation/hooks';
import * as Haptics from 'expo-haptics';

type FilterType = 'all' | 'attended' | 'missed';

interface MonthlyGroup {
  month: string;
  monthKey: string; // YYYY-MM for sorting
  classes: AttendanceRecord[];
}

export function AttendanceHistoryScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const [filter, setFilter] = useState<FilterType>('all');

  // Fetch attendance data from API
  const {
    data: attendanceHistory,
    isLoading: isLoadingHistory,
    isRefetching: isRefetchingHistory,
    refetch: refetchHistory,
  } = useAttendanceHistory();

  const {
    data: attendanceStats,
    isLoading: isLoadingStats,
    isRefetching: isRefetchingStats,
    refetch: refetchStats,
  } = useAttendanceStats();

  const isLoading = isLoadingHistory || isLoadingStats;
  const isRefetching = isRefetchingHistory || isRefetchingStats;

  const onRefresh = () => {
    refetchHistory();
    refetchStats();
  };

  // Group attendance records by month
  const monthlyGroups = useMemo((): MonthlyGroup[] => {
    if (!attendanceHistory || attendanceHistory.length === 0) return [];

    // Group by month
    const groupsMap = new Map<string, AttendanceRecord[]>();

    attendanceHistory.forEach((record) => {
      const date = new Date(record.markedAt || record.class.date);
      const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
      const monthLabel = date.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

      if (!groupsMap.has(monthKey)) {
        groupsMap.set(monthKey, []);
      }

      // Store month label in first record of group for display
      groupsMap.get(monthKey)!.push(record);
    });

    // Convert to array and sort by month (newest first)
    const groups: MonthlyGroup[] = Array.from(groupsMap.entries())
      .map(([monthKey, classes]) => {
        const firstDate = new Date(classes[0].markedAt || classes[0].class.date);
        const monthLabel = firstDate.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });
        return {
          month: monthLabel,
          monthKey,
          classes: classes.sort((a, b) => {
            const dateA = new Date(a.markedAt || a.class.date);
            const dateB = new Date(b.markedAt || b.class.date);
            return dateB.getTime() - dateA.getTime(); // Newest first
          }),
        };
      })
      .sort((a, b) => b.monthKey.localeCompare(a.monthKey)); // Newest months first

    return groups;
  }, [attendanceHistory]);

  // Filter classes within each month group
  const getFilteredClasses = (classes: AttendanceRecord[]): AttendanceRecord[] => {
    if (filter === 'all') return classes;
    if (filter === 'attended') {
      return classes.filter((c) => c.status === 'present' || c.status === 'late');
    }
    if (filter === 'missed') {
      return classes.filter((c) => c.status === 'absent');
    }
    return classes;
  };

  // Format date for display
  const formatDate = (dateString: string): string => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
    });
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

  // Export attendance data
  const handleExport = async () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    
    if (!attendanceHistory || attendanceHistory.length === 0) {
      Alert.alert('No Data', 'No attendance records to export.');
      return;
    }

    try {
      // Create CSV content
      const csvHeader = 'Date,Class Name,Time,Status\n';
      const csvRows = attendanceHistory.map((record) => {
        const date = new Date(record.markedAt || record.class.date);
        const formattedDate = date.toLocaleDateString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
        });
        const status = record.status === 'present' || record.status === 'late' ? 'Attended' : 'Absent';
        return `${formattedDate},"${record.class.name}",${record.class.time},${status}`;
      });
      
      const csvContent = csvHeader + csvRows.join('\n');
      
      // Share the data
      await Share.share({
        message: `My Attendance History\n\n${csvContent}`,
        title: 'Attendance History Export',
      });
    } catch (error: any) {
      Alert.alert('Export Failed', error.message || 'Could not export attendance data.');
    }
  };

  const isAttended = (record: AttendanceRecord) => {
    return record.status === 'present' || record.status === 'late';
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={isRefetching}
            onRefresh={onRefresh}
            colors={[colors.sage[500]]}
            tintColor={colors.sage[500]}
          />
        }
      >
        {/* Stats Overview */}
        {!isLoadingStats && attendanceStats && (
          <Card variant="elevated" style={styles.statsCard}>
            <View style={styles.statsHeader}>
              <View style={styles.attendanceRateContainer}>
                <Text style={styles.attendanceRateValue}>
                  {attendanceStats.attendanceRate}%
                </Text>
                <Text style={styles.attendanceRateLabel}>Attendance Rate</Text>
              </View>
              {attendanceStats.attendanceRate >= 90 && (
                <View style={styles.trendIndicator}>
                  <TrendingUp size={16} color={colors.success.main} />
                  <Text style={styles.trendText}>Excellent!</Text>
                </View>
              )}
            </View>

            <View style={styles.statsGrid}>
              <View style={styles.statItem}>
                <Text style={styles.statValue}>{attendanceStats.totalClasses}</Text>
                <Text style={styles.statLabel}>Total Booked</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, styles.attendedValue]}>
                  {attendanceStats.attended}
                </Text>
                <Text style={styles.statLabel}>Attended</Text>
              </View>
              <View style={styles.statItem}>
                <Text style={[styles.statValue, styles.missedValue]}>
                  {attendanceStats.missed}
                </Text>
                <Text style={styles.statLabel}>Missed</Text>
              </View>
            </View>

            <View style={styles.streakRow}>
              <View style={styles.streakItem}>
                <Text style={styles.streakValue}>🔥 {attendanceStats.currentStreak}</Text>
                <Text style={styles.streakLabel}>Current Streak</Text>
              </View>
              <View style={styles.streakDivider} />
              <View style={styles.streakItem}>
                <Text style={styles.streakValue}>🏆 {attendanceStats.longestStreak}</Text>
                <Text style={styles.streakLabel}>Best Streak</Text>
              </View>
            </View>
          </Card>
        )}

        {/* Filter and Export */}
        <View style={styles.filterSection}>
          <View style={styles.filterContainer}>
            {(['all', 'attended', 'missed'] as FilterType[]).map((filterType) => (
              <TouchableOpacity
                key={filterType}
                style={[
                  styles.filterButton,
                  filter === filterType && styles.filterButtonActive,
                ]}
                onPress={() => {
                  Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                  setFilter(filterType);
                }}
              >
                <Text
                  style={[
                    styles.filterText,
                    filter === filterType && styles.filterTextActive,
                  ]}
                >
                  {filterType.charAt(0).toUpperCase() + filterType.slice(1)}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
          {attendanceHistory && attendanceHistory.length > 0 && (
            <TouchableOpacity style={styles.exportButton} onPress={handleExport}>
              <Download size={16} color={colors.sage[600]} />
              <Text style={styles.exportText}>Export</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* History List */}
        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading attendance history...</Text>
          </View>
        ) : monthlyGroups.length > 0 ? (
          monthlyGroups.map((monthGroup) => {
            const filteredClasses = getFilteredClasses(monthGroup.classes);
            if (filteredClasses.length === 0) return null;

            return (
              <View key={monthGroup.monthKey} style={styles.monthSection}>
                <Text style={styles.monthTitle}>{monthGroup.month}</Text>
                {filteredClasses.map((record) => {
                  const attended = isAttended(record);
                  const classDate = record.markedAt || record.class.date;
                  const classTime = record.class.time;

                  return (
                    <Card
                      key={record.id}
                      variant="outlined"
                      style={styles.classCard}
                      padding="md"
                      onPress={() => navigateToRootStack.toClassDetail(record.classId)}
                    >
                      <View style={styles.classRow}>
                        <View
                          style={[
                            styles.statusIcon,
                            attended ? styles.attendedIcon : styles.missedIcon,
                          ]}
                        >
                          {attended ? (
                            <Check size={16} color={colors.text.inverse} />
                          ) : (
                            <X size={16} color={colors.text.inverse} />
                          )}
                        </View>
                        <View style={styles.classInfo}>
                          <Text style={styles.className}>{record.class.name}</Text>
                          <View style={styles.classDetails}>
                            <Calendar size={12} color={colors.text.muted} />
                            <Text style={styles.classDetailText}>
                              {formatDate(classDate)}
                            </Text>
                            <Clock size={12} color={colors.text.muted} />
                            <Text style={styles.classDetailText}>
                              {formatTime(classTime)}
                            </Text>
                          </View>
                        </View>
                        <Badge
                          label={
                            record.status === 'present'
                              ? 'Present'
                              : record.status === 'late'
                              ? 'Late'
                              : 'Absent'
                          }
                          variant={attended ? 'success' : 'error'}
                          size="sm"
                        />
                      </View>
                    </Card>
                  );
                })}
              </View>
            );
          })
        ) : (
          <View style={styles.emptyState}>
            <Calendar size={48} color={colors.text.muted} />
            <Text style={styles.emptyTitle}>No attendance history</Text>
            <Text style={styles.emptySubtitle}>
              {filter !== 'all'
                ? 'No records match your filter'
                : 'Your attendance history will appear here once you start attending classes'}
            </Text>
          </View>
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
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.lg,
    paddingBottom: spacing['3xl'],
  },
  statsCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  statsHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: spacing.lg,
  },
  attendanceRateContainer: {},
  attendanceRateValue: {
    ...typography.h1,
    color: colors.sage[600],
  },
  attendanceRateLabel: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  trendIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    backgroundColor: colors.success.light,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
  },
  trendText: {
    ...typography.bodySm,
    color: colors.success.dark,
    fontWeight: '500',
  },
  statsGrid: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: spacing.lg,
    paddingBottom: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  statItem: {
    alignItems: 'center',
  },
  statValue: {
    ...typography.h3,
    color: colors.text.primary,
  },
  attendedValue: {
    color: colors.success.main,
  },
  missedValue: {
    color: colors.error.main,
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  streakRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
  },
  streakItem: {
    alignItems: 'center',
  },
  streakValue: {
    ...typography.h4,
    color: colors.text.primary,
  },
  streakLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  streakDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
  },
  filterSection: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  filterContainer: {
    flexDirection: 'row',
    gap: spacing.sm,
    flex: 1,
  },
  exportButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.sm,
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.md,
    borderWidth: 1,
    borderColor: colors.sage[200],
  },
  exportText: {
    ...typography.bodySm,
    color: colors.sage[700],
    fontWeight: '500',
  },
  filterButton: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.full,
    backgroundColor: colors.background.secondary,
  },
  filterButtonActive: {
    backgroundColor: colors.sage[500],
  },
  filterText: {
    ...typography.bodySm,
    color: colors.text.muted,
    fontWeight: '500',
  },
  filterTextActive: {
    color: colors.text.inverse,
  },
  monthSection: {
    marginBottom: spacing.xl,
  },
  monthTitle: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  classCard: {
    marginBottom: spacing.sm,
  },
  classRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statusIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.md,
  },
  attendedIcon: {
    backgroundColor: colors.success.main,
  },
  missedIcon: {
    backgroundColor: colors.error.main,
  },
  classInfo: {
    flex: 1,
  },
  className: {
    ...typography.body,
    color: colors.text.primary,
    fontWeight: '500',
    marginBottom: spacing.xs,
  },
  classDetails: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classDetailText: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginRight: spacing.sm,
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
  emptyState: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  emptyTitle: {
    ...typography.h4,
    color: colors.text.primary,
    marginTop: spacing.lg,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
    paddingHorizontal: spacing.xl,
  },
});

