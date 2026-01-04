import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import {
    IndianRupee,
    TrendingUp,
    TrendingDown,
    Clock,
    ChevronRight,
    Receipt,
    RotateCcw,
    BarChart3
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useNavigation } from '@react-navigation/native';
import { useFinance } from '../../hooks/useFinance';
import { Transaction } from '../../api/services/finance';
import { useFocusEffect } from '@react-navigation/native';

export function FinanceDashboardScreen() {
    const navigation = useNavigation<any>();
    const { getStats, getTransactions, isLoading } = useFinance();
    const [dashboardStats, setDashboardStats] = React.useState<any[]>([]);
    const [transactions, setTransactions] = React.useState<Transaction[]>([]);

    const fetchData = React.useCallback(async () => {
        try {
            const [statsData, txData] = await Promise.all([
                getStats(),
                getTransactions({ limit: 5 })
            ]);

            setDashboardStats([
                {
                    label: 'Monthly Revenue',
                    value: `₹${statsData.monthlyRevenue.toLocaleString()}`,
                    change: `+${statsData.revenueGrowth}%`,
                    trend: 'up',
                    icon: IndianRupee,
                    color: colors.success.main,
                },
                {
                    label: 'Pending Payouts',
                    value: `₹${statsData.pendingPayouts.toLocaleString()}`,
                    change: 'Processing',
                    trend: 'neutral',
                    icon: Clock,
                    color: colors.warning.main,
                },
                {
                    label: 'Active Subs',
                    value: statsData.activeSubscriptions.toString(),
                    change: 'Total active',
                    trend: 'up',
                    icon: BarChart3,
                    color: colors.sage[600],
                },
            ]);
            setTransactions(txData);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    }, [getStats, getTransactions]);

    useFocusEffect(
        React.useCallback(() => {
            fetchData();
        }, [fetchData])
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <ScrollView contentContainerStyle={styles.scrollContent}>
                <View style={styles.header}>
                    <Text style={styles.greeting}>Finance Overview</Text>
                    <Text style={styles.subtitle}>Track your studio's financial health</Text>
                </View>

                {/* Stats Grid */}
                <View style={styles.statsGrid}>
                    {dashboardStats.map((stat, index) => (
                        <Card key={index} style={styles.statCard}>
                            <View style={[styles.iconContainer, { backgroundColor: stat.color + '15' }]}>
                                <stat.icon size={20} color={stat.color} />
                            </View>
                            <Text style={styles.statValue}>{stat.value}</Text>
                            <Text style={styles.statLabel}>{stat.label}</Text>
                            <Text style={[
                                styles.statChange,
                                { color: stat.trend === 'up' ? colors.success.main : stat.trend === 'down' ? colors.error.main : colors.warning.main }
                            ]}>
                                {stat.change}
                            </Text>
                        </Card>
                    ))}
                </View>

                {/* Quick Actions */}
                <View style={styles.section}>
                    <Text style={styles.sectionTitle}>Quick Actions</Text>
                    <View style={styles.actionGrid}>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => navigation.navigate('Transactions')}
                        >
                            <Receipt size={24} color={colors.sage[600]} />
                            <Text style={styles.actionText}>Transactions</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => navigation.navigate('Refunds')}
                        >
                            <RotateCcw size={24} color={colors.sage[600]} />
                            <Text style={styles.actionText}>Refunds</Text>
                        </TouchableOpacity>
                        <TouchableOpacity
                            style={styles.actionButton}
                            onPress={() => navigation.navigate('Reports')}
                        >
                            <BarChart3 size={24} color={colors.sage[600]} />
                            <Text style={styles.actionText}>Reports</Text>
                        </TouchableOpacity>
                    </View>
                </View>

                {/* Recent Transactions */}
                <View style={styles.section}>
                    <View style={styles.sectionHeader}>
                        <Text style={styles.sectionTitle}>Recent Transactions</Text>
                        <TouchableOpacity onPress={() => navigation.navigate('Transactions')}>
                            <Text style={styles.viewAll}>View All</Text>
                        </TouchableOpacity>
                    </View>
                    {transactions.map((tx) => (
                        <TouchableOpacity key={tx.id} style={styles.txItem}>
                            <View style={styles.txInfo}>
                                <Text style={styles.txUser}>{tx.description}</Text>
                                <Text style={styles.txMeta}>{tx.type} • {new Date(tx.createdAt).toLocaleDateString()}</Text>
                            </View>
                            <View style={styles.txAmountContainer}>
                                <Text style={styles.txAmount}>₹{tx.amount.toLocaleString()}</Text>
                                <Badge
                                    label={tx.status}
                                    variant={tx.status === 'completed' ? 'success' : tx.status === 'failed' ? 'error' : 'warning'}
                                    size="sm"
                                />
                            </View>
                        </TouchableOpacity>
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
    scrollContent: {
        padding: spacing.lg,
    },
    header: {
        marginBottom: spacing.xl,
    },
    greeting: {
        ...typography.h3,
        color: colors.text.primary,
    },
    subtitle: {
        ...typography.body,
        color: colors.text.muted,
    },
    statsGrid: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
        marginBottom: spacing.xl,
    },
    statCard: {
        flex: 1,
        minWidth: '45%',
        padding: spacing.lg,
    },
    iconContainer: {
        width: 40,
        height: 40,
        borderRadius: borderRadius.md,
        justifyContent: 'center',
        alignItems: 'center',
        marginBottom: spacing.sm,
    },
    statValue: {
        ...typography.h4,
        color: colors.text.primary,
        marginBottom: spacing.xs / 2,
    },
    statLabel: {
        ...typography.bodySm,
        color: colors.text.muted,
        marginBottom: spacing.xs,
    },
    statChange: {
        ...typography.labelSm,
        fontWeight: '600',
    },
    section: {
        marginBottom: spacing.xl,
    },
    sectionHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: spacing.md,
    },
    sectionTitle: {
        ...typography.h5,
        color: colors.text.primary,
        marginBottom: spacing.md,
    },
    viewAll: {
        ...typography.bodySm,
        color: colors.sage[600],
        fontWeight: '600',
    },
    actionGrid: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    actionButton: {
        flex: 1,
        backgroundColor: colors.background.secondary,
        padding: spacing.lg,
        borderRadius: borderRadius.lg,
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border.light,
    },
    actionText: {
        ...typography.labelSm,
        color: colors.text.primary,
        marginTop: spacing.sm,
    },
    txItem: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    txInfo: {
        flex: 1,
    },
    txUser: {
        ...typography.body,
        fontWeight: '600',
        color: colors.text.primary,
    },
    txMeta: {
        ...typography.bodySm,
        color: colors.text.muted,
    },
    txAmountContainer: {
        alignItems: 'flex-end',
    },
    txAmount: {
        ...typography.body,
        fontWeight: '700',
        color: colors.text.primary,
        marginBottom: spacing.xs / 2,
    },
});
