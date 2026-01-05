# Android Production Build Instructions

This guide will help you build a production Android app bundle (AAB) for the Google Play Store.

## Prerequisites

1. **EAS Account**: Sign up at https://expo.dev
2. **EAS CLI**: Install globally
   ```bash
   npm install -g eas-cli
   ```
3. **Expo Account**: Login to EAS
   ```bash
   eas login
   ```

## Step 1: Configure EAS Project

```bash
cd apps/mobile
eas build:configure
```

This will create/update the `eas.json` file (already created).

## Step 2: Update Project ID

1. Go to https://expo.dev and create a new project
2. Copy your project ID
3. Update `app.json`:
   ```json
   "extra": {
     "eas": {
       "projectId": "your-actual-project-id"
     }
   }
   ```

## Step 3: Build Production Android App

### Option A: Build on EAS (Recommended - Cloud Build)

```bash
# Build Android App Bundle for production
eas build --platform android --profile production

# This will:
# - Upload your code to Expo servers
# - Build the app in the cloud
# - Generate an AAB file for Play Store
# - Give you a download link
```

### Option B: Build Locally

```bash
# Build locally (requires Android SDK setup)
eas build --platform android --profile production --local
```

## Step 4: Download and Verify Build

After the build completes:

1. You'll receive a download link
2. Download the `.aab` file
3. Verify it's the correct version:
   ```bash
   # Check version
   aapt dump badging your-app.aab | grep version
   ```

## Step 5: Upload to Google Play Console

1. Go to https://play.google.com/console
2. Select your app (or create new)
3. Go to **Release** → **Production** → **Create new release**
4. Upload the `.aab` file
5. Fill in release notes
6. Submit for review

## Build Profiles

### Development Build
```bash
eas build --platform android --profile development
```
- For testing with development API
- Includes development tools

### Preview Build (APK)
```bash
eas build --platform android --profile preview
```
- Generates APK (not AAB)
- Good for internal testing
- Uses production API

### Production Build (AAB)
```bash
eas build --platform android --profile production
```
- App Bundle format for Play Store
- Production API configuration
- Optimized and signed

## Environment Variables

Production build automatically uses:
- `EXPO_PUBLIC_API_URL=https://api.astrayoga.in`

To override:
```bash
eas build --platform android --profile production --env EXPO_PUBLIC_API_URL=https://api.astrayoga.in
```

## Troubleshooting

### Build Fails
1. Check build logs: `eas build:view`
2. Verify `app.json` is valid: `npx expo-doctor`
3. Check dependencies: `npm install`

### Version Conflicts
- Update `versionCode` in `app.json` → `android.versionCode`
- Update `version` in `app.json` → `version`

### API Connection Issues
- Verify API URL is correct in `eas.json`
- Check that `https://api.astrayoga.in` is accessible
- Test API endpoints before building

## Next Steps

1. **App Signing**: Configure Play App Signing in Play Console
2. **App Icon**: Ensure `assets/adaptive-icon.png` is 1024x1024
3. **Splash Screen**: Customize in `app.json` → `splash`
4. **Permissions**: Review Android permissions in `app.json`

## Useful Commands

```bash
# Check build status
eas build:list

# View build logs
eas build:view [BUILD_ID]

# Cancel a build
eas build:cancel [BUILD_ID]

# Download build
eas build:download [BUILD_ID]

# Check project status
eas project:info
```

## Release Checklist

- [ ] Update version in `app.json`
- [ ] Update `versionCode` for Android
- [ ] Test on physical device first
- [ ] Verify API endpoints are working
- [ ] Update release notes
- [ ] Screenshots for Play Store
- [ ] Privacy policy URL
- [ ] Terms of service URL

