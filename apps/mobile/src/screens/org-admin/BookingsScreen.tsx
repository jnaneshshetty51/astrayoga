import React, { useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity, TextInput, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Badge, Button } from '../../components/ui';
import { Search, Filter, Calendar, Clock, MapPin, DollarSign, IndianRupee } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { usePaymentHistory } from '../../hooks';

type TabType = 'bookings' | 'payments';

export function OrgAdminBookingsScreen() {
    const [searchQuery, setSearchQuery] = useState('');
    const [activeTab, setActiveTab] = useState<TabType>('bookings');
    
    // Fetch payment history for organization
    const { data: paymentData, isLoading: isLoadingPayments } = usePaymentHistory();
    const payments = paymentData?.payments || [];

    const bookings = [
        { id: '1', client: 'Amit Shah', class: 'Hatha Yoga', date: 'Oct 25, 2023', time: '08:00 AM', location: 'Main Studio', status: 'confirmed' },
        { id: '2', client: 'Priya Rai', class: 'Vinyasa Flow', date: 'Oct 25, 2023', time: '10:00 AM', location: 'Beach Site', status: 'pending' },
        { id: '3', client: 'Suresh Kumar', class: 'Meditation', date: 'Oct 24, 2023', time: '06:00 PM', location: 'Main Studio', status: 'cancelled' },
    ];

    const handleCancelBooking = (bookingId: string) => {
        Alert.alert(
            'Cancel Booking',
            'Are you sure you want to cancel this booking? The client will be notified.',
            [
                { text: 'No', style: 'cancel' },
                {
                    text: 'Yes, Cancel',
                    style: 'destructive',
                    onPress: () => {
                        Haptics.notificationAsync(Haptics.NotificationFeedbackType.Warning);
                        // TODO: Call API to cancel booking
                        Alert.alert('Success', 'Booking has been cancelled.');
                    }
                }
            ]
        );
    };

    const formatCurrency = (amount: number) => {
        return `₹${amount.toLocaleString('en-IN')}`;
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-IN', {
            day: 'numeric',
            month: 'short',
            year: 'numeric',
        });
    };

    const renderPaymentItem = (payment: any) => (
        <Card key={payment.id} variant="outlined" style={styles.paymentCard}>
            <View style={styles.paymentHeader}>
                <View style={styles.paymentInfo}>
                    <Text style={styles.paymentClient}>{payment.clientName || 'Unknown Client'}</Text>
                    <Text style={styles.paymentDate}>{formatDate(payment.createdAt)}</Text>
                </View>
                <Badge
                    label={payment.status === 'success' ? 'Paid' : payment.status}
                    variant={payment.status === 'success' ? 'success' : payment.status === 'pending' ? 'warning' : 'error'}
                    size="sm"
                />
            </View>
            <View style={styles.paymentDetails}>
                <View style={styles.paymentDetail}>
                    <IndianRupee size={16} color={colors.text.secondary} />
                    <Text style={styles.paymentAmount}>{formatCurrency(payment.amount)}</Text>
                </View>
                {payment.description && (
                    <Text style={styles.paymentDescription}>{payment.description}</Text>
                )}
            </View>
        </Card>
    );

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>
                    {activeTab === 'bookings' ? 'Bookings' : 'Payment History'}
                </Text>
            </View>

            {/* Tabs */}
            <View style={styles.tabs}>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'bookings' && styles.tabActive]}
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setActiveTab('bookings');
                    }}
                >
                    <Text style={[styles.tabText, activeTab === 'bookings' && styles.tabTextActive]}>
                        Bookings
                    </Text>
                </TouchableOpacity>
                <TouchableOpacity
                    style={[styles.tab, activeTab === 'payments' && styles.tabActive]}
                    onPress={() => {
                        Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
                        setActiveTab('payments');
                    }}
                >
                    <Text style={[styles.tabText, activeTab === 'payments' && styles.tabTextActive]}>
                        Payments
                    </Text>
                </TouchableOpacity>
            </View>

            <View style={styles.searchContainer}>
                <View style={styles.searchBar}>
                    <Search size={20} color={colors.text.muted} />
                    <TextInput
                        style={styles.searchInput}
                        placeholder={activeTab === 'bookings' ? 'Search by client or class...' : 'Search payments...'}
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
                {activeTab === 'payments' ? (
                    <>
                        {/* Payment Summary */}
                        <View style={styles.summaryGrid}>
                            <Card style={styles.summaryCard}>
                                <Text style={styles.summaryValue}>
                                    {formatCurrency(
                                        payments
                                            .filter((p: any) => p.status === 'success')
                                            .reduce((sum: number, p: any) => sum + p.amount, 0)
                                    )}
                                </Text>
                                <Text style={styles.summaryLabel}>Total Revenue</Text>
                            </Card>
                            <Card style={styles.summaryCard}>
                                <Text style={styles.summaryValue}>{payments.length}</Text>
                                <Text style={styles.summaryLabel}>Total Transactions</Text>
                            </Card>
                        </View>

                        {/* Payments List */}
                        {isLoadingPayments ? (
                            <View style={styles.loadingContainer}>
                                <Text style={styles.loadingText}>Loading payments...</Text>
                            </View>
                        ) : payments.length > 0 ? (
                            payments.map(renderPaymentItem)
                        ) : (
                            <Card style={styles.emptyCard}>
                                <DollarSign size={48} color={colors.text.muted} style={styles.emptyIcon} />
                                <Text style={styles.emptyTitle}>No payments yet</Text>
                                <Text style={styles.emptySubtitle}>
                                    Payment history will appear here
                                </Text>
                            </Card>
                        )}
                    </>
                ) : (
                    <>
                        {bookings.map((booking) => (
                            <Card key={booking.id} variant="outlined" style={styles.card}>
                                <View style={styles.cardHeader}>
                                    <View>
                                        <Text style={styles.clientName}>{booking.client}</Text>
                                        <Text style={styles.className}>{booking.class}</Text>
                                    </View>
                                    <Badge
                                        label={booking.status.toUpperCase()}
                                        variant={booking.status === 'confirmed' ? 'success' : booking.status === 'cancelled' ? 'error' : 'warning'}
                                        size="sm"
                                    />
                                </View>
                                <View style={styles.details}>
                                    <View style={styles.detailItem}>
                                        <Calendar size={14} color={colors.text.secondary} />
                                        <Text style={styles.detailText}>{booking.date}</Text>
                                    </View>
                                    <View style={styles.detailItem}>
                                        <Clock size={14} color={colors.text.secondary} />
                                        <Text style={styles.detailText}>{booking.time}</Text>
                                    </View>
                                    <View style={styles.detailItem}>
                                        <MapPin size={14} color={colors.text.secondary} />
                                        <Text style={styles.detailText}>{booking.location}</Text>
                                    </View>
                                </View>
                                <View style={styles.actions}>
                                    <Button title="Details" variant="outline" size="sm" onPress={() => { }} style={{ flex: 1 }} />
                                    {booking.status !== 'cancelled' && (
                                        <Button
                                            title="Cancel"
                                            variant="ghost"
                                            size="sm"
                                            onPress={() => handleCancelBooking(booking.id)}
                                            style={{ flex: 1 }}
                                            textStyle={{ color: colors.error.main }}
                                        />
                                    )}
                                </View>
                            </Card>
                        ))}
                    </>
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
        padding: spacing.lg,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    title: {
        ...typography.h4,
        color: colors.text.primary,
    },
    tabs: {
        flexDirection: 'row',
        paddingHorizontal: spacing.lg,
        paddingVertical: spacing.md,
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
        gap: spacing.md,
    },
    tab: {
        flex: 1,
        paddingVertical: spacing.sm,
        alignItems: 'center',
        borderBottomWidth: 2,
        borderBottomColor: 'transparent',
    },
    tabActive: {
        borderBottomColor: colors.sage[600],
    },
    tabText: {
        ...typography.body,
        color: colors.text.secondary,
    },
    tabTextActive: {
        ...typography.body,
        fontWeight: '600',
        color: colors.sage[600],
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
    clientName: {
        ...typography.h3,
        fontWeight: '700',
        color: colors.text.primary,
    },
    className: {
        ...typography.body,
        color: colors.text.secondary,
        marginTop: 2,
    },
    details: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        gap: spacing.md,
        marginBottom: spacing.md,
    },
    detailItem: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
    },
    detailText: {
        ...typography.bodySm,
        color: colors.text.secondary,
    },
    actions: {
        flexDirection: 'row',
        gap: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border.light,
        paddingTop: spacing.md,
    },
    summaryGrid: {
        flexDirection: 'row',
        gap: spacing.md,
        marginBottom: spacing.lg,
    },
    summaryCard: {
        flex: 1,
        padding: spacing.md,
        alignItems: 'center',
    },
    summaryValue: {
        ...typography.h4,
        color: colors.text.primary,
        marginBottom: spacing.xs / 2,
    },
    summaryLabel: {
        ...typography.bodySm,
        color: colors.text.secondary,
    },
    paymentCard: {
        padding: spacing.md,
        marginBottom: spacing.md,
    },
    paymentHeader: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'flex-start',
        marginBottom: spacing.sm,
    },
    paymentInfo: {
        flex: 1,
    },
    paymentClient: {
        ...typography.h5,
        color: colors.text.primary,
        marginBottom: spacing.xs / 2,
    },
    paymentDate: {
        ...typography.bodySm,
        color: colors.text.secondary,
    },
    paymentDetails: {
        marginTop: spacing.sm,
        paddingTop: spacing.sm,
        borderTopWidth: 1,
        borderTopColor: colors.border.light,
    },
    paymentDetail: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.xs,
        marginBottom: spacing.xs,
    },
    paymentAmount: {
        ...typography.h4,
        color: colors.sage[600],
    },
    paymentDescription: {
        ...typography.bodySm,
        color: colors.text.secondary,
        marginTop: spacing.xs,
    },
    loadingContainer: {
        padding: spacing.xl,
        alignItems: 'center',
    },
    loadingText: {
        ...typography.body,
        color: colors.text.secondary,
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
    },
});
