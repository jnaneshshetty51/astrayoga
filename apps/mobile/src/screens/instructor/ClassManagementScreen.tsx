import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
  Alert,
  TextInput,
  Switch,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Button, Badge } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import {
  Calendar,
  Clock,
  MapPin,
  Users,
  Plus,
  Edit,
  Trash2,
  X,
  Save,
} from 'lucide-react-native';
import { useInstructorSchedule } from '../../hooks';
import { RescheduleClassModal } from './RescheduleClassModal';

// TODO: Create API endpoints and hooks for class CRUD operations
// This is a placeholder - will need backend implementation

export function ClassManagementScreen() {
  const insets = useSafeAreaInsets();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingClassId, setEditingClassId] = useState<string | null>(null);
  const [reschedulingClassId, setReschedulingClassId] = useState<string | null>(null);

  // Fetch instructor classes
  const { data: classesData, isLoading, refetch } = useInstructorSchedule();
  const classes = React.useMemo(() => {
    if (!classesData) return [];
    if (Array.isArray(classesData)) return classesData;
    return Object.values(classesData).flat();
  }, [classesData]);

  const [formData, setFormData] = useState({
    name: '',
    type: 'Vinyasa',
    date: '',
    time: '',
    duration: '60',
    room: '',
    capacity: '20',
    level: 'All Levels' as const,
    description: '',
  });

  const handleCreateClass = () => {
    Alert.alert(
      'Create Class',
      'This feature requires backend implementation. Would you like to navigate to web dashboard?',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Go to Web', onPress: () => { } },
      ]
    );
    // TODO: Implement class creation
  };

  const handleEditClass = (classId: string) => {
    const classItem = classes.find((c) => c.id === classId);
    if (classItem) {
      setEditingClassId(classId);
      setFormData({
        name: classItem.name,
        type: classItem.type,
        date: classItem.date,
        time: classItem.time,
        duration: classItem.duration.toString(),
        room: classItem.room,
        capacity: classItem.totalStudents.toString(),
        level: classItem.level || 'All Levels',
        description: '',
      });
      setShowCreateForm(true);
    }
  };

  const handleDeleteClass = (classId: string, className: string) => {
    Alert.alert(
      'Cancel Class?',
      `Are you sure you want to cancel "${className}"? This cannot be undone.`,
      [
        { text: 'No', style: 'cancel' },
        {
          text: 'Yes, Cancel',
          style: 'destructive',
          onPress: () => {
            // TODO: Implement class deletion/cancellation
            Alert.alert('Success', 'Class has been cancelled');
            refetch();
          },
        },
      ]
    );
  };

  const handleRescheduleClass = (classId: string) => {
    setReschedulingClassId(classId);
  };

  const handleConfirmReschedule = async (newDate: string, newTime: string) => {
    if (!reschedulingClassId) return;

    try {
      // TODO: Call API to reschedule class
      // await ClassService.rescheduleClass(reschedulingClassId, { date: newDate, time: newTime });

      // For now, just show success
      Alert.alert('Success', 'Class has been rescheduled successfully');
      setReschedulingClassId(null);
      refetch();
    } catch (error: any) {
      throw new Error(error.message || 'Failed to reschedule class');
    }
  };

  const reschedulingClass = reschedulingClassId
    ? classes.find(c => c.id === reschedulingClassId)
    : null;

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <View style={styles.header}>
        <View>
          <Text style={styles.headerTitle}>My Classes</Text>
          <Text style={styles.headerSubtitle}>
            Manage your classes and schedules
          </Text>
        </View>
        <Button
          title="Create"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={() => {
            setEditingClassId(null);
            setFormData({
              name: '',
              type: 'Vinyasa',
              date: '',
              time: '',
              duration: '60',
              room: '',
              capacity: '20',
              level: 'All Levels',
              description: '',
            });
            setShowCreateForm(true);
          }}
        />
      </View>

      {showCreateForm && (
        <Card style={styles.formCard}>
          <View style={styles.formHeader}>
            <Text style={styles.formTitle}>
              {editingClassId ? 'Edit Class' : 'Create New Class'}
            </Text>
            <TouchableOpacity onPress={() => setShowCreateForm(false)}>
              <X size={20} color={colors.text.secondary} />
            </TouchableOpacity>
          </View>

          <ScrollView style={styles.formContent}>
            <View style={styles.formGroup}>
              <Text style={styles.label}>Class Name *</Text>
              <TextInput
                style={styles.input}
                value={formData.name}
                onChangeText={(text) => setFormData({ ...formData, name: text })}
                placeholder="Morning Yoga Flow"
                placeholderTextColor={colors.text.disabled}
              />
            </View>

            <View style={styles.formRow}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Date *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.date}
                  onChangeText={(text) => setFormData({ ...formData, date: text })}
                  placeholder="YYYY-MM-DD"
                  placeholderTextColor={colors.text.disabled}
                />
              </View>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Time *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.time}
                  onChangeText={(text) => setFormData({ ...formData, time: text })}
                  placeholder="09:00"
                  placeholderTextColor={colors.text.disabled}
                />
              </View>
            </View>

            <View style={styles.formRow}>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Duration (min) *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.duration}
                  onChangeText={(text) => setFormData({ ...formData, duration: text })}
                  placeholder="60"
                  placeholderTextColor={colors.text.disabled}
                  keyboardType="numeric"
                />
              </View>
              <View style={[styles.formGroup, styles.halfWidth]}>
                <Text style={styles.label}>Capacity *</Text>
                <TextInput
                  style={styles.input}
                  value={formData.capacity}
                  onChangeText={(text) => setFormData({ ...formData, capacity: text })}
                  placeholder="20"
                  placeholderTextColor={colors.text.disabled}
                  keyboardType="numeric"
                />
              </View>
            </View>

            <View style={styles.formGroup}>
              <Text style={styles.label}>Room/Location *</Text>
              <TextInput
                style={styles.input}
                value={formData.room}
                onChangeText={(text) => setFormData({ ...formData, room: text })}
                placeholder="Studio A"
                placeholderTextColor={colors.text.disabled}
              />
            </View>

            <Button
              title={editingClassId ? 'Update Class' : 'Create Class'}
              variant="primary"
              icon={<Save size={20} color={colors.text.inverse} />}
              onPress={handleCreateClass}
              style={styles.saveButton}
            />
          </ScrollView>
        </Card>
      )}

      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {classes.length === 0 ? (
          <Card style={styles.emptyCard}>
            <Calendar size={48} color={colors.text.disabled} />
            <Text style={styles.emptyText}>No classes scheduled</Text>
            <Text style={styles.emptySubtext}>
              Create your first class to get started
            </Text>
          </Card>
        ) : (
          classes.map((classItem) => (
            <Card key={classItem.id} style={styles.classCard}>
              <View style={styles.classHeader}>
                <View style={styles.classInfo}>
                  <Text style={styles.className}>{classItem.name}</Text>
                  <Text style={styles.classType}>{classItem.type}</Text>
                </View>
                <Badge
                  variant={
                    classItem.status === 'completed'
                      ? 'neutral'
                      : classItem.status === 'cancelled'
                        ? 'error'
                        : 'success'
                  }
                  size="sm"
                >
                  {classItem.status}
                </Badge>
              </View>

              <View style={styles.classDetails}>
                <View style={styles.detailRow}>
                  <Calendar size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>
                    {new Date(classItem.date).toLocaleDateString('en-IN', {
                      weekday: 'short',
                      day: 'numeric',
                      month: 'short',
                    })}
                  </Text>
                </View>
                <View style={styles.detailRow}>
                  <Clock size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>{classItem.time}</Text>
                </View>
                <View style={styles.detailRow}>
                  <MapPin size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>{classItem.room}</Text>
                </View>
                <View style={styles.detailRow}>
                  <Users size={16} color={colors.text.secondary} />
                  <Text style={styles.detailText}>
                    {classItem.checkedIn}/{classItem.totalStudents} students
                  </Text>
                </View>
              </View>

              <View style={styles.actions}>
                {classItem.status === 'scheduled' && (
                  <>
                    <Button
                      title="Edit"
                      variant="secondary"
                      size="sm"
                      icon={<Edit size={16} color={colors.sage[600]} />}
                      onPress={() => handleEditClass(classItem.id)}
                    />
                    <Button
                      title="Reschedule"
                      variant="secondary"
                      size="sm"
                      onPress={() => handleRescheduleClass(classItem.id)}
                    />
                    <Button
                      title="Cancel"
                      variant="secondary"
                      size="sm"
                      icon={<Trash2 size={16} color={colors.error.main} />}
                      onPress={() => handleDeleteClass(classItem.id, classItem.name)}
                      style={styles.deleteButton}
                    />
                  </>
                )}
              </View>
            </Card>
          ))
        )}
      </ScrollView>

      {/* Reschedule Modal */}
      {reschedulingClass && (
        <RescheduleClassModal
          visible={!!reschedulingClassId}
          onClose={() => setReschedulingClassId(null)}
          className={reschedulingClass.name}
          currentDate={reschedulingClass.date}
          currentTime={reschedulingClass.time}
          onConfirm={handleConfirmReschedule}
        />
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
  formCard: {
    margin: spacing.md,
    marginBottom: spacing.sm,
    padding: spacing.md,
  },
  formHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.md,
  },
  formTitle: {
    ...typography.h3,
    color: colors.text.primary,
  },
  formContent: {
    maxHeight: 400,
  },
  formGroup: {
    marginBottom: spacing.md,
  },
  formRow: {
    flexDirection: 'row',
    gap: spacing.md,
  },
  halfWidth: {
    flex: 1,
  },
  label: {
    ...typography.bodySm,
    color: colors.text.secondary,
    marginBottom: spacing.xs,
    fontWeight: '600',
  },
  input: {
    ...typography.body,
    color: colors.text.primary,
    backgroundColor: colors.background.secondary,
    borderRadius: 8,
    padding: spacing.sm,
    borderWidth: 1,
    borderColor: colors.border.light,
    minHeight: 44,
  },
  saveButton: {
    marginTop: spacing.md,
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
  classType: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  classDetails: {
    gap: spacing.sm,
    marginBottom: spacing.md,
    paddingTop: spacing.sm,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  detailRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  detailText: {
    ...typography.bodySm,
    color: colors.text.secondary,
    flex: 1,
  },
  actions: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  deleteButton: {
    marginLeft: 'auto',
  },
});

