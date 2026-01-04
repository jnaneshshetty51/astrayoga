import React from 'react';
import { StyleSheet, View, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ClientTabParamList } from './types';
import { colors, spacing } from '../theme';
import {
  Home,
  Calendar,
  Search,
  CreditCard,
  User,
  Clock,
} from 'lucide-react-native';

// Screens
import { HomeScreen } from '../screens/client/HomeScreen';
import { ScheduleScreen } from '../screens/client/ScheduleScreen';
import { BookScreen } from '../screens/client/BookScreen';
import { WaitlistScreen } from '../screens/client/WaitlistScreen';
import { MembershipScreen } from '../screens/client/MembershipScreen';
import { ProfileScreen } from '../screens/client/ProfileScreen';

const Tab = createBottomTabNavigator<ClientTabParamList>();

const iconSize = 22;
const iconStrokeWidth = 2;

export function ClientTabNavigator() {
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
        name="Home"
        component={HomeScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Home size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Schedule"
        component={ScheduleScreen}
        options={{
          tabBarLabel: 'My Classes',
          tabBarIcon: ({ color }) => (
            <Calendar size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Book"
        component={BookScreen}
        options={{
          tabBarLabel: 'Book',
          tabBarIcon: ({ color }) => (
            <View style={styles.bookButton}>
              <Search size={iconSize} color={colors.text.inverse} strokeWidth={iconStrokeWidth} />
            </View>
          ),
        }}
      />
      <Tab.Screen
        name="Waitlist"
        component={WaitlistScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <Clock size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Membership"
        component={MembershipScreen}
        options={{
          tabBarIcon: ({ color }) => (
            <CreditCard size={iconSize} color={color} strokeWidth={iconStrokeWidth} />
          ),
        }}
      />
      <Tab.Screen
        name="Profile"
        component={ProfileScreen}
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
  bookButton: {
    backgroundColor: colors.sage[500],
    width: 44,
    height: 44,
    borderRadius: 22,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: -10,
    shadowColor: colors.sage[700],
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.3,
    shadowRadius: 4,
    elevation: 4,
  },
});

