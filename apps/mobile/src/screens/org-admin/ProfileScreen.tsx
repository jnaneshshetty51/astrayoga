import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { Card, Avatar, Button } from '../../components/ui';
import { colors, spacing, typography } from '../../theme';
import {
  User,
  Settings,
  HelpCircle,
  LogOut,
  Building2,
  Mail,
  Phone,
} from 'lucide-react-native';
import { useAuth } from '../../contexts/AuthContext';
import { useNavigation } from '@react-navigation/native';

export function OrgAdminProfileScreen() {
  const insets = useSafeAreaInsets();
  const { user, logout } = useAuth();
  const navigation = useNavigation();

  const menuItems = [
    {
      id: 'settings',
      label: 'Settings',
      icon: Settings,
      onPress: () => navigation.navigate('Settings' as never),
    },
    {
      id: 'help',
      label: 'Help & Support',
      icon: HelpCircle,
      onPress: () => navigation.navigate('HelpSupport' as never),
    },
    {
      id: 'logout',
      label: 'Logout',
      icon: LogOut,
      onPress: logout,
      destructive: true,
    },
  ];

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {/* Profile Header */}
        <Card style={styles.profileCard}>
          <View style={styles.profileHeader}>
            <Avatar
              name={user?.name || 'Admin'}
              size="xl"
              source={user?.profileImage ? { uri: user.profileImage } : undefined}
            />
            <Text style={styles.profileName}>{user?.name || 'Admin User'}</Text>
            <Text style={styles.profileRole}>
              {user?.role === 'ORG_ADMIN' && 'Organization Admin'}
              {user?.role === 'LOCATION_MANAGER' && 'Location Manager'}
              {user?.role === 'FINANCE' && 'Finance'}
            </Text>
          </View>

          {user && (
            <View style={styles.profileInfo}>
              {user.email && (
                <View style={styles.infoRow}>
                  <Mail size={18} color={colors.text.secondary} />
                  <Text style={styles.infoText}>{user.email}</Text>
                </View>
              )}
              {user.phone && (
                <View style={styles.infoRow}>
                  <Phone size={18} color={colors.text.secondary} />
                  <Text style={styles.infoText}>{user.phone}</Text>
                </View>
              )}
              {user.organizationId && (
                <View style={styles.infoRow}>
                  <Building2 size={18} color={colors.text.secondary} />
                  <Text style={styles.infoText}>Organization ID: {user.organizationId}</Text>
                </View>
              )}
            </View>
          )}

          <Button
            title="Edit Profile"
            variant="secondary"
            onPress={() => navigation.navigate('EditProfile' as never)}
            style={styles.editButton}
          />
        </Card>

        {/* Menu Items */}
        <View style={styles.menu}>
          {menuItems.map((item) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={item.id}
                style={styles.menuItem}
                onPress={item.onPress}
              >
                <View style={styles.menuItemContent}>
                  <View
                    style={[
                      styles.menuIconContainer,
                      item.destructive && styles.menuIconDestructive,
                    ]}
                  >
                    <Icon
                      size={20}
                      color={
                        item.destructive
                          ? colors.error.main
                          : colors.text.secondary
                      }
                    />
                  </View>
                  <Text
                    style={[
                      styles.menuItemLabel,
                      item.destructive && styles.menuItemDestructive,
                    ]}
                  >
                    {item.label}
                  </Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    padding: spacing.md,
  },
  profileCard: {
    padding: spacing.lg,
    marginBottom: spacing.md,
    alignItems: 'center',
  },
  profileHeader: {
    alignItems: 'center',
    marginBottom: spacing.lg,
  },
  profileName: {
    ...typography.h1,
    color: colors.text.primary,
    marginTop: spacing.md,
    marginBottom: spacing.xs,
  },
  profileRole: {
    ...typography.body,
    color: colors.text.secondary,
  },
  profileInfo: {
    width: '100%',
    gap: spacing.sm,
    marginBottom: spacing.lg,
    paddingTop: spacing.md,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
  },
  infoRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing.sm,
  },
  infoText: {
    ...typography.body,
    color: colors.text.secondary,
    flex: 1,
  },
  editButton: {
    width: '100%',
  },
  menu: {
    gap: spacing.xs,
  },
  menuItem: {
    backgroundColor: colors.background.secondary,
    borderRadius: 12,
    overflow: 'hidden',
  },
  menuItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing.md,
    gap: spacing.md,
  },
  menuIconContainer: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.sage[100],
    alignItems: 'center',
    justifyContent: 'center',
  },
  menuIconDestructive: {
    backgroundColor: colors.error.light,
  },
  menuItemLabel: {
    ...typography.body,
    color: colors.text.primary,
    flex: 1,
  },
  menuItemDestructive: {
    color: colors.error.main,
  },
});

