import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';

const ScoreControl: React.FC = () => {
  const { currentHip, updateScore } = useHipStore();
  
  if (!currentHip) return null;
  
  const handleIncrement = () => {
    if (currentHip.score < 10) {
      updateScore(currentHip.score + 1);
    }
  };
  
  const handleDecrement = () => {
    if (currentHip.score > 0) {
      updateScore(currentHip.score - 1);
    }
  };
  
  return (
    <View style={styles.container}>
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleDecrement}
        disabled={currentHip.score === 0}
      >
        <Text style={[styles.buttonText, currentHip.score === 0 && styles.disabled]}>−</Text>
      </TouchableOpacity>
      <View style={styles.scoreBox}>
        <Text style={styles.scoreText}>{currentHip.score}</Text>
      </View>
      <TouchableOpacity 
        style={styles.button} 
        onPress={handleIncrement}
        disabled={currentHip.score === 10}
      >
        <Text style={[styles.buttonText, currentHip.score === 10 && styles.disabled]}>+</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  button: {
    width: 28,
    height: 28,
    backgroundColor: '#f0f0f0',
    borderRadius: 14,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  disabled: {
    color: '#ccc',
  },
  scoreBox: {
    minWidth: 32,
    height: 28,
    backgroundColor: '#fff',
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 8,
  },
  scoreText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
  },
});

export default ScoreControl;