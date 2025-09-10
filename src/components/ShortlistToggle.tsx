import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  View,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';

const ShortlistToggle: React.FC = () => {
  const { currentHip, toggleShortlist } = useHipStore();
  
  if (!currentHip) return null;
  
  return (
    <TouchableOpacity 
      style={[
        styles.container,
        currentHip.shortlist && styles.active
      ]}
      onPress={toggleShortlist}
    >
      <Text style={[
        styles.icon,
        currentHip.shortlist && styles.iconActive
      ]}>
        {currentHip.shortlist ? '★' : '☆'}
      </Text>
      <Text style={[
        styles.label,
        currentHip.shortlist && styles.labelActive
      ]}>
        {currentHip.shortlist ? 'Shortlisted' : 'Shortlist'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    right: 20,
    top: 140,
    backgroundColor: 'white',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderRadius: 25,
    flexDirection: 'row',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  active: {
    backgroundColor: '#ff8c00',
    borderColor: '#ff8c00',
  },
  icon: {
    fontSize: 20,
    color: '#666',
    marginRight: 6,
  },
  iconActive: {
    color: 'white',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#666',
  },
  labelActive: {
    color: 'white',
  },
});

export default ShortlistToggle;