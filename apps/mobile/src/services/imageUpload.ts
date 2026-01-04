import * as ImagePicker from 'expo-image-picker';
import { Alert, Platform } from 'react-native';
import apiClient, { parseApiError } from '../api/client';
import { API_CONFIG } from '../api/config';

export interface ImageUploadResult {
  url: string;
  publicId?: string;
}

/**
 * Request camera/library permissions
 */
export async function requestImagePermissions(): Promise<boolean> {
  if (Platform.OS !== 'web') {
    const { status: cameraStatus } = await ImagePicker.requestCameraPermissionsAsync();
    if (cameraStatus !== 'granted') {
      Alert.alert(
        'Permission Required',
        'Camera permission is required to take photos.'
      );
      return false;
    }
  }

  const { status: libraryStatus } = await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (libraryStatus !== 'granted') {
    Alert.alert(
      'Permission Required',
      'Photo library permission is required to select images.'
    );
    return false;
  }

  return true;
}

/**
 * Pick image from library
 */
export async function pickImageFromLibrary(): Promise<ImagePicker.ImagePickerResult> {
  const hasPermission = await requestImagePermissions();
  if (!hasPermission) {
    return { canceled: true, assets: null };
  }

  return await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
    allowsMultipleSelection: false,
  });
}

/**
 * Take photo with camera
 */
export async function takePhoto(): Promise<ImagePicker.ImagePickerResult> {
  const hasPermission = await requestImagePermissions();
  if (!hasPermission) {
    return { canceled: true, assets: null };
  }

  return await ImagePicker.launchCameraAsync({
    mediaTypes: ImagePicker.MediaTypeOptions.Images,
    allowsEditing: true,
    aspect: [1, 1],
    quality: 0.8,
  });
}

/**
 * Upload image to backend
 */
export async function uploadImage(uri: string): Promise<ImageUploadResult> {
  try {
    // Create FormData for file upload
    const formData = new FormData();

    // Extract filename from URI
    const filename = uri.split('/').pop() || 'image.jpg';
    const match = /\.(\w+)$/.exec(filename);
    const type = match ? `image/${match[1]}` : 'image/jpeg';

    // For React Native, we need to handle the file differently
    if (Platform.OS === 'web') {
      // Web: fetch the blob and append
      const response = await fetch(uri);
      const blob = await response.blob();
      formData.append('image', blob, filename);
    } else {
      // Native: use the URI directly
      formData.append('image', {
        uri,
        type,
        name: filename,
      } as any);
    }

    // Upload to backend
    const response = await apiClient.post<ImageUploadResult>(
      API_CONFIG.ENDPOINTS.USER.UPLOAD_IMAGE || '/user/upload-image',
      formData,
      {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      }
    );

    return response.data;
  } catch (error) {
    throw parseApiError(error);
  }
}

/**
 * Complete flow: Pick image and upload
 */
export async function pickAndUploadImage(
  source: 'camera' | 'library'
): Promise<ImageUploadResult | null> {
  try {
    let result: ImagePicker.ImagePickerResult;

    if (source === 'camera') {
      result = await takePhoto();
    } else {
      result = await pickImageFromLibrary();
    }

    if (result.canceled || !result.assets || result.assets.length === 0) {
      return null;
    }

    const asset = result.assets[0];
    if (!asset.uri) {
      return null;
    }

    // Upload the image
    const uploadResult = await uploadImage(asset.uri);
    return uploadResult;
  } catch (error: any) {
    throw error;
  }
}

