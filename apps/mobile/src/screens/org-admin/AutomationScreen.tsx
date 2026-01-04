import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Switch,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import {
  Zap,
  Plus,
  Play,
  Pause,
  Trash2,
  Edit,
  Calendar,
  Users,
  RefreshCcw,
  AlertTriangle,
  Mail,
  MessageSquare,
  Bell,
  Clock,
  CheckCircle,
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';

interface AutomationRule {
  id: string;
  name: string;
  description: string;
  trigger: string;
  action: string;
  status: 'active' | 'paused';
  executions: number;
  lastExecuted?: string;
}

// Mock automation rules - in production, fetch from API
const mockRules: AutomationRule[] = [
  {
    id: '1',
    name: 'Renewal Reminder - 7 Days',
    description: 'Send WhatsApp reminder when membership expires in 7 days',
    trigger: 'membership_expires_7d',
    action: 'whatsapp',
    status: 'active',
    executions: 45,
    lastExecuted: '2023-10-25T10:00:00Z',
  },
  {
    id: '2',
    name: 'Class Reminder - 24h',
    description: 'Send push notification when class starts in 24 hours',
    trigger: 'class_reminder_24h',
    action: 'push',
    status: 'active',
    executions: 120,
    lastExecuted: '2023-10-25T09:00:00Z',
  },
  {
    id: '3',
    name: 'Missed Class Follow-up',
    description: 'Send email when client is marked absent',
    trigger: 'client_absent',
    action: 'email',
    status: 'paused',
    executions: 23,
    lastExecuted: '2023-10-24T15:30:00Z',
  },
  {
    id: '4',
    name: 'Inactive Client Nudge',
    description: 'Send WhatsApp when no attendance for 14 days',
    trigger: 'no_attendance_14d',
    action: 'whatsapp',
    status: 'active',
    executions: 12,
    lastExecuted: '2023-10-23T11:00:00Z',
  },
];

const triggerIcons: Record<string, any> = {
  membership_expires_7d: RefreshCcw,
  membership_expires_3d: RefreshCcw,
  membership_expires_1d: RefreshCcw,
  class_reminder_24h: Calendar,
  class_reminder_2h: Calendar,
  client_absent: Users,
  no_attendance_14d: Clock,
  no_attendance_30d: Clock,
  payment_overdue_3d: AlertTriangle,
  payment_overdue_7d: AlertTriangle,
  trial_ends_soon: CheckCircle,
};

const actionIcons: Record<string, any> = {
  whatsapp: MessageSquare,
  email: Mail,
  push: Bell,
  sms: MessageSquare,
};

const triggerLabels: Record<string, string> = {
  membership_expires_7d: 'Membership expires in 7 days',
  membership_expires_3d: 'Membership expires in 3 days',
  membership_expires_1d: 'Membership expires in 1 day',
  class_reminder_24h: 'Class starts in 24 hours',
  class_reminder_2h: 'Class starts in 2 hours',
  client_absent: 'Client marked absent',
  no_attendance_14d: 'No attendance for 14 days',
  no_attendance_30d: 'No attendance for 30 days',
  payment_overdue_3d: 'Payment overdue 3 days',
  payment_overdue_7d: 'Payment overdue 7 days',
  trial_ends_soon: 'Trial period ends soon',
};

const actionLabels: Record<string, string> = {
  whatsapp: 'WhatsApp',
  email: 'Email',
  push: 'Push Notification',
  sms: 'SMS',
};

export function OrgAdminAutomationScreen() {
  const [rules, setRules] = useState<AutomationRule[]>(mockRules);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredRules = rules.filter((rule) =>
    searchQuery
      ? rule.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      rule.description.toLowerCase().includes(searchQuery.toLowerCase())
      : true
  );

  const activeRules = filteredRules.filter((r) => r.status === 'active');
  const pausedRules = filteredRules.filter((r) => r.status === 'paused');

  const handleToggleStatus = (ruleId: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setRules((prevRules) =>
      prevRules.map((rule) =>
        rule.id === ruleId
          ? { ...rule, status: rule.status === 'active' ? 'paused' : 'active' }
          : rule
      )
    );
  };

  const handleDeleteRule = (ruleId: string, ruleName: string) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
    Alert.alert(
      'Delete Automation',
      `Are you sure you want to delete "${ruleName}"? This action cannot be undone.`,
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Delete',
          style: 'destructive',
          onPress: () => {
            setRules((prevRules) => prevRules.filter((rule) => rule.id !== ruleId));
            Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
            // TODO: Call API to delete rule
          },
        },
      ]
    );
  };

  const handleCreateRule = () => {
    // TODO: Navigate to create automation screen
    Alert.alert('Create Automation', 'This will open the automation builder');
  };

  const renderRule = (rule: AutomationRule) => {
    const TriggerIcon = triggerIcons[rule.trigger] || Clock;
    const ActionIcon = actionIcons[rule.action] || MessageSquare;

    return (
      <Card key={rule.id} variant="outlined" style={styles.ruleCard}>
        <View style={styles.ruleHeader}>
          <View style={styles.ruleIconContainer}>
            <Zap size={20} color={colors.sage[600]} />
          </View>
          <View style={styles.ruleTitleContainer}>
            <Text style={styles.ruleName}>{rule.name}</Text>
            <Badge
              label={rule.status === 'active' ? 'Active' : 'Paused'}
              variant={rule.status === 'active' ? 'success' : 'neutral'}
              size="sm"
            />
          </View>
        </View>

        <Text style={styles.ruleDescription}>{rule.description}</Text>

        <View style={styles.ruleDetails}>
          <View style={styles.ruleDetail}>
            <TriggerIcon size={14} color={colors.text.muted} />
            <Text style={styles.ruleDetailText}>{triggerLabels[rule.trigger] || rule.trigger}</Text>
          </View>
          <View style={styles.ruleDetail}>
            <ActionIcon size={14} color={colors.text.muted} />
            <Text style={styles.ruleDetailText}>{actionLabels[rule.action] || rule.action}</Text>
          </View>
        </View>

        <View style={styles.ruleStats}>
          <View style={styles.stat}>
            <Text style={styles.statValue}>{rule.executions}</Text>
            <Text style={styles.statLabel}>Executions</Text>
          </View>
          {rule.lastExecuted && (
            <View style={styles.stat}>
              <Text style={styles.statValue}>
                {new Date(rule.lastExecuted).toLocaleDateString('en-IN', {
                  month: 'short',
                  day: 'numeric',
                })}
              </Text>
              <Text style={styles.statLabel}>Last Run</Text>
            </View>
          )}
        </View>

        <View style={styles.ruleActions}>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleToggleStatus(rule.id)}
          >
            {rule.status === 'active' ? (
              <>
                <Pause size={16} color={colors.warning.main} />
                <Text style={[styles.actionButtonText, { color: colors.warning.main }]}>
                  Pause
                </Text>
              </>
            ) : (
              <>
                <Play size={16} color={colors.success.main} />
                <Text style={[styles.actionButtonText, { color: colors.success.main }]}>
                  Activate
                </Text>
              </>
            )}
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => {
              // TODO: Navigate to edit screen
              Alert.alert('Edit Automation', 'This will open the automation editor');
            }}
          >
            <Edit size={16} color={colors.text.secondary} />
            <Text style={[styles.actionButtonText, { color: colors.text.secondary }]}>
              Edit
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.actionButton}
            onPress={() => handleDeleteRule(rule.id, rule.name)}
          >
            <Trash2 size={16} color={colors.error.main} />
            <Text style={[styles.actionButtonText, { color: colors.error.main }]}>
              Delete
            </Text>
          </TouchableOpacity>
        </View>
      </Card>
    );
  };

  return (
    <SafeAreaView style={styles.container} edges={['top']}>
      <View style={styles.header}>
        <View>
          <Text style={styles.title}>Automation</Text>
          <Text style={styles.subtitle}>
            {activeRules.length} active • {pausedRules.length} paused
          </Text>
        </View>
        <Button
          title="Create"
          variant="primary"
          size="sm"
          icon={<Plus size={20} color={colors.text.inverse} />}
          onPress={handleCreateRule}
        />
      </View>

      <ScrollView contentContainerStyle={styles.scrollContent}>
        {/* Stats Cards */}
        <View style={styles.statsGrid}>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{rules.length}</Text>
            <Text style={styles.statLabel}>Total Rules</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>{activeRules.length}</Text>
            <Text style={styles.statLabel}>Active</Text>
          </Card>
          <Card style={styles.statCard}>
            <Text style={styles.statValue}>
              {rules.reduce((sum, r) => sum + r.executions, 0)}
            </Text>
            <Text style={styles.statLabel}>Total Executions</Text>
          </Card>
        </View>

        {/* Active Rules */}
        {activeRules.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Active Rules</Text>
            {activeRules.map(renderRule)}
          </View>
        )}

        {/* Paused Rules */}
        {pausedRules.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Paused Rules</Text>
            {pausedRules.map(renderRule)}
          </View>
        )}

        {/* Empty State */}
        {filteredRules.length === 0 && (
          <Card style={styles.emptyCard}>
            <Zap size={48} color={colors.text.muted} style={styles.emptyIcon} />
            <Text style={styles.emptyTitle}>No automation rules</Text>
            <Text style={styles.emptySubtitle}>
              Create your first automation to streamline workflows
            </Text>
            <Button
              title="Create Automation"
              variant="primary"
              onPress={handleCreateRule}
              style={styles.emptyButton}
            />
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
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: spacing.lg,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  title: {
    ...typography.h4,
    color: colors.text.primary,
    marginBottom: spacing.xs / 2,
  },
  subtitle: {
    ...typography.bodySm,
    color: colors.text.secondary,
  },
  scrollContent: {
    padding: spacing.md,
  },
  statsGrid: {
    flexDirection: 'row',
    gap: spacing.md,
    marginBottom: spacing.lg,
  },
  statCard: {
    flex: 1,
    padding: spacing.md,
    alignItems: 'center',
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
  section: {
    marginBottom: spacing.xl,
  },
  sectionTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.md,
  },
  ruleCard: {
    padding: spacing.md,
    marginBottom: spacing.md,
  },
  ruleHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: spacing.sm,
  },
  ruleIconContainer: {
    width: 32,
    height: 32,
    borderRadius: borderRadius.md,
    backgroundColor: `${colors.sage[600]}20`,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: spacing.sm,
  },
  ruleTitleContainer: {
    flex: 1,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
  },
  ruleName: {
    ...typography.h5,
    color: colors.text.primary,
    flex: 1,
    marginRight: spacing.sm,
  },
  ruleDescription: {
    ...typography.body,
    color: colors.text.secondary,
    marginBottom: spacing.md,
  },
  ruleDetails: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: spacing.md,
    marginBottom: spacing.md,
    paddingBottom: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.border.light,
  },
  ruleDetail: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
  },
  ruleDetailText: {
    ...typography.bodySm,
    color: colors.text.muted,
  },
  ruleStats: {
    flexDirection: 'row',
    gap: spacing.lg,
    marginBottom: spacing.md,
  },
  stat: {
    alignItems: 'flex-start',
  },
  ruleActions: {
    flexDirection: 'row',
    gap: spacing.md,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  actionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.xs,
    paddingVertical: spacing.xs,
  },
  actionButtonText: {
    ...typography.bodySm,
    fontWeight: '500',
  },
  emptyCard: {
    padding: spacing.xl * 2,
    alignItems: 'center',
  },
  emptyIcon: {
    marginBottom: spacing.lg,
  },
  emptyTitle: {
    ...typography.h5,
    color: colors.text.primary,
    marginBottom: spacing.sm,
  },
  emptySubtitle: {
    ...typography.body,
    color: colors.text.secondary,
    textAlign: 'center',
    marginBottom: spacing.lg,
  },
  emptyButton: {
    marginTop: spacing.md,
  },
});

