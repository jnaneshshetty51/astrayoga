import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import { CheckCircle2, AlertCircle, RefreshCcw } from 'lucide-react-native';
import { useFinance } from '../../hooks/useFinance';
import { Alert } from 'react-native';

export function ReconciliationScreen() {
    const { syncReconciliation, isLoading } = useFinance();

    const handleSync = async () => {
        try {
            const result = await syncReconciliation();
            Alert.alert('Success', result.message);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to sync');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Reconciliation</Text>
                <Button
                    title={isLoading ? "Syncing..." : "Sync Now"}
                    variant="outline"
                    size="sm"
                    icon={<RefreshCcw size={16} color={colors.sage[600]} />}
                    onPress={handleSync}
                    disabled={isLoading}
                />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                <Card style={styles.summaryCard}>
                    <Text style={styles.summaryLabel}>Sync Status</Text>
                    <View style={styles.statusRow}>
                        <CheckCircle2 size={24} color={colors.success.main} />
                        <Text style={styles.statusText}>Backend & Razorpay are in sync</Text>
                    </View>
                    <Text style={styles.lastSync}>Last sync: 15 minutes ago</Text>
                </Card>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Issues Needing Attention</Text>
                    <View style={styles.emptyState}>
                        <CheckCircle2 size={48} color={colors.success.light} />
                        <Text style={styles.emptyText}>No discrepancies found</Text>
                    </View>
                </View>

                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Recent Sync Logs</Text>
                    {[1, 2, 3].map((i) => (
                        <View key={i} style={styles.logItem}>
                            <View>
                                <Text style={styles.logTitle}>Automated Reconciliation</Text>
                                <Text style={styles.logTime}>Oct 24, 2023 • 10:00 AM</Text>
                            </View>
                            <Text style={styles.logStatus}>Success</Text>
                        </View>
                    ))}
                </View>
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
        alignItems: 'center',
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    title: {
        ...typography.h4,
        color: colors.text.primary,
    },
    scrollContent: {
        padding: spacing.md,
    },
    summaryCard: {
        padding: spacing.lg,
        marginBottom: spacing.xl,
        backgroundColor: colors.sage[50],
    },
    summaryLabel: {
        ...typography.labelSm,
        color: colors.text.muted,
        marginBottom: spacing.sm,
    },
    statusRow: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.sm,
    },
    statusText: {
        ...typography.h5,
        color: colors.text.primary,
        fontWeight: '600',
    },
    lastSync: {
        ...typography.bodyXs,
        color: colors.text.muted,
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        ...typography.h5,
        color: colors.text.primary,
        marginBottom: spacing.md,
    },
    emptyState: {
        alignItems: 'center',
        padding: spacing['2xl'],
        backgroundColor: colors.background.secondary,
        borderRadius: borderRadius.lg,
        borderWidth: 1,
        borderColor: colors.border.light,
        borderStyle: 'dashed',
    },
    emptyText: {
        ...typography.body,
        color: colors.text.muted,
        marginTop: spacing.sm,
    },
    logItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    logTitle: {
        ...typography.body,
        fontWeight: '600',
        color: colors.text.primary,
    },
    logTime: {
        ...typography.bodySm,
        color: colors.text.muted,
    },
    logStatus: {
        ...typography.labelSm,
        color: colors.success.main,
        fontWeight: '600',
    },
});
