import React from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card } from '../../components/ui';
import {
    MapPin,
    GraduationCap,
    IndianRupee,
    Settings,
    ChevronRight,
    User,
    LogOut,
    Zap,
    CreditCard,
    Sparkles,
} from 'lucide-react-native';
import { useAuth } from '../../contexts/AuthContext';

export function OrgAdminMoreScreen({ navigation }: any) {
    const { logout } = useAuth();

    const menuItems = [
        {
            title: 'Management',
            items: [
                { id: 'Locations', label: 'Locations', icon: MapPin, screen: 'Locations' },
                { id: 'Instructors', label: 'Instructors', icon: GraduationCap, screen: 'Instructors' },
                { id: 'Automation', label: 'Automation', icon: Zap, screen: 'Automation' },
                { id: 'Refunds', label: 'Refunds', icon: IndianRupee, screen: 'RefundManagement' }, // This might be in Root Stack
            ]
        },
        {
            title: 'Business Tools',
            items: [
                { id: 'Commission', label: 'Commission Withdrawal', icon: IndianRupee, screen: 'CommissionWithdrawal' },
                { id: 'Addons', label: 'Add-ons Marketplace', icon: Sparkles, screen: 'AddonsMarketplace' },
            ]
        },
        {
            title: 'Profile & Settings',
            items: [
                { id: 'Subscription', label: 'Subscription', icon: CreditCard, screen: 'SubscriptionManagement' },
                { id: 'Profile', label: 'My Profile', icon: User, screen: 'Profile' },
                { id: 'Settings', label: 'Settings', icon: Settings, screen: 'Settings' },
            ]
        }
    ];

    const handlePress = (screen: string) => {
        navigation.navigate(screen);
    };

    return (
        <SafeAreaView style={styles.container} edges={['top']}>
            <View style={styles.header}>
                <Text style={styles.title}>More</Text>
            </View>

            <ScrollView contentContainerStyle={styles.scrollContent}>
                {menuItems.map((section, idx) => (
                    <View key={idx} style={styles.section}>
                        <Text style={styles.sectionTitle}>{section.title}</Text>
                        <Card style={styles.menuCard}>
                            {section.items.map((item, itemIdx) => {
                                const Icon = item.icon;
                                return (
                                    <TouchableOpacity
                                        key={item.id}
                                        style={[
                                            styles.menuItem,
                                            itemIdx < section.items.length - 1 && styles.borderBottom
                                        ]}
                                        onPress={() => handlePress(item.screen)}
                                    >
                                        <View style={styles.itemLeft}>
                                            <View style={styles.iconContainer}>
                                                <Icon size={20} color={colors.sage[600]} />
                                            </View>
                                            <Text style={styles.itemLabel}>{item.label}</Text>
                                        </View>
                                        <ChevronRight size={20} color={colors.text.muted} />
                                    </TouchableOpacity>
                                );
                            })}
                        </Card>
                    </View>
                ))}

                <Button
                    title="Sign Out"
                    variant="outline"
                    onPress={logout}
                    style={styles.logoutButton}
                    textStyle={{ color: colors.error.main }}
                />
            </ScrollView>
        </SafeAreaView>
    );
}

// Simple Button component for internal use if screen is not importing shared Button
function Button({ title, onPress, variant, style, textStyle }: any) {
    return (
        <TouchableOpacity
            style={[
                styles.btn,
                variant === 'outline' ? styles.btnOutline : styles.btnPrimary,
                style
            ]}
            onPress={onPress}
        >
            <Text style={[styles.btnText, textStyle]}>{title}</Text>
        </TouchableOpacity>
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
    section: {
        marginBottom: spacing.xl,
    },
    sectionTitle: {
        ...typography.labelSm,
        color: colors.text.muted,
        marginBottom: spacing.sm,
        marginLeft: spacing.xs,
    },
    menuCard: {
        padding: 0,
        overflow: 'hidden',
    },
    menuItem: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: spacing.md,
    },
    borderBottom: {
        borderBottomWidth: 1,
        borderBottomColor: colors.border.light,
    },
    itemLeft: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: spacing.md,
    },
    iconContainer: {
        width: 36,
        height: 36,
        borderRadius: 8,
        backgroundColor: colors.sage[50],
        alignItems: 'center',
        justifyContent: 'center',
    },
    itemLabel: {
        ...typography.body,
        color: colors.text.primary,
    },
    logoutButton: {
        marginTop: spacing.md,
        marginBottom: spacing['2xl'],
        borderColor: colors.error.light,
    },
    btn: {
        padding: spacing.md,
        borderRadius: borderRadius.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    btnPrimary: {
        backgroundColor: colors.sage[600],
    },
    btnOutline: {
        backgroundColor: 'transparent',
        borderWidth: 1,
        borderColor: colors.border.light,
    },
    btnText: {
        ...typography.button,
        color: colors.text.primary,
    }
});
