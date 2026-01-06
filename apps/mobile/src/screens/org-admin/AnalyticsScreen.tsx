import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Alert, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import { SimpleChart } from '../../components/ui/SimpleChart';
import { FeatureGate } from '../../components';
import { BarChart3, TrendingUp, Users, Activity, IndianRupee, Download, Calendar, DollarSign } from 'lucide-react-native';
import { useReports, useOrganizationStats } from '../../hooks';
import * as Haptics from 'expo-haptics';
import { DateRangePicker } from '../../components/ui/DateRangePicker';

const { width } = Dimensions.get('window');

export function OrgAdminAnalyticsScreen() {
    const { generateReport } = useReports();
    const { data: stats, isLoading } = useOrganizationStats();
    const [dateRange, setDateRange] = useState<{ startDate: Date | null; endDate: Date | null }>({ startDate: null, endDate: null });

    const handleGenerateReport = async () => {
        Alert.alert(
            'Generate Report',
            'Select report type',
            [
                { text: 'Revenue Report', onPress: () => showFormatSelection('revenue') },
                { text: 'Attendance Report', onPress: () => showFormatSelection('attendance') },
                { text: 'Client List', onPress: () => showFormatSelection('clients') },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    };

    const showFormatSelection = (reportType: any) => {
        Alert.alert(
            'Select Format',
            'Choose your preferred file format',
            [
                { text: 'PDF', onPress: () => exportReport(reportType, 'pdf') },
                { text: 'CSV', onPress: () => exportReport(reportType, 'csv') },
                { text: 'Excel', onPress: () => exportReport(reportType, 'xlsx') },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    };

    const exportReport = async (reportType: any, format: 'pdf' | 'csv' | 'xlsx') => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        try {
            const result = await generateReport.mutateAsync({
                reportType,
                format,
                startDate: dateRange.startDate || undefined,
                endDate: dateRange.endDate || undefined,
            });
            Alert.alert('Success', `Report generated: ${result.name}. You can download it from the following link: ${result.url}`);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to generate report');
        }
    };

    // Mock revenue data for chart - in production, fetch from API based on date range
    const revenueData = [
        { label: 'Mon', value: 45000 },
        { label: 'Tue', value: 52000 },
        { label: 'Wed', value: 48000 },
        { label: 'Thu', value: 61000 },
        { label: 'Fri', value: 55000 },
        { label: 'Sat', value: 68000 },
        { label: 'Sun', value: 72000 },
    ];

    const occupancyData = [
        { label: 'Mon', value: 65 },
        { label: 'Tue', value: 72 },
        { label: 'Wed', value: 60 },
        { label: 'Thu', value: 85 },
        { label: 'Fri', value: 90 },
        { label: 'Sat', value: 78 },
        { label: 'Sun', value: 88 },
    ];

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Analytics</Text>
                <FeatureGate
                  requiredStatus={['TRIAL_ACTIVE', 'ACTIVE_PAID']}
                  feature="analytics and reporting"
                  showUpgrade={true}
                >
                  <Button
                      title="Export"
                      variant="ghost"
                      size="sm"
                      icon={<Download size={18} color={colors.sage[600]} />}
                      onPress={handleGenerateReport}
                  />
                </FeatureGate>
            </View>

            <FeatureGate
              requiredStatus={['TRIAL_ACTIVE', 'ACTIVE_PAID']}
              feature="analytics dashboard"
              showUpgrade={true}
            >
              <ScrollView contentContainerStyle={styles.scrollContent}>
                {/* Date Range Picker */}
                <View style={styles.dateRangeContainer}>
                    <DateRangePicker
                        value={dateRange}
                        onChange={setDateRange}
                        placeholder="Select date range"
                    />
                </View>

                {/* Key KPIs */}
                <View style={styles.kpiGrid}>
                    <Card style={styles.kpiCard}>
                        <IndianRupee size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>
                            {stats ? `₹${(stats.monthlyRevenue / 100000).toFixed(1)}L` : '₹4.2L'}
                        </Text>
                        <Text style={styles.kpiLabel}>Revenue</Text>
                        <Text style={[styles.kpiTrend, { color: colors.success.main }]}>+15%</Text>
                    </Card>
                    <Card style={styles.kpiCard}>
                        <Users size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>
                            {stats ? stats.totalClients.toLocaleString() : '1.2K'}
                        </Text>
                        <Text style={styles.kpiLabel}>Total Clients</Text>
                        <Text style={[styles.kpiTrend, { color: colors.success.main }]}>+8%</Text>
                    </Card>
                    <Card style={styles.kpiCard}>
                        <Activity size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>
                            {stats ? stats.totalClasses.toString() : '75'}
                        </Text>
                        <Text style={styles.kpiLabel}>Total Classes</Text>
                        <Text style={[styles.kpiTrend, { color: colors.success.main }]}>+12%</Text>
                    </Card>
                </View>

                {/* Revenue Trend */}
                <Card style={styles.chartCard}>
                    <View style={styles.chartHeader}>
                        <DollarSign size={20} color={colors.sage[600]} />
                        <Text style={styles.chartTitle}>Weekly Revenue</Text>
                    </View>
                    <SimpleChart
                        data={revenueData}
                        type="bar"
                        showGrid
                    />
                </Card>

                {/* Occupancy Trend */}
                <Card style={styles.chartCard}>
                    <View style={styles.chartHeader}>
                        <Activity size={20} color={colors.sage[600]} />
                        <Text style={styles.chartTitle}>Class Occupancy (%)</Text>
                    </View>
                    <SimpleChart
                        data={occupancyData}
                        type="line"
                        showGrid
                    />
                </Card>

                {/* Popular Classes */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Popular Classes</Text>
                    {[
                        { name: 'Power Yoga', occupancy: '95%', bookings: 124 },
                        { name: 'Vinyasa Flow', occupancy: '88%', bookings: 110 },
                        { name: 'Morning Meditation', occupancy: '82%', bookings: 86 },
                    ].map((item, i) => (
                        <Card key={i} variant="outlined" style={styles.listCard}>
                            <View style={styles.listItem}>
                                <View style={{ flex: 1 }}>
                                    <Text style={styles.itemName}>{item.name}</Text>
                                    <Text style={styles.itemMeta}>{item.bookings} bookings</Text>
                                </View>
                                <View style={styles.itemValueContainer}>
                                    <Text style={styles.itemValue}>{item.occupancy}</Text>
                                    <Text style={styles.itemValueLabel}>Occupancy</Text>
                                </View>
                            </View>
                        </Card>
                    ))}
                </View>
              </ScrollView>
            </FeatureGate>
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
    dateRangeContainer: {
        marginBottom: spacing.lg,
    },
    kpiGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    kpiCard: {
        flex: 1,
        padding: spacing.lg,
        alignItems: 'center',
    },
    kpiValue: {
        ...typography.h3,
        color: colors.text.primary,
        marginTop: spacing.xs,
    },
    kpiLabel: {
        ...typography.labelSm,
        color: colors.text.secondary,
        marginTop: 2,
    },
    kpiTrend: {
        ...typography.bodyXs,
        fontWeight: '700',
        marginTop: spacing.xs,
    },
    chartCard: {
        padding: spacing.lg,
        marginBottom: spacing.lg,
    },
    chartHeader: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.sm,
        marginBottom: spacing.xl,
    },
    chartTitle: {
        ...typography.h5,
        color: colors.text.primary,
    },
    chartPlaceholder: {
        height: 150,
        justifyContent: 'flex-end',
    },
    chartBarContainer: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        justifyContent: 'space-between',
        height: 100,
        paddingHorizontal: spacing.md,
    },
    chartBar: {
        width: 24,
        backgroundColor: colors.sage[500],
        borderRadius: borderRadius.sm,
    },
    chartLabels: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: spacing.md,
        paddingHorizontal: spacing.md,
    },
    chartLabel: {
        ...typography.labelSm,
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
    listCard: {
        marginBottom: spacing.sm,
        padding: spacing.md,
    },
    listItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
    },
    itemName: {
        ...typography.body,
        fontWeight: '600',
        color: colors.text.primary,
    },
    itemMeta: {
        ...typography.bodySm,
        color: colors.text.secondary,
    },
    itemValueContainer: {
        alignItems: 'flex-end',
    },
    itemValue: {
        ...typography.h3,
        color: colors.sage[600],
    },
    itemValueLabel: {
        ...typography.bodyXs,
        color: colors.text.secondary,
    },
});
