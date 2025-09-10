import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Modal,
  FlatList,
  Alert,
} from 'react-native';

const BARN_OPTIONS = [
  { label: 'All Barns', value: '' },
  { label: 'Barn 1', value: '1' },
  { label: 'Barn 2', value: '2' },
  { label: 'Barn 3', value: '3' },
  { label: 'Barn 4', value: '4' },
  { label: 'Barn 5', value: '5' },
  { label: 'Barn 6', value: '6' },
  { label: 'Barn 7', value: '7' },
  { label: 'Barn 8', value: '8' },
  { label: 'Barn 9', value: '9' },
  { label: 'Barn 10', value: '10' },
  { label: 'Barn 11', value: '11' },
  { label: 'Barn 12', value: '12' },
  { label: 'Barn 13', value: '13' },
  { label: 'Barn 14', value: '14' },
  { label: 'Barn 15', value: '15' },
  { label: 'Barn 16', value: '16' },
  { label: 'Barn 17', value: '17' },
  { label: 'Barn 18', value: '18' },
  { label: 'Barn 19', value: '19' },
  { label: 'Barn 20', value: '20' },
  { label: 'Barn 21', value: '21' },
  { label: 'Barn 22', value: '22' },
  { label: 'Barn 23', value: '23' },
  { label: 'Barn 24', value: '24' },
  { label: 'Barn 25', value: '25' },
  { label: 'Barn 26', value: '26' },
  { label: 'Barn 27', value: '27' },
  { label: 'Barn 28', value: '28' },
  { label: 'Barn 29', value: '29' },
  { label: 'Barn 30', value: '30' },
  { label: 'Barn 31', value: '31' },
  { label: 'Barn 32', value: '32' },
  { label: 'Barn 33', value: '33' },
  { label: 'Barn 34', value: '34' },
  { label: 'Barn 35', value: '35' },
  { label: 'Barn 36', value: '36' },
  { label: 'Barn 37', value: '37' },
  { label: 'Barn 38', value: '38' },
  { label: 'Barn 39', value: '39' },
  { label: 'Barn 40', value: '40' },
  { label: 'Barn 41', value: '41' },
  { label: 'Barn 42', value: '42' },
  { label: 'Barn 43', value: '43' },
  { label: 'Barn 44', value: '44' },
  { label: 'Barn 45', value: '45' },
];

const BarnDropdown: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedBarn, setSelectedBarn] = useState('');
  
  const currentOption = BARN_OPTIONS.find(opt => opt.value === selectedBarn) || BARN_OPTIONS[0];
  
  const handleSelect = (value: string) => {
    setSelectedBarn(value);
    setIsOpen(false);
    if (value) {
      Alert.alert('Filter by Barn', `Would filter to show only Barn ${value} horses`);
    }
  };
  
  return (
    <>
      <TouchableOpacity 
        style={styles.button}
        onPress={() => setIsOpen(true)}
      >
        <Text style={styles.buttonText}>
          {currentOption.value ? `Barn ${currentOption.value}` : 'Barn'} ▼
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
              data={BARN_OPTIONS}
              keyExtractor={(item) => item.value}
              renderItem={({ item }) => (
                <TouchableOpacity
                  style={[
                    styles.option,
                    item.value === selectedBarn && styles.optionActive
                  ]}
                  onPress={() => handleSelect(item.value)}
                >
                  <Text style={[
                    styles.optionText,
                    item.value === selectedBarn && styles.optionTextActive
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
    minWidth: 70,
  },
  buttonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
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
    maxHeight: 400,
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

export default BarnDropdown;