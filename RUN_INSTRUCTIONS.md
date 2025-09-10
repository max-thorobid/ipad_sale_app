# Running the ThoroBid App

## Fix Xcode (if on macOS)
If you get an xcrun error, run this in your terminal:
```bash
sudo xcode-select --reset
```

## Option 1: Run on Web (Quickest)
```bash
npm run web
```
This will open the app in your browser. Note: Some native features like SQLite might not work perfectly in web mode.

## Option 2: Use Expo Go App
1. Install Expo Go on your iPad from the App Store
2. Run in terminal:
```bash
npx expo start
```
3. Scan the QR code with your iPad camera
4. The app will open in Expo Go

## Option 3: Run on iOS Simulator (after fixing Xcode)
```bash
npm run ios
```
Or specifically for iPad:
```bash
npx expo run:ios --device "iPad Pro (11-inch)"
```

## Option 4: Development Build
If you need full native functionality:
```bash
npx expo prebuild
npx expo run:ios
```

## Troubleshooting

### If packages are still mismatched:
```bash
npx expo install --fix
npm install
```

### Clear cache if needed:
```bash
npx expo start -c
```

### For Android tablets:
```bash
npm run android
```

## Current Package Versions (Expo SDK 53 compatible)
- expo: ~53.0.0
- react-native: 0.79.5
- expo-sqlite: ~15.0.4
- react-native-gesture-handler: ~2.24.0
- react-native-reanimated: ~3.17.4
- @react-native-async-storage/async-storage: 2.1.2

The app is optimized for iPad but will also work on iPhone and Android devices.