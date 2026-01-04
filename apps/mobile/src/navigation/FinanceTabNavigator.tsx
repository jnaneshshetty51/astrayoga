import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { FinanceTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
    LayoutDashboard,
    Receipt,
    RotateCcw,
    BarChart3,
    Search,
    FileText,
    User,
} from 'lucide-react-native';

// Screens (to be created)
import {
    FinanceDashboardScreen,
    TransactionsScreen,
    ReportsScreen,
    ReconciliationScreen,
    InvoicesScreen,
} from '../screens/finance';
import { OrgAdminProfileScreen } from '../screens/org-admin/ProfileScreen'; // Reuse profile for now

const Tab = createBottomTabNavigator<FinanceTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function FinanceTabNavigator() {
    return (
        <Tab.Navigator
            screenOptions={{
                headerShown: false,
                tabBarActiveTintColor: colors.sage[600],
                tabBarInactiveTintColor: colors.text.muted,
                tabBarStyle: styles.tabBar,
                tabBarLabelStyle: styles.tabLabel,
                tabBarItemStyle: styles.tabItem,
            }}
        >
            <Tab.Screen
                name="Dashboard"
                component={FinanceDashboardScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <LayoutDashboard size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
            <Tab.Screen
                name="Transactions"
                component={TransactionsScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Receipt size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
            <Tab.Screen
                name="Reports"
                component={ReportsScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <BarChart3 size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
            <Tab.Screen
                name="Reconciliation"
                component={ReconciliationScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <Search size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
            <Tab.Screen
                name="Invoices"
                component={InvoicesScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <FileText size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
            <Tab.Screen
                name="Profile"
                component={OrgAdminProfileScreen}
                options={{
                    tabBarIcon: ({ color }) => (
                        <User size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
                    ),
                }}
            />
        </Tab.Navigator>
    );
}

const styles = StyleSheet.create({
    tabBar: {
        backgroundColor: colors.background.secondary,
        borderTopWidth: 1,
        borderTopColor: colors.border.light,
        height: Platform.OS === 'ios' ? 85 : 65,
        paddingTop: spacing.sm,
        paddingBottom: Platform.OS === 'ios' ? spacing.xl : spacing.sm,
    },
    tabLabel: {
        fontSize: 11,
        fontWeight: '500',
        marginTop: spacing.xs,
    },
    tabItem: {
        paddingTop: spacing.xs,
    },
});
