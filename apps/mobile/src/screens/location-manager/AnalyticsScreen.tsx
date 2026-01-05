import React from 'react';
import { View, Text, StyleSheet, ScrollView, Dimensions, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import { BarChart3, TrendingUp, Users, Activity, IndianRupee, Download, MapPin, Calendar as CalendarIcon } from 'lucide-react-native';
import { useReports } from '../../hooks/useAdmin';
import { useAdminLocationStats, useLocationProfile } from '../../hooks/useLocation';
import { DateRangePicker } from '../../components/ui/DateRangePicker';
import * as Haptics from 'expo-haptics';

const { width } = Dimensions.get('window');

export function LocationAnalyticsScreen() {
    const { generateReport } = useReports();
    const { data: stats, isLoading, refetch } = useAdminLocationStats();
    const { data: location } = useLocationProfile();
    const [dateRange, setDateRange] = React.useState<{ startDate: Date | null; endDate: Date | null }>({ startDate: null, endDate: null });

    const handleGenerateReport = async () => {
        Alert.alert(
            'Generate Report',
            'Select report type for this location',
            [
                { text: 'Revenue Report', onPress: () => showFormatSelection('revenue') },
                { text: 'Attendance Report', onPress: () => showFormatSelection('attendance') },
                { text: 'Client List', onPress: () => showFormatSelection('clients') },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    };

    const showFormatSelection = (reportType: 'revenue' | 'attendance' | 'inventory' | 'clients' | 'bookings' | 'payments') => {
        Alert.alert(
            'Select Format',
            'Choose your preferred format',
            [
                { text: 'PDF', onPress: () => exportReport(reportType, 'pdf') },
                { text: 'CSV', onPress: () => exportReport(reportType, 'csv') },
                { text: 'Excel', onPress: () => exportReport(reportType, 'xlsx') },
                { text: 'Cancel', style: 'cancel' }
            ]
        );
    };

    const exportReport = async (reportType: 'revenue' | 'attendance' | 'inventory' | 'clients' | 'bookings' | 'payments', format: 'pdf' | 'csv' | 'xlsx') => {
        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
        try {
            const result = await generateReport.mutateAsync({
                reportType,
                format,
                locationId: location?.id,
                startDate: dateRange.startDate || undefined,
                endDate: dateRange.endDate || undefined
            });
            Alert.alert('Success', `Report generated for ${location?.name || 'this location'}: ${result.name}. You can download it from the following link: ${result.url}`);
        } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to generate report');
        }
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <View>
                    <Text style={styles.title}>Location Analytics</Text>
                    {location && (
                        <View style={styles.locationTag}>
                            <MapPin size={12} color={colors.sage[600]} />
                            <Text style={styles.locationName}>{location.name}</Text>
                        </View>
                    )}
                </View>
                <Button
                    title="Export"
                    variant="ghost"
                    size="sm"
                    icon={<Download size={18} color={colors.sage[600]} />}
                    onPress={handleGenerateReport}
                    loading={generateReport.isPending}
                />
            </View>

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
                        <Text style={styles.kpiValue}>₹{(stats?.monthlyRevenue || 0).toLocaleString()}</Text>
                        <Text style={styles.kpiLabel}>Revenue</Text>
                        <Text style={[styles.kpiTrend, { color: colors.success.main }]}>Monthly</Text>
                    </Card>
                    <Card style={styles.kpiCard}>
                        <Activity size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>{stats?.attendanceRate || 0}%</Text>
                        <Text style={styles.kpiLabel}>Attendance</Text>
                        <Text style={[styles.kpiTrend, { color: colors.info.main }]}>Rate</Text>
                    </Card>
                </View>

                {/* Additional Stats */}
                <View style={styles.kpiGrid}>
                    <Card style={styles.kpiCard}>
                        <Users size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>{stats?.totalClients || 0}</Text>
                        <Text style={styles.kpiLabel}>Total Clients</Text>
                    </Card>
                    <Card style={styles.kpiCard}>
                        <TrendingUp size={20} color={colors.sage[600]} />
                        <Text style={styles.kpiValue}>{stats?.activeMemberships || 0}</Text>
                        <Text style={styles.kpiLabel}>Active Members</Text>
                    </Card>
                </View>

                {/* Occupancy Trend Placeholder */}
                <Card style={styles.chartCard}>
                    <View style={styles.chartHeader}>
                        <BarChart3 size={20} color={colors.sage[600]} />
                        <Text style={styles.chartTitle}>Daily Class Occupancy</Text>
                    </View>
                    <View style={styles.chartPlaceholder}>
                        <View style={styles.chartBarContainer}>
                            {[45, 62, 55, 80, 85, 70].map((h, i) => (
                                <View key={i} style={[styles.chartBar, { height: h }]} />
                            ))}
                        </View>
                        <View style={styles.chartLabels}>
                            {['M', 'T', 'W', 'T', 'F', 'S'].map((l, i) => (
                                <Text key={i} style={styles.chartLabel}>{l}</Text>
                            ))}
                        </View>
                    </View>
                </Card>

                {/* Information Callout */}
                <Card variant="outlined" style={styles.infoCard}>
                    <Text style={styles.infoTitle}>Detailed Reporting</Text>
                    <Text style={styles.infoText}>
                        Use the export feature to generate detailed attendance, revenue, and inventory reports specifically for this location.
                    </Text>
                </Card>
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
    locationTag: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: 4,
        marginTop: 4,
    },
    locationName: {
        ...typography.bodyXs,
        color: colors.text.secondary,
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
        marginBottom: spacing.md,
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
    infoCard: {
        padding: spacing.lg,
        backgroundColor: `${colors.sage[50]}50`,
    },
    infoTitle: {
        ...typography.h5,
        color: colors.sage[700],
        marginBottom: spacing.xs,
    },
    infoText: {
        ...typography.bodySm,
        color: colors.text.secondary,
        lineHeight: 18,
    },
});
