import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import { FeatureGate } from '../../components';
import { Search, Filter, IndianRupee, Download, ChevronRight } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useFinance } from '../../hooks/useFinance';
import { Transaction } from '../../api/services/finance';
import { useFocusEffect } from '@react-navigation/native';

export function TransactionsScreen() {
    const [searchQuery, setSearchQuery] = useState('');
    const { getTransactions, isLoading } = useFinance();
    const [transactions, setTransactions] = useState<Transaction[]>([]);

    const fetchTransactions = React.useCallback(async () => {
        try {
            const data = await getTransactions();
            setTransactions(data);
        } catch (error) {
            console.error('Error fetching transactions:', error);
        }
    }, [getTransactions]);

    useFocusEffect(
        React.useCallback(() => {
            fetchTransactions();
        }, [fetchTransactions])
    );

    const filteredTransactions = transactions.filter(tx =>
        tx.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        tx.transactionId.toLowerCase().includes(searchQuery.toLowerCase())
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Transactions</Text>
                <FeatureGate
                  requiredStatus={['TRIAL_ACTIVE', 'ACTIVE_PAID']}
                  feature="exporting transactions"
                  showUpgrade={true}
                >
                  <TouchableOpacity onPress={() => Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light)}>
                      <Download size={20} color={colors.sage[600]} />
                  </TouchableOpacity>
                </FeatureGate>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={20} color={colors.text.muted} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder="Search by user or transaction ID"
                        value={searchQuery}
                        onChangeText={setSearchQuery}
                        placeholderTextColor={colors.text.muted}
                    />
                </View>
                <TouchableOpacity style={styles.filterButton}>
                    <Filter size={20} color={colors.text.primary} />
                </TouchableOpacity>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {filteredTransactions.map((tx) => (
                    <Card key={tx.id} variant="outlined" style={styles.card}>
                        <View style={styles.cardHeader}>
                            <View>
                                <Text style={styles.userName}>{tx.description}</Text>
                                <Text style={styles.txDate}>{new Date(tx.createdAt).toLocaleDateString()} • {tx.paymentMethod}</Text>
                            </View>
                            <Text style={styles.amount}>₹{tx.amount.toLocaleString()}</Text>
                        </View>
                        <View style={styles.cardFooter}>
                            <Badge label={tx.type} variant="sage" size="sm" />
                            <Badge
                                label={tx.status.toUpperCase()}
                                variant={tx.status === 'completed' ? 'success' : tx.status === 'failed' ? 'error' : 'warning'}
                                size="sm"
                            />
                        </View>
                    </Card>
                ))}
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
    searchContainer: {
        flexDirection: 'row',
        padding: spacing.md,
        gap: spacing.sm,
        backgroundColor: colors.background.secondary,
    },
    searchBar: {
        flex: 1,
        flexDirection: 'row',
        alignItems: 'center',
        backgroundColor: colors.background.primary,
        borderRadius: borderRadius.md,
        paddingHorizontal: spacing.md,
        borderWidth: 1,
        borderColor: colors.border.light,
    },
    searchInput: {
        flex: 1,
        paddingVertical: spacing.sm,
        marginLeft: spacing.sm,
        ...typography.body,
        color: colors.text.primary,
    },
    filterButton: {
        width: 44,
        height: 44,
        borderRadius: borderRadius.md,
        backgroundColor: colors.background.primary,
        justifyContent: 'center',
        alignItems: 'center',
        borderWidth: 1,
        borderColor: colors.border.light,
    },
    scrollContent: {
        padding: spacing.md,
    },
    card: {
        marginBottom: spacing.md,
        padding: spacing.md,
    },
    cardHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.md,
    },
    userName: {
        ...typography.body,
        fontWeight: '600',
        color: colors.text.primary,
    },
    txDate: {
        ...typography.bodySm,
        color: colors.text.muted,
    },
    amount: {
        ...typography.body,
        fontWeight: '700',
        color: colors.text.primary,
    },
    cardFooter: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
});
