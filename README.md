# ThoroBid At-Sale Notes iPad App

## Overview
iPad-native mock app for capturing at-sale notes during horse auctions with hotspot tagging, quick scoring, and offline persistence.

## Features
- **Interactive Horse Canvas**: Tap to add hotspots with anatomical area inference
- **Tag System**: Quick tag toggles for common conformation observations
- **Gesture Support**: Pinch-to-zoom and pan navigation
- **Apple Pencil**: Native Scribble support for handwriting-to-text
- **Data Drawers**: Pedigree, Cross Stats, ROI, and Vet information
- **Offline-First**: SQLite local storage with automatic save
- **iPad Optimized**: Landscape orientation with touch-friendly UI

## Run Instructions

```bash
# Install dependencies
cd ThoroBid
npm install

# Install Expo CLI if not already installed
npm install -g expo-cli

# Run on iPad simulator
npm run ios

# Or use Expo Go app on physical iPad
npx expo start
```

## Project Structure
```
/src
  /types         - TypeScript interfaces
  /store         - Zustand state & SQLite database
  /components    - UI components
  /screens       - Main HipScreen
  /utils         - Helper functions
/assets
  /mock          - Mock JSON data
  /images        - Horse images
```

## Key Technologies
- **Expo SDK 51** - React Native framework
- **expo-sqlite** - Local database
- **Zustand** - State management
- **react-native-gesture-handler** - Touch gestures
- **react-native-reanimated** - Smooth animations
- **TypeScript** - Type safety

## Future Enhancements

### Backend Sync
Replace SQLite service with API client:
- Implement `/src/services/api.ts`
- Add authentication flow
- Sync local changes with server
- Handle offline/online state transitions

### Drawing Layer
Add ink/annotation capabilities:
- Integrate `react-native-skia` or `react-native-svg`
- Layer drawing canvas behind hotspots
- Save drawings as SVG paths
- Export annotations with reports

### Photo Management
- Camera integration for capturing new photos
- Multiple photo angles per hip
- Photo upload to cloud storage
- Thumbnail generation and caching

## Notes
- Designed for iPad Pro 11" and 12.9" screens
- Optimized for landscape orientation
- Touch targets sized for finger and stylus input (44-56pt)
- Auto-saves every 500ms after changes

## License
Private/Commercial - ThoroBid