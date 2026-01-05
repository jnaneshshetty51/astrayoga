import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  RefreshControl,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Avatar, Button } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import {
  Clock,
  MapPin,
  Users,
  Check,
  X,
  ChevronDown,
  ChevronUp,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useInstructorToday, useMarkAttendance } from '../../hooks';
import { InstructorClass, StudentAttendance as StudentAttendanceType } from '../../api';

export function InstructorTodayScreen() {
  const { user } = useAuth();
  const [expandedClass, setExpandedClass] = useState<string | null>(null);
  const [localAttendance, setLocalAttendance] = useState<Record<string, Record<string, string>>>({});

  // API hooks
  const {
    data: todayClasses,
    isLoading,
    isRefetching,
    refetch,
  } = useInstructorToday();

  const markAttendance = useMarkAttendance();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const [bulkMode, setBulkMode] = useState(false);
  const [selectedStudents, setSelectedStudents] = useState<Set<string>>(new Set());

  const handleMarkAttendance = (classId: string, studentId: string, status: 'present' | 'absent') => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);

    if (bulkMode) {
      // Toggle selection in bulk mode
      setSelectedStudents((prev) => {
        const newSet = new Set(prev);
        if (newSet.has(studentId)) {
          newSet.delete(studentId);
        } else {
          newSet.add(studentId);
        }
        return newSet;
      });
    } else {
      // Update local state immediately for responsiveness
      setLocalAttendance((prev) => ({
        ...prev,
        [classId]: {
          ...prev[classId],
          [studentId]: status,
        },
      }));
    }
  };

  const handleBulkMarkAttendance = useCallback((classItem: InstructorClass, status: 'present' | 'absent') => {
    if (selectedStudents.size === 0) {
      Alert.alert('No Selection', 'Please select at least one student');
      return;
    }

    const attendanceRecords = Array.from(selectedStudents).map((studentId) => ({
      studentId,
      status,
    }));

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    markAttendance.mutate(
      { classId: classItem.id, attendance: attendanceRecords },
      {
        onSuccess: () => {
          Alert.alert('Success', `Marked ${attendanceRecords.length} student(s) as ${status}`);
          setLocalAttendance((prev) => {
            const updated = { ...prev };
            attendanceRecords.forEach(({ studentId, status }) => {
              updated[classItem.id] = {
                ...updated[classItem.id],
                [studentId]: status,
              };
            });
            return updated;
          });
          setSelectedStudents(new Set());
          setBulkMode(false);
          refetch();
        },
        onError: (error: any) => {
          Alert.alert('Error', error.message || 'Failed to mark attendance');
        },
      }
    );
  }, [selectedStudents, markAttendance, refetch]);

  const handleSubmitAttendance = useCallback((classItem: InstructorClass) => {
    const classAttendance = localAttendance[classItem.id] || {};
    const attendanceRecords = Object.entries(classAttendance).map(([studentId, status]) => ({
      studentId,
      status: status as 'present' | 'absent',
    }));

    if (attendanceRecords.length === 0) {
      Alert.alert('No Changes', 'Please mark at least one student\'s attendance.');
      return;
    }

    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);

    markAttendance.mutate(
      { classId: classItem.id, attendance: attendanceRecords },
      {
        onSuccess: () => {
          Alert.alert('Success', 'Attendance saved successfully!');
          // Clear local state for this class
          setLocalAttendance((prev) => {
            const { [classItem.id]: _, ...rest } = prev;
            return rest;
          });
        },
        onError: () => {
          Alert.alert('Error', 'Failed to save attendance. Please try again.');
        },
      }
    );
  }, [localAttendance, markAttendance]);

  const getStudentStatus = (classId: string, studentId: string, defaultStatus: string): string => {
    return localAttendance[classId]?.[studentId] ?? defaultStatus;
  };

  const formatTime = (isoString: string): string => {
    try {
      const date = new Date(isoString);
      return date.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
    } catch (e) {
      return isoString;
    }
  };

  const renderClassCard = (classItem: InstructorClass) => {
    const isExpanded = expandedClass === classItem.id;
    const isUpcoming = classItem.status === 'in_progress' || classItem.status === 'scheduled';
    const isCompleted = classItem.status === 'completed';

    return (
      <Card key={classItem.id} variant="outlined" style={styles.classCard}>
        {/* Class Header */}
        <TouchableOpacity
          style={styles.classHeader}
          onPress={() => setExpandedClass(isExpanded ? null : classItem.id)}
          activeOpacity={0.7}
        >
          <View style={styles.classInfo}>
            <View style={styles.timeContainer}>
              <Text style={styles.classTime}>{formatTime(classItem.startTime)}</Text>
              <Text style={styles.classDuration}>
                {Math.round((new Date(classItem.endTime).getTime() - new Date(classItem.startTime).getTime()) / (1000 * 60))} min
              </Text>
            </View>
            <View style={styles.classDetails}>
              <Text style={styles.className}>{classItem.name}</Text>
              <View style={styles.classMetaRow}>
                <View style={styles.classMeta}>
                  <MapPin size={12} color={colors.text.muted} />
                  <Text style={styles.classMetaText}>{classItem.room}</Text>
                </View>
                <View style={styles.classMeta}>
                  <Users size={12} color={colors.text.muted} />
                  <Text style={styles.classMetaText}>
                    {classItem.checkedIn}/{classItem.totalStudents}
                  </Text>
                </View>
              </View>
            </View>
          </View>
          <View style={styles.classActions}>
            <Badge
              label={
                isCompleted
                  ? 'Completed'
                  : classItem.status === 'in_progress'
                    ? 'In Progress'
                    : 'Upcoming'
              }
              variant={
                isCompleted ? 'neutral' : classItem.status === 'in_progress' ? 'sage' : 'info'
              }
              size="sm"
            />
            {isUpcoming && classItem.students.length > 0 && (
              isExpanded ? (
                <ChevronUp size={20} color={colors.text.muted} />
              ) : (
                <ChevronDown size={20} color={colors.text.muted} />
              )
            )}
          </View>
        </TouchableOpacity>

        {/* Expanded Student List */}
        {isExpanded && isUpcoming && classItem.students.length > 0 && (
          <View style={styles.expandedSection}>
            <View style={styles.divider} />
            <View style={styles.attendanceHeader}>
              <Text style={styles.sectionLabel}>Mark Attendance</Text>
              <View style={styles.bulkActions}>
                <TouchableOpacity
                  style={styles.bulkButton}
                  onPress={() => {
                    // Select all for bulk marking
                    const allStudentIds = new Set(classItem.students.map(s => s.id));
                    setSelectedStudents(allStudentIds);
                    setBulkMode(true);
                  }}
                >
                  <Text style={styles.bulkButtonText}>Select All</Text>
                </TouchableOpacity>
                {bulkMode && (
                  <TouchableOpacity
                    style={styles.bulkCancelButton}
                    onPress={() => {
                      setBulkMode(false);
                      setSelectedStudents(new Set());
                    }}
                  >
                    <Text style={styles.bulkCancelText}>Cancel</Text>
                  </TouchableOpacity>
                )}
              </View>
            </View>
            {bulkMode && selectedStudents.size > 0 && (
              <View style={styles.bulkMarkActions}>
                <TouchableOpacity
                  style={[styles.bulkMarkButton, styles.bulkMarkPresent]}
                  onPress={() => handleBulkMarkAttendance(classItem, 'present')}
                >
                  <Check size={16} color={colors.text.inverse} />
                  <Text style={styles.bulkMarkText}>Mark {selectedStudents.size} Present</Text>
                </TouchableOpacity>
                <TouchableOpacity
                  style={[styles.bulkMarkButton, styles.bulkMarkAbsent]}
                  onPress={() => handleBulkMarkAttendance(classItem, 'absent')}
                >
                  <X size={16} color={colors.text.inverse} />
                  <Text style={styles.bulkMarkText}>Mark {selectedStudents.size} Absent</Text>
                </TouchableOpacity>
              </View>
            )}
            {classItem.students.map((student) => {
              const currentStatus = getStudentStatus(classItem.id, student.id, student.status);
              const isSelected = bulkMode && selectedStudents.has(student.id);
              return (
                <View key={student.id} style={[styles.studentRow, isSelected && styles.studentRowSelected]}>
                  <View style={styles.studentInfo}>
                    {bulkMode && (
                      <View style={[styles.checkbox, isSelected && styles.checkboxSelected]}>
                        {isSelected && <Check size={12} color={colors.text.inverse} />}
                      </View>
                    )}
                    <Avatar name={student.name} size="sm" />
                    <Text style={styles.studentName}>{student.name}</Text>
                  </View>
                  {!bulkMode && (
                    <View style={styles.attendanceButtons}>
                      <TouchableOpacity
                        style={[
                          styles.attendanceBtn,
                          styles.presentBtn,
                          currentStatus === 'present' && styles.presentBtnActive,
                        ]}
                        onPress={() => handleMarkAttendance(classItem.id, student.id, 'present')}
                      >
                        <Check
                          size={16}
                          color={
                            currentStatus === 'present'
                              ? colors.text.inverse
                              : colors.success.main
                          }
                        />
                      </TouchableOpacity>
                      <TouchableOpacity
                        style={[
                          styles.attendanceBtn,
                          styles.absentBtn,
                          currentStatus === 'absent' && styles.absentBtnActive,
                        ]}
                        onPress={() => handleMarkAttendance(classItem.id, student.id, 'absent')}
                      >
                        <X
                          size={16}
                          color={
                            currentStatus === 'absent'
                              ? colors.text.inverse
                              : colors.error.main
                          }
                        />
                      </TouchableOpacity>
                    </View>
                  )}
                  {bulkMode && (
                    <TouchableOpacity
                      style={styles.selectButton}
                      onPress={() => handleMarkAttendance(classItem.id, student.id, 'present')}
                    >
                      <Text style={styles.selectButtonText}>
                        {isSelected ? 'Selected' : 'Tap to select'}
                      </Text>
                    </TouchableOpacity>
                  )}
                </View>
              );
            })}
            <Button
              title={markAttendance.isPending ? 'Saving...' : 'Save Attendance'}
              variant="primary"
              size="md"
              fullWidth
              style={styles.saveButton}
              onPress={() => handleSubmitAttendance(classItem)}
              disabled={markAttendance.isPending}
            />
          </View>
        )}

        {/* Completed class summary */}
        {isExpanded && isCompleted && (
          <View style={styles.expandedSection}>
            <View style={styles.divider} />
            <View style={styles.summaryRow}>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>{classItem.checkedIn}</Text>
                <Text style={styles.summaryLabel}>Present</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {classItem.totalStudents - classItem.checkedIn}
                </Text>
                <Text style={styles.summaryLabel}>Absent</Text>
              </View>
              <View style={styles.summaryItem}>
                <Text style={styles.summaryValue}>
                  {Math.round((classItem.checkedIn / classItem.totalStudents) * 100)}%
                </Text>
                <Text style={styles.summaryLabel}>Attendance</Text>
              </View>
            </View>
          </View>
        )}
      </Card>
    );
  };

  // Calculate summary stats
  const totalClasses = todayClasses?.length ?? 0;
  const completedClasses = todayClasses?.filter((c) => c.status === 'completed').length ?? 0;
  const totalStudents = todayClasses?.reduce((sum, c) => sum + c.totalStudents, 0) ?? 0;
  const checkedIn = todayClasses?.reduce((sum, c) => sum + c.checkedIn, 0) ?? 0;

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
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
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.greeting}>{getGreeting()},</Text>
            <Text style={styles.userName}>{user?.name?.split(' ')[0] || 'Instructor'}</Text>
          </View>
          <Text style={styles.dateText}>
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'short',
              day: 'numeric',
            })}
          </Text>
        </View>

        {/* Today's Summary */}
        <Card variant="elevated" style={styles.summaryCard}>
          <Text style={styles.summaryTitle}>Today's Overview</Text>
          <View style={styles.statsGrid}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalClasses}</Text>
              <Text style={styles.statLabel}>Classes</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{completedClasses}</Text>
              <Text style={styles.statLabel}>Completed</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{totalStudents}</Text>
              <Text style={styles.statLabel}>Students</Text>
            </View>
            <View style={styles.statDivider} />
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>{checkedIn}</Text>
              <Text style={styles.statLabel}>Checked In</Text>
            </View>
          </View>
        </Card>

        {/* Classes List */}
        <Text style={styles.sectionTitle}>Your Classes</Text>

        {isLoading ? (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={colors.sage[500]} />
            <Text style={styles.loadingText}>Loading schedule...</Text>
          </View>
        ) : todayClasses && todayClasses.length > 0 ? (
          todayClasses.map(renderClassCard)
        ) : (
          <Card variant="outlined" style={styles.emptyCard}>
            <Text style={styles.emptyTitle}>No classes today</Text>
            <Text style={styles.emptySubtitle}>
              Enjoy your day off! Check your weekly schedule for upcoming classes.
            </Text>
          </Card>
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
    paddingBottom: spacing['3xl'],
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginTop: spacing.md,
    marginBottom: spacing.xl,
  },
  greeting: {
    ...typography.body,
    color: colors.text.muted,
  },
  userName: {
    ...typography.h3,
    color: colors.text.primary,
  },
  dateText: {
    ...typography.bodySm,
    color: colors.text.muted,
    backgroundColor: colors.background.secondary,
    paddingHorizontal: spacing.md,
    paddingVertical: spacing.xs,
    borderRadius: borderRadius.full,
  },
  summaryCard: {
    marginBottom: spacing.xl,
    padding: spacing.lg,
  },
  summaryTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statItem: {
    flex: 1,
    alignItems: 'center',
  },
  statNumber: {
    ...typography.h3,
    color: colors.sage[600],
  },
  statLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.xs,
  },
  statDivider: {
    width: 1,
    height: 40,
    backgroundColor: colors.border.light,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  loadingContainer: {
    paddingVertical: spacing['4xl'],
    alignItems: 'center',
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
  classCard: {
    marginBottom: spacing.md,
    padding: spacing.md,
  },
  classHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  classInfo: {
    flexDirection: 'row',
    flex: 1,
  },
  timeContainer: {
    alignItems: 'center',
    marginRight: spacing.md,
    minWidth: 60,
  },
  classTime: {
    ...typography.h5,
    color: colors.text.primary,
  },
  classDuration: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  classDetails: {
    flex: 1,
  },
  className: {
    ...typography.bodySm,
    fontWeight: '600',
    color: colors.text.primary,
    marginBottom: spacing.xs,
  },
  classMetaRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  classMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  classMetaText: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  classActions: {
    alignItems: 'flex-end',
    gap: spacing.sm,
  },
  expandedSection: {
    marginTop: spacing.md,
  },
  divider: {
    height: 1,
    backgroundColor: colors.border.light,
    marginBottom: spacing.md,
  },
  sectionLabel: {
    ...typography.labelSm,
    color: colors.text.muted,
    marginBottom: spacing.sm,
  },
  studentRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: spacing.sm,
  },
  studentInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  studentName: {
    ...typography.bodySm,
    color: colors.text.primary,
  },
  attendanceButtons: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  attendanceBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1.5,
  },
  presentBtn: {
    borderColor: colors.success.main,
    backgroundColor: colors.success.light,
  },
  presentBtnActive: {
    backgroundColor: colors.success.main,
  },
  absentBtn: {
    borderColor: colors.error.main,
    backgroundColor: colors.error.light,
  },
  absentBtnActive: {
    backgroundColor: colors.error.main,
  },
  saveButton: {
    marginTop: spacing.md,
  },
  summaryRow: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  summaryItem: {
    alignItems: 'center',
  },
  summaryValue: {
    ...typography.h4,
    color: colors.sage[600],
  },
  summaryLabel: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  emptyCard: {
    padding: spacing.xl,
    alignItems: 'center',
  },
  emptyTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.text.muted,
    textAlign: 'center',
  },
  attendanceHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.sm,
  },
  bulkActions: {
    flexDirection: 'row',
    gap: spacing.sm,
  },
  bulkButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  bulkButtonText: {
    ...typography.bodyXs,
    color: colors.sage[600],
    fontWeight: '600',
  },
  bulkCancelButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  bulkCancelText: {
    ...typography.bodyXs,
    color: colors.error.main,
    fontWeight: '600',
  },
  bulkMarkActions: {
    flexDirection: 'row',
    gap: spacing.sm,
    marginBottom: spacing.md,
  },
  bulkMarkButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.sm,
    borderRadius: borderRadius.md,
  },
  bulkMarkPresent: {
    backgroundColor: colors.success.main,
  },
  bulkMarkAbsent: {
    backgroundColor: colors.error.main,
  },
  bulkMarkText: {
    ...typography.bodyXs,
    color: colors.text.inverse,
    fontWeight: '600',
  },
  studentRowSelected: {
    backgroundColor: colors.sage[50],
    borderRadius: borderRadius.md,
    paddingHorizontal: spacing.sm,
  },
  checkbox: {
    width: 20,
    height: 20,
    borderRadius: 4,
    borderWidth: 2,
    borderColor: colors.border.default,
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxSelected: {
    backgroundColor: colors.sage[500],
    borderColor: colors.sage[500],
  },
  selectButton: {
    paddingVertical: spacing.xs,
    paddingHorizontal: spacing.sm,
  },
  selectButtonText: {
    ...typography.bodyXs,
    color: colors.sage[600],
    fontWeight: '500',
  },
});

export default InstructorTodayScreen;
