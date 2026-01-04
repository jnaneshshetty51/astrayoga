import React from 'react';
import { StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { InstructorTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
  CalendarCheck,
  Calendar,
  DollarSign,
  User,
  GraduationCap,
  BookOpen,
} from 'lucide-react-native';

// Screens
import { InstructorTodayScreen } from '../screens/instructor/TodayScreen';
import { InstructorScheduleScreen } from '../screens/instructor/ScheduleScreen';
import { StudentsScreen } from '../screens/instructor/StudentsScreen';
import { ClassManagementScreen } from '../screens/instructor/ClassManagementScreen';
import { InstructorEarningsScreen } from '../screens/instructor/EarningsScreen';
import { InstructorProfileScreen } from '../screens/instructor/ProfileScreen';

const Tab = createBottomTabNavigator<InstructorTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function InstructorTabNavigator() {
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
        name="Today"
        component={InstructorTodayScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <CalendarCheck size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Schedule"
        component={InstructorScheduleScreen}
        options={{
          tabBarLabel: 'Week',
          tabBarIcon: ({ color }) => (
            <Calendar size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Students"
        component={StudentsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <GraduationCap size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Classes"
        component={ClassManagementScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <BookOpen size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Earnings"
        component={InstructorEarningsScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <DollarSign size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={InstructorProfileScreen}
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

