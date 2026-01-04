import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card } from '../../components/ui';
import { BarChart3, PieChart, TrendingUp, Calendar } from 'lucide-react-native';
import { useFinance } from '../../hooks/useFinance';
import { FinanceReport } from '../../api/services/finance';
import { useFocusEffect } from '@react-navigation/native';

const { width } = Dimensions.get('window');

export function ReportsScreen() {
    const { getReports, isLoading } = useFinance();
    const [reports, setReports] = React.useState<FinanceReport[]>([]);

    const fetchReports = React.useCallback(async () => {
        try {
            const data = await getReports('6m');
            setReports(data);
        } catch (error) {
            console.error('Error fetching reports:', error);
        }
    }, [getReports]);

    useFocusEffect(
        React.useCallback(() => {
            fetchReports();
        }, [fetchReports])
    );

    const maxRevenue = Math.max(...reports.map(r => r.revenue), 1);
    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Financial Reports</Text>
                <TrendingUp size={24} color={colors.sage[600]} />
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Revenue Trend */}
                <Card style={styles.reportCard}>
                    <View style={styles.reportHeader}>
                        <BarChart3 size={20} color={colors.sage[600]} />
                        <Text style={styles.reportTitle}>Revenue Trend (Last 6 Months)</Text>
                    </View>
                    <View style={styles.chartPlaceholder}>
                        {/* Mock Chart Visualization */}
                        <View style={styles.chartBarContainer}>
                            {reports.map((report, i) => (
                                <View key={i} style={[styles.chartBar, { height: (report.revenue / maxRevenue) * 120 }]} />
                            ))}
                        </View>
                        <View style={styles.chartLabels}>
                            {reports.map((report) => (
                                <Text key={report.period} style={styles.chartLabel}>{report.period}</Text>
                            ))}
                        </View>
                    </View>
                </Card>

                {/* Categories Breakdown */}
                <Card style={styles.reportCard}>
                    <View style={styles.reportHeader}>
                        <PieChart size={20} color={colors.sage[600]} />
                        <Text style={styles.reportTitle}>Revenue by Category</Text>
                    </View>
                    <View style={styles.breakdownList}>
                        <View style={styles.breakdownItem}>
                            <View style={[styles.dot, { backgroundColor: colors.sage[500] }]} />
                            <Text style={styles.breakdownLabel}>Memberships</Text>
                            <Text style={styles.breakdownValue}>75%</Text>
                        </View>
                        <View style={styles.breakdownItem}>
                            <View style={[styles.dot, { backgroundColor: colors.warning.main }]} />
                            <Text style={styles.breakdownLabel}>Drop-in Classes</Text>
                            <Text style={styles.breakdownValue}>15%</Text>
                        </View>
                        <View style={styles.breakdownItem}>
                            <View style={[styles.dot, { backgroundColor: colors.info.main }]} />
                            <Text style={styles.breakdownLabel}>Workshops</Text>
                            <Text style={styles.breakdownValue}>10%</Text>
                        </View>
                    </View>
                </Card>

                {/* Summary Stats */}
                <View style={styles.statsGrid}>
                    <Card style={styles.statCard}>
                        <Text style={styles.statTitle}>Avg. Ticket Size</Text>
                        <Text style={styles.statValue}>₹1,850</Text>
                    </Card>
                    <Card style={styles.statCard}>
                        <Text style={styles.statTitle}>Retention Rate</Text>
                        <Text style={styles.statValue}>82%</Text>
                    </Card>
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
    reportCard: {
        marginBottom: spacing.lg,
        padding: spacing.lg,
    },
    reportHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    reportTitle: {
        ...typography.h5,
        color: colors.text.primary,
    },
    chartPlaceholder: {
        height: 180,
        justifyContent: 'flex-end',
    },
    chartBarContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 120,
        paddingHorizontal: spacing.sm,
    },
    chartBar: {
        width: 30,
        backgroundColor: colors.sage[500],
        borderRadius: borderRadius.sm,
    },
    chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.md,
    },
    chartLabel: {
        ...typography.labelSm,
        color: colors.text.muted,
    },
    breakdownList: {
        gap: spacing.md,
    },
    breakdownItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
    },
    dot: {
        width: 10,
        height: 10,
        borderRadius: 5,
    },
    breakdownLabel: {
        ...typography.body,
        flex: 1,
        color: colors.text.primary,
    },
    breakdownValue: {
        ...typography.body,
        fontWeight: '700',
        color: colors.text.primary,
    },
    statsGrid: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    statCard: {
        flex: 1,
        padding: spacing.lg,
        alignItems: 'center',
    },
    statTitle: {
        ...typography.labelSm,
        color: colors.text.muted,
        marginBottom: spacing.xs,
    },
    statValue: {
        ...typography.h4,
        color: colors.text.primary,
    },
});
