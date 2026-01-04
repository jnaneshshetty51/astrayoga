import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { OrganizationAdminTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
  LayoutDashboard,
  Calendar,
  User,
  MoreHorizontal,
  ClipboardCheck,
  TrendingUp,
  Zap,
} from 'lucide-react-native';

// Screens
import { OrgAdminDashboardScreen } from '../screens/org-admin/DashboardScreen';
import { OrgAdminClassesScreen } from '../screens/org-admin/ClassesScreen';
import { OrgAdminBookingsScreen } from '../screens/org-admin/BookingsScreen';
import { OrgAdminAnalyticsScreen } from '../screens/org-admin/AnalyticsScreen';
import { OrgAdminMoreScreen } from '../screens/org-admin/MoreScreen';
import { OrgAdminAutomationScreen } from '../screens/org-admin/AutomationScreen';

const Tab = createBottomTabNavigator<OrganizationAdminTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function OrganizationAdminTabNavigator() {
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
        component={OrgAdminDashboardScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <LayoutDashboard size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Classes"
        component={OrgAdminClassesScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Calendar size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Bookings"
        component={OrgAdminBookingsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <ClipboardCheck size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={OrgAdminAnalyticsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <TrendingUp size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Automation"
        component={OrgAdminAutomationScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Zap size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={OrgAdminMoreScreen}
        options={{
          tabBarLabel: 'More',
          tabBarIcon: ({ color }) => (
            <MoreHorizontal size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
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

