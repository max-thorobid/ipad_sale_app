import React, { useState, useRef } from 'react';
import {
  View,
  Image,
  StyleSheet,
  Dimensions,
  TouchableOpacity,
  Text,
  ScrollView,
  Alert,
  Pressable,
} from 'react-native';
import {
  GestureHandlerRootView,
  PinchGestureHandler,
  PanGestureHandler,
  State,
  HandlerStateChangeEvent,
  PinchGestureHandlerEventPayload,
  PanGestureHandlerEventPayload,
} from 'react-native-gesture-handler';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { nanoid } from 'nanoid';
import { Hotspot } from '../types';
import { inferArea } from '../utils/areaInference';
import { useHipStore } from '../store/useHipStore';
import HotspotPopover from './HotspotPopover';

const { width: screenWidth, height: screenHeight } = Dimensions.get('window');

interface HorseCanvasProps {
  imageUri?: string;
}

const HorseCanvas: React.FC<HorseCanvasProps> = ({ 
  imageUri = require('../../assets/images/horse.png') 
}) => {
  const [imageLayout, setImageLayout] = useState({ width: 0, height: 0, x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const imageRef = useRef<View>(null);
  
  const scale = useSharedValue(1);
  const translateX = useSharedValue(0);
  const translateY = useSharedValue(0);
  const savedScale = useSharedValue(1);
  const savedTranslateX = useSharedValue(0);
  const savedTranslateY = useSharedValue(0);
  
  const {
    currentHip,
    selectedHotspotId,
    addHotspot,
    updateHotspot,
    deleteHotspot,
    selectHotspot,
  } = useHipStore();
  
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: translateX.value },
      { translateY: translateY.value },
      { scale: scale.value },
    ],
  }));
  
  const handlePinchGesture = (event: any) => {
    scale.value = savedScale.value * event.nativeEvent.scale;
  };

  const handlePinchStateChange = (event: HandlerStateChangeEvent<PinchGestureHandlerEventPayload>) => {
    if (event.nativeEvent.state === State.END) {
      savedScale.value = scale.value;
    }
  };
  
  const handlePanGesture = (event: any) => {
    translateX.value = savedTranslateX.value + event.nativeEvent.translationX;
    translateY.value = savedTranslateY.value + event.nativeEvent.translationY;
  };

  const handlePanStateChange = (event: HandlerStateChangeEvent<PanGestureHandlerEventPayload>) => {
    if (event.nativeEvent.state === State.BEGAN) {
      setIsDragging(true);
    } else if (event.nativeEvent.state === State.END || event.nativeEvent.state === State.CANCELLED) {
      savedTranslateX.value = translateX.value;
      savedTranslateY.value = translateY.value;
      // Small delay to prevent immediate click after drag
      setTimeout(() => setIsDragging(false), 100);
    }
  };
  
  const handleImagePress = (event: any) => {
    // Always try to create a new hotspot when clicking on the horse
    // Only deselect if we're clicking on an already selected hotspot
    
    // For web, we need to get the bounding rect and calculate relative position
    const rect = event.currentTarget?.getBoundingClientRect();
    if (!rect) return;
    
    // Get click coordinates relative to the element
    let clickX, clickY;
    
    // Check various event properties for coordinates
    if (event.nativeEvent) {
      // For React Native events
      if (event.nativeEvent.locationX !== undefined) {
        clickX = event.nativeEvent.locationX;
        clickY = event.nativeEvent.locationY;
      } else if (event.nativeEvent.offsetX !== undefined) {
        // For web events through React Native Web
        clickX = event.nativeEvent.offsetX;
        clickY = event.nativeEvent.offsetY;
      } else if (event.nativeEvent.clientX !== undefined) {
        // Calculate from client coordinates
        clickX = event.nativeEvent.clientX - rect.left;
        clickY = event.nativeEvent.clientY - rect.top;
      }
    }
    
    // Fallback to regular event properties
    if (clickX === undefined || clickY === undefined) {
      if (event.clientX !== undefined) {
        clickX = event.clientX - rect.left;
        clickY = event.clientY - rect.top;
      } else if (event.pageX !== undefined) {
        clickX = event.pageX - rect.left - window.scrollX;
        clickY = event.pageY - rect.top - window.scrollY;
      }
    }
    
    // If we still don't have coordinates, log and return
    if (clickX === undefined || clickY === undefined) {
      console.log('Could not get click coordinates');
      return;
    }
    
    // Use the actual element dimensions for calculation
    const width = rect.width;
    const height = rect.height;
    
    if (width === 0 || height === 0) {
      console.log('Invalid element dimensions');
      return;
    }
    
    // Convert to relative coordinates
    const x = clickX / width;
    const y = clickY / height;
    
    // Clamp to bounds
    const clampedX = Math.max(0, Math.min(1, x));
    const clampedY = Math.max(0, Math.min(1, y));
    
    const area = inferArea(clampedX, clampedY);
    console.log('Creating hotspot:', { 
      clickX, clickY, 
      width, height,
      x: clampedX, y: clampedY, 
      area 
    });
    
    const newHotspot: Hotspot = {
      id: nanoid(),
      x: clampedX,
      y: clampedY,
      area,
      tags: [],
      note: '',
      createdAt: Date.now(),
    };
    
    addHotspot(newHotspot);
  };
  
  const handleZoomIn = () => {
    scale.value = withSpring(Math.min(scale.value * 1.2, 3));
    savedScale.value = scale.value;
  };
  
  const handleZoomOut = () => {
    scale.value = withSpring(Math.max(scale.value / 1.2, 0.5));
    savedScale.value = scale.value;
  };
  
  const handleFullscreen = () => {
    scale.value = withSpring(1);
    translateX.value = withSpring(0);
    translateY.value = withSpring(0);
    savedScale.value = 1;
    savedTranslateX.value = 0;
    savedTranslateY.value = 0;
  };
  
  return (
    <GestureHandlerRootView style={styles.container}>
      <View style={styles.canvasContainer}>
        {/* Fixed grid background */}
        <View style={styles.gridOverlay} pointerEvents="none">
          {[...Array(10)].map((_, i) => (
            <View key={`h${i}`} style={[styles.gridLineHorizontal, { top: `${(i + 1) * 10}%` }]} />
          ))}
          {[...Array(10)].map((_, i) => (
            <View key={`v${i}`} style={[styles.gridLineVertical, { left: `${(i + 1) * 10}%` }]} />
          ))}
        </View>
        
        <PinchGestureHandler 
          onGestureEvent={handlePinchGesture}
          onHandlerStateChange={handlePinchStateChange}
        >
          <Animated.View>
            <PanGestureHandler 
              onGestureEvent={handlePanGesture}
              onHandlerStateChange={handlePanStateChange}
              minPointers={1}
              maxPointers={1}
              shouldCancelWhenOutside={false}
            >
              <Animated.View style={[styles.imageContainer, animatedStyle]}>
                <Pressable
                  ref={imageRef}
                  onPress={handleImagePress}
                  onLayout={(event) => {
                    const { width, height, x, y } = event.nativeEvent.layout;
                    setImageLayout({ width, height, x, y });
                  }}
                  style={styles.imageWrapper}
                >
                  <Image
                    source={imageUri}
                    style={styles.horseImage}
                    resizeMode="contain"
                  />
                  
                  {/* Render hotspots */}
                  {currentHip?.hotspots.map((hotspot) => (
                    <TouchableOpacity
                      key={hotspot.id}
                      style={[
                        styles.hotspot,
                        {
                          left: hotspot.x * imageLayout.width - 10,
                          top: hotspot.y * imageLayout.height - 10,
                        },
                        selectedHotspotId === hotspot.id && styles.selectedHotspot,
                      ]}
                      onPress={() => selectHotspot(hotspot.id)}
                    >
                      <View style={styles.hotspotInner} />
                    </TouchableOpacity>
                  ))}
                  
                  {/* Render selected hotspot popover */}
                  {selectedHotspotId && currentHip && (
                    <HotspotPopover
                      hotspot={currentHip.hotspots.find(h => h.id === selectedHotspotId)!}
                      onChange={(updates) => updateHotspot(selectedHotspotId, updates)}
                      onDelete={() => deleteHotspot(selectedHotspotId)}
                      imageLayout={imageLayout}
                    />
                  )}
                </Pressable>
              </Animated.View>
            </PanGestureHandler>
          </Animated.View>
        </PinchGestureHandler>
        
        {/* Zoom controls */}
        <View style={styles.zoomControls}>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomIn}>
            <Text style={styles.zoomButtonText}>+</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoomButton} onPress={handleZoomOut}>
            <Text style={styles.zoomButtonText}>−</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.zoomButton} onPress={handleFullscreen}>
            <Text style={styles.zoomButtonText}>⛶</Text>
          </TouchableOpacity>
        </View>
      </View>
      
      {/* Bottom tray with controls and thumbnails */}
      <View style={styles.bottomTray}>
        <TouchableOpacity 
          style={styles.trayButton}
          onPress={() => Alert.alert('Camera', 'Camera would open to take a new photo')}
        >
          <Text style={styles.trayButtonIcon}>📷</Text>
        </TouchableOpacity>
        
        <ScrollView 
          horizontal 
          style={styles.thumbnailScroll}
          showsHorizontalScrollIndicator={false}
        >
          <View style={styles.thumbnail}>
            <Image source={imageUri} style={styles.thumbnailImage} />
          </View>
          <View style={styles.thumbnail}>
            <Image source={imageUri} style={styles.thumbnailImage} />
          </View>
          <View style={styles.thumbnail}>
            <Image source={imageUri} style={styles.thumbnailImage} />
          </View>
        </ScrollView>
        
        <TouchableOpacity 
          style={styles.trayButton}
          onPress={() => Alert.alert('QR Scanner', 'Camera would open to scan QR codes')}
        >
          <View style={styles.qrMiniIcon}>
            <View style={styles.qrRow}>
              <View style={styles.qrDot} />
              <View style={styles.qrDot} />
            </View>
            <View style={styles.qrRow}>
              <View style={styles.qrDot} />
              <View style={styles.qrDot} />
            </View>
          </View>
        </TouchableOpacity>
      </View>
    </GestureHandlerRootView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  canvasContainer: {
    flex: 1,
    backgroundColor: '#f5f5f5',
    overflow: 'hidden',
    cursor: 'grab',
  },
  gridOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 80, // Account for bottom tray
    zIndex: 0,
  },
  gridLineHorizontal: {
    position: 'absolute',
    left: 0,
    right: 0,
    height: 1,
    backgroundColor: 'rgba(200, 200, 200, 0.2)',
  },
  gridLineVertical: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    width: 1,
    backgroundColor: 'rgba(200, 200, 200, 0.2)',
  },
  imageContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  imageWrapper: {
    position: 'relative',
  },
  horseImage: {
    width: screenWidth * 0.8,
    height: screenHeight * 0.6,
  },
  hotspot: {
    position: 'absolute',
    width: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: 'rgba(255, 140, 0, 0.7)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  selectedHotspot: {
    backgroundColor: 'rgba(255, 140, 0, 1)',
    borderWidth: 2,
    borderColor: '#fff',
  },
  hotspotInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: '#fff',
  },
  zoomControls: {
    position: 'absolute',
    left: 20,
    top: '50%',
    transform: [{ translateY: -75 }],
  },
  zoomButton: {
    width: 44,
    height: 44,
    backgroundColor: 'rgba(255, 255, 255, 0.9)',
    borderRadius: 22,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  zoomButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },
  bottomTray: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: 80,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  trayButton: {
    width: 50,
    height: 50,
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    borderWidth: 1,
    borderColor: '#e0e0e0',
    marginHorizontal: 6,
  },
  trayButtonIcon: {
    fontSize: 20,
  },
  qrMiniIcon: {
    width: 18,
    height: 18,
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 3,
  },
  qrDot: {
    width: 7,
    height: 7,
    backgroundColor: '#333',
    borderRadius: 1,
  },
  thumbnailScroll: {
    flex: 1,
    marginHorizontal: 8,
  },
  thumbnail: {
    width: 55,
    height: 55,
    marginHorizontal: 4,
    borderRadius: 4,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: '#ddd',
  },
  thumbnailImage: {
    width: '100%',
    height: '100%',
  },
});

export default HorseCanvas;