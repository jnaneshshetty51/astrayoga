import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Button } from '../../components/ui';
import { FileText, Download, Eye, Search } from 'lucide-react-native';
import { useFinance } from '../../hooks/useFinance';
import { Invoice } from '../../api/services/finance';
import { useFocusEffect } from '@react-navigation/native';

export function InvoicesScreen() {
    const { getInvoices, isLoading } = useFinance();
    const [invoices, setInvoices] = React.useState<Invoice[]>([]);

    const fetchInvoices = React.useCallback(async () => {
        try {
            const data = await getInvoices();
            setInvoices(data);
        } catch (error) {
            console.error('Error fetching invoices:', error);
        }
    }, [getInvoices]);

    useFocusEffect(
        React.useCallback(() => {
            fetchInvoices();
        }, [fetchInvoices])
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>Invoices & Receipts</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {invoices.map((inv) => (
                    <Card key={inv.id} variant="outlined" style={styles.invoiceCard}>
                        <View style={styles.invoiceInfo}>
                            <View style={styles.iconBox}>
                                <FileText size={24} color={colors.sage[600]} />
                            </View>
                            <View style={styles.details}>
                                <Text style={styles.invoiceId}>{inv.invoiceNumber}</Text>
                                <Text style={styles.userName}>{inv.clientName}</Text>
                                <Text style={styles.meta}>{new Date(inv.createdAt).toLocaleDateString()} • ₹{inv.amount.toLocaleString()}</Text>
                            </View>
                        </View>
                        <View style={styles.actions}>
                            <TouchableOpacity style={styles.actionIcon}>
                                <Eye size={20} color={colors.text.secondary} />
                            </TouchableOpacity>
                            <TouchableOpacity style={styles.actionIcon}>
                                <Download size={20} color={colors.sage[600]} />
                            </TouchableOpacity>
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
    invoiceCard: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: spacing.md,
        marginBottom: spacing.md,
    },
    invoiceInfo: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
        flex: 1,
    },
    iconBox: {
        width: 48,
        height: 48,
        borderRadius: borderRadius.md,
        backgroundColor: colors.sage[50],
        justifyContent: 'center',
        alignItems: 'center',
    },
    details: {
        flex: 1,
    },
    invoiceId: {
        ...typography.bodySm,
        fontWeight: '700',
        color: colors.text.primary,
    },
    userName: {
        ...typography.body,
        color: colors.text.primary,
    },
    meta: {
        ...typography.bodyXs,
        color: colors.text.muted,
    },
    actions: {
        flexDirection: 'row',
        gap: spacing.md,
    },
    actionIcon: {
        padding: spacing.xs,
    },
});
