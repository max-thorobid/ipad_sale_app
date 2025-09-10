import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  PanResponder,
  Animated,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';

const ScoreSlider: React.FC = () => {
  const { currentHip, updateScore } = useHipStore();
  const pan = React.useRef(new Animated.Value(0)).current;
  
  if (!currentHip) return null;
  
  const sliderHeight = 200;
  const initialY = sliderHeight - (currentHip.score / 10) * sliderHeight;
  
  React.useEffect(() => {
    pan.setValue(initialY);
  }, [currentHip.score]);
  
  const panResponder = React.useRef(
    PanResponder.create({
      onStartShouldSetPanResponder: () => true,
      onMoveShouldSetPanResponder: () => true,
      onPanResponderGrant: () => {
        pan.setOffset(pan._value);
      },
      onPanResponderMove: (_, gestureState) => {
        const newY = Math.max(0, Math.min(sliderHeight, gestureState.dy + initialY));
        pan.setValue(newY);
      },
      onPanResponderRelease: () => {
        pan.flattenOffset();
        const currentY = pan._value;
        const newScore = Math.round((1 - currentY / sliderHeight) * 10);
        updateScore(Math.max(0, Math.min(10, newScore)));
      },
    })
  ).current;
  
  return (
    <View style={styles.container}>
      <Text style={styles.label}>Score</Text>
      <View style={styles.sliderTrack}>
        {/* Score markers */}
        {[10, 8, 6, 4, 2, 0].map((score) => (
          <View 
            key={score} 
            style={[
              styles.marker,
              { top: (10 - score) * 20 }
            ]}
          >
            <Text style={styles.markerText}>{score}</Text>
          </View>
        ))}
        
        {/* Filled portion */}
        <View 
          style={[
            styles.filledTrack,
            { 
              height: `${currentHip.score * 10}%`,
              bottom: 0,
            }
          ]}
        />
        
        {/* Slider thumb */}
        <Animated.View
          {...panResponder.panHandlers}
          style={[
            styles.thumb,
            {
              transform: [{ translateY: pan }],
            },
          ]}
        >
          <Text style={styles.thumbText}>{currentHip.score}</Text>
        </Animated.View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 20,
    top: 220,
    alignItems: 'center',
  },
  label: {
    fontSize: 12,
    fontWeight: '600',
    color: '#666',
    marginBottom: 8,
  },
  sliderTrack: {
    width: 60,
    height: 200,
    backgroundColor: '#e0e0e0',
    borderRadius: 30,
    position: 'relative',
    overflow: 'visible',
  },
  filledTrack: {
    position: 'absolute',
    left: 0,
    right: 0,
    backgroundColor: '#ff8c00',
    borderRadius: 30,
  },
  thumb: {
    position: 'absolute',
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: 'white',
    justifyContent: 'center',
    alignItems: 'center',
    left: 8,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 2,
    borderColor: '#ff8c00',
  },
  thumbText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#ff8c00',
  },
  marker: {
    position: 'absolute',
    left: -25,
  },
  markerText: {
    fontSize: 10,
    color: '#999',
  },
});

export default ScoreSlider;