import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { SuperAdminTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
  LayoutDashboard,
  Building2,
  Settings,
  User,
} from 'lucide-react-native';

// Screens
import { SuperAdminDashboardScreen } from '../screens/super-admin/DashboardScreen';
import { SuperAdminOrganizationsScreen } from '../screens/super-admin/OrganizationsScreen';
import { SuperAdminSettingsScreen } from '../screens/super-admin/SettingsScreen';
import { SuperAdminProfileScreen } from '../screens/super-admin/ProfileScreen';

const Tab = createBottomTabNavigator<SuperAdminTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function SuperAdminTabNavigator() {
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
        component={SuperAdminDashboardScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <LayoutDashboard size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Organizations"
        component={SuperAdminOrganizationsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Building2 size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={SuperAdminSettingsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Settings size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={SuperAdminProfileScreen}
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

