import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Image,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, spacing, typography, borderRadius } from '../../theme';
import { Card, Avatar, Button, Input } from '../../components/ui';
import { useAuth } from '../../contexts/AuthContext';
import { Camera, User, X } from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import { useUserProfile, useUpdateProfile } from '../../hooks';
import { useNavigateToRootStack } from '../../navigation/hooks';
import { pickAndUploadImage } from '../../services/imageUpload';
import { UpdateProfileRequest } from '../../api/types';

export function EditProfileScreen() {
  const navigateToRootStack = useNavigateToRootStack();
  const { user: authUser, updateUser } = useAuth();

  // Fetch current profile from API
  const {
    data: profileData,
    isLoading: isLoadingProfile,
    refetch: refetchProfile,
  } = useUserProfile();

  const updateProfileMutation = useUpdateProfile();

  const profile = profileData || authUser;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [emergencyContactName, setEmergencyContactName] = useState('');
  const [emergencyContactPhone, setEmergencyContactPhone] = useState('');
  const [healthInfo, setHealthInfo] = useState('');
  const [profileImage, setProfileImage] = useState<string | undefined>(undefined);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Load profile data when it's fetched
  useEffect(() => {
    if (profile) {
      setName(profile.name || '');
      setEmail(profile.email || '');
      setProfileImage(profile.profileImage);
      // Note: Emergency contact and health info would come from profile if API supports it
      // For now, we'll use empty strings as defaults
    }
  }, [profile]);

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    if (!name.trim()) {
      newErrors.name = 'Name is required';
    }

    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (emergencyContactPhone && !/^[0-9]{10}$/.test(emergencyContactPhone.replace(/\D/g, ''))) {
      newErrors.emergencyContactPhone = 'Please enter a valid 10-digit phone number';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSave = async () => {
    if (!validateForm()) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      return;
    }

    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);

    try {
      const updateData: UpdateProfileRequest = {
        name: name.trim(),
        email: email.trim() || undefined,
        emergencyContactName: emergencyContactName.trim() || undefined,
        emergencyContactPhone: emergencyContactPhone.trim() || undefined,
        healthInfo: healthInfo.trim() || undefined,
      };

      const updatedUser = await updateProfileMutation.mutateAsync(updateData);

      // Update auth context with new user data
      // The mutation hook should handle cache updates, but we can also update auth context
      // Note: AuthContext doesn't expose updateUser, so we rely on refetch
      await refetchProfile();

      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
      Alert.alert('Success', 'Profile updated successfully', [
        { text: 'OK', onPress: () => navigateToRootStack.goBack() },
      ]);
    } catch (error: any) {
      Haptics.notificationAsync(Haptics.NotificationFeedbackType.Error);
      Alert.alert('Error', error.message || 'Failed to update profile. Please try again.');
    }
  };

  const handleChangePhoto = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    Alert.alert('Change Photo', 'Choose an option', [
      {
        text: 'Take Photo',
        onPress: async () => {
          try {
            setUploadingImage(true);
            const result = await pickAndUploadImage('camera');
            if (result) {
              setProfileImage(result.url);
              // Update profile with new image URL
              await updateProfileMutation.mutateAsync({ profileImage: result.url });
              await refetchProfile();
            }
          } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to upload image.');
          } finally {
            setUploadingImage(false);
          }
        },
      },
      {
        text: 'Choose from Library',
        onPress: async () => {
          try {
            setUploadingImage(true);
            const result = await pickAndUploadImage('library');
            if (result) {
              setProfileImage(result.url);
              // Update profile with new image URL
              await updateProfileMutation.mutateAsync({ profileImage: result.url });
              await refetchProfile();
            }
          } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to upload image.');
          } finally {
            setUploadingImage(false);
          }
        },
      },
      {
        text: 'Remove Photo',
        style: 'destructive',
        onPress: async () => {
          try {
            setUploadingImage(true);
            setProfileImage(undefined);
            // Remove profile image
            await updateProfileMutation.mutateAsync({ profileImage: null });
            await refetchProfile();
          } catch (error: any) {
            Alert.alert('Error', error.message || 'Failed to remove image.');
          } finally {
            setUploadingImage(false);
          }
        },
      },
      { text: 'Cancel', style: 'cancel' },
    ]);
  };

  return (
    <SafeAreaView style={styles.container} edges={['bottom']}>
      <KeyboardAvoidingView
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        style={styles.keyboardView}
      >
        <ScrollView
          style={styles.scrollView}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* Profile Photo */}
          <View style={styles.photoSection}>
            <View style={styles.avatarContainer}>
              {uploadingImage ? (
                <View style={[styles.avatar, styles.avatarLoading]}>
                  <ActivityIndicator size="large" color={colors.sage[500]} />
                </View>
              ) : profileImage ? (
                <Image
                  source={{ uri: profileImage }}
                  style={styles.avatarImage}
                />
              ) : (
                <Avatar name={name || 'User'} size="xl" style={styles.avatar} />
              )}
              <TouchableOpacity
                style={[
                  styles.cameraButton,
                  uploadingImage && styles.cameraButtonDisabled,
                ]}
                onPress={handleChangePhoto}
                disabled={uploadingImage}
              >
                <Camera size={18} color={colors.text.inverse} />
              </TouchableOpacity>
            </View>
            <TouchableOpacity
              onPress={handleChangePhoto}
              disabled={uploadingImage}
            >
              <Text style={styles.changePhotoText}>
                {uploadingImage ? 'Uploading...' : 'Change Photo'}
              </Text>
            </TouchableOpacity>
          </View>

          {/* Loading State */}
          {isLoadingProfile ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="large" color={colors.sage[500]} />
              <Text style={styles.loadingText}>Loading profile...</Text>
            </View>
          ) : (
            <>
              {/* Form */}
              <Card variant="outlined" style={styles.formCard}>
                <Input
                  label="Full Name"
                  value={name}
                  onChangeText={(text) => {
                    setName(text);
                    if (errors.name) {
                      setErrors((prev) => ({ ...prev, name: '' }));
                    }
                  }}
                  placeholder="Enter your name"
                  autoCapitalize="words"
                  error={errors.name}
                />

                <Input
                  label="Email Address"
                  value={email}
                  onChangeText={(text) => {
                    setEmail(text);
                    if (errors.email) {
                      setErrors((prev) => ({ ...prev, email: '' }));
                    }
                  }}
                  placeholder="Enter your email"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  error={errors.email}
                />

                <View style={styles.phoneSection}>
                  <Text style={styles.phoneLabel}>PHONE NUMBER</Text>
                  <View style={styles.phoneRow}>
                    <Text style={styles.phoneValue}>+91 {profile?.phone || authUser?.phone}</Text>
                    <TouchableOpacity
                      onPress={() => navigateToRootStack.toSettings()}
                    >
                      <Text style={styles.changePhoneLink}>Change</Text>
                    </TouchableOpacity>
                  </View>
                  <Text style={styles.phoneHint}>
                    Phone number is used for login and cannot be changed here
                  </Text>
                </View>
          </Card>

          {/* Emergency Contact (for yoga studios) */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Emergency Contact (Optional)</Text>
          </View>

              <Card variant="outlined" style={styles.formCard}>
                <Input
                  label="Contact Name"
                  value={emergencyContactName}
                  onChangeText={setEmergencyContactName}
                  placeholder="Emergency contact name"
                />
                <Input
                  label="Contact Phone"
                  value={emergencyContactPhone}
                  onChangeText={(text) => {
                    // Allow only digits
                    const cleaned = text.replace(/\D/g, '');
                    setEmergencyContactPhone(cleaned);
                    if (errors.emergencyContactPhone) {
                      setErrors((prev) => ({ ...prev, emergencyContactPhone: '' }));
                    }
                  }}
                  placeholder="Emergency contact phone"
                  keyboardType="phone-pad"
                  maxLength={10}
                  error={errors.emergencyContactPhone}
                />
              </Card>

          {/* Health Information */}
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Health Information (Optional)</Text>
          </View>

              <Card variant="outlined" style={styles.formCard}>
                <Input
                  label="Allergies or Medical Conditions"
                  value={healthInfo}
                  onChangeText={setHealthInfo}
                  placeholder="Any conditions instructors should know about"
                  multiline
                  numberOfLines={4}
                />
                <Text style={styles.healthHint}>
                  This information is kept private and only shared with instructors
                  for your safety.
                </Text>
              </Card>
            </>
          )}
        </ScrollView>

        {/* Save Button */}
        <View style={styles.bottomCTA}>
          <Button
            title={
              updateProfileMutation.isPending
                ? 'Saving...'
                : 'Save Changes'
            }
            variant="primary"
            size="lg"
            fullWidth
            loading={updateProfileMutation.isPending}
            disabled={updateProfileMutation.isPending || uploadingImage || isLoadingProfile}
            onPress={handleSave}
          />
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background.primary,
  },
  keyboardView: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingHorizontal: spacing.lg,
    paddingTop: spacing.xl,
    paddingBottom: spacing['2xl'],
  },
  photoSection: {
    alignItems: 'center',
    marginBottom: spacing.xl,
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: spacing.md,
  },
  avatar: {
    borderWidth: 3,
    borderColor: colors.sage[200],
  },
  cameraButton: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: colors.sage[500],
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.background.primary,
  },
  changePhotoText: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
  },
  formCard: {
    marginBottom: spacing.lg,
    padding: spacing.lg,
  },
  phoneSection: {
    marginTop: spacing.md,
  },
  phoneLabel: {
    ...typography.label,
    color: colors.text.secondary,
    marginBottom: spacing.sm,
  },
  phoneRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: spacing.xs,
  },
  phoneValue: {
    ...typography.body,
    color: colors.text.primary,
  },
  changePhoneLink: {
    ...typography.bodySm,
    color: colors.sage[600],
    fontWeight: '600',
  },
  phoneHint: {
    ...typography.bodyXs,
    color: colors.text.muted,
  },
  sectionHeader: {
    marginBottom: spacing.md,
  },
  sectionTitle: {
    ...typography.label,
    color: colors.text.secondary,
  },
  healthHint: {
    ...typography.bodyXs,
    color: colors.text.muted,
    marginTop: spacing.sm,
  },
  bottomCTA: {
    paddingHorizontal: spacing.lg,
    paddingVertical: spacing.lg,
    borderTopWidth: 1,
    borderTopColor: colors.border.light,
    backgroundColor: colors.background.secondary,
  },
  avatarImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.sage[200],
  },
  avatarLoading: {
    width: 100,
    height: 100,
    borderRadius: 50,
    borderWidth: 3,
    borderColor: colors.sage[200],
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.sand[100],
  },
  cameraButtonDisabled: {
    opacity: 0.5,
  },
  loadingContainer: {
    alignItems: 'center',
    paddingVertical: spacing['4xl'],
  },
  loadingText: {
    ...typography.body,
    color: colors.text.muted,
    marginTop: spacing.md,
  },
});

