import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';

const SHORTLIST_OPTIONS = [
  { label: 'Watchlists', value: '' },
  { label: '⭐ Top Picks', value: 'top-picks' },
  { label: '💎 Premium', value: 'premium' },
  { label: '🎯 Targets', value: 'targets' },
  { label: '🔍 Watch List', value: 'watch' },
  { label: '💰 Value Plays', value: 'value' },
  { label: '🏃 Athletes', value: 'athletes' },
  { label: '📈 Pedigree', value: 'pedigree' },
];

const ShortlistDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { currentHip, updateShortlist } = useHipStore();
  
  if (!currentHip) return null;
  
  const currentOption = SHORTLIST_OPTIONS.find(opt => opt.value === currentHip.shortlist) || SHORTLIST_OPTIONS[0];
  
  const handleSelect = (value: string) => {
    updateShortlist(value);
    setIsOpen(false);
  };
  
  return (
    <>
      <TouchableOpacity 
        style={[styles.button, currentHip.shortlist && styles.buttonActive]}
        onPress={() => setIsOpen(true)}
      >
        <Text style={[styles.buttonText, currentHip.shortlist && styles.buttonTextActive]}>
          {currentHip.shortlist ? currentOption.label : 'Watchlists'} ▼
        </Text>
      </TouchableOpacity>
      
      <Modal
        visible={isOpen}
        transparent
        animationType="fade"
        onRequestClose={() => setIsOpen(false)}
      >
        <TouchableOpacity 
          style={styles.modalOverlay} 
          activeOpacity={1}
          onPress={() => setIsOpen(false)}
        >
          <View style={styles.dropdown}>
            <FlatList
              data={SHORTLIST_OPTIONS}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === currentHip.shortlist && styles.optionActive
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text style={[
                    styles.optionText,
                    item.value === currentHip.shortlist && styles.optionTextActive
                  ]}>
                    {item.label}
                  </Text>
                </TouchableOpacity>
              )}
            />
          </View>
        </TouchableOpacity>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  button: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
    minWidth: 100,
  },
  buttonActive: {
    backgroundColor: '#ff8c00',
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  buttonTextActive: {
    color: 'white',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    justifyContent: 'flex-start',
    paddingTop: 60,
  },
  dropdown: {
    backgroundColor: 'white',
    marginHorizontal: 20,
    marginTop: 10,
    borderRadius: 8,
    maxHeight: 300,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  option: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  optionActive: {
    backgroundColor: '#fff3e0',
  },
  optionText: {
    fontSize: 14,
    color: '#333',
  },
  optionTextActive: {
    fontWeight: '600',
    color: '#ff8c00',
  },
});

export default ShortlistDropdown;