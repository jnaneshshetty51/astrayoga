import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { LocationManagerTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
  LayoutDashboard,
  Calendar,
  Users,
  UserCog,
  Settings,
  User,
  BarChart3,
} from 'lucide-react-native';

// Screens
import { LocationManagerDashboardScreen } from '../screens/location-manager/DashboardScreen';
import { LocationClassesScreen } from '../screens/location-manager/ClassesScreen';
import { LocationClientsScreen } from '../screens/location-manager/ClientsScreen';
import { LocationStaffScreen } from '../screens/location-manager/StaffScreen';
import { LocationAnalyticsScreen } from '../screens/location-manager/AnalyticsScreen';
import { LocationSettingsScreen } from '../screens/location-manager/SettingsScreen';
import { LocationManagerProfileScreen } from '../screens/location-manager/ProfileScreen';

const Tab = createBottomTabNavigator<LocationManagerTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function LocationManagerTabNavigator() {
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
        component={LocationManagerDashboardScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <LayoutDashboard size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Classes"
        component={LocationClassesScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Calendar size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Clients"
        component={LocationClientsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Users size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Staff"
        component={LocationStaffScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <UserCog size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Analytics"
        component={LocationAnalyticsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <BarChart3 size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Settings"
        component={LocationSettingsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Settings size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={LocationManagerProfileScreen}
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

