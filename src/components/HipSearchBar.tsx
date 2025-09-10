import React, { useState } from 'react';
import {
  View,
  TextInput,
  StyleSheet,
  TouchableOpacity,
  Text,
  Alert,
} from 'react-native';

const HipSearchBar: React.FC = () => {
  const [searchValue, setSearchValue] = useState('');
  
  const handleSearch = () => {
    if (searchValue.trim()) {
      Alert.alert(
        'Navigate to Hip',
        `Would navigate to Hip ${searchValue}`,
        [{ text: 'OK' }]
      );
    }
  };
  
  const handleKeyPress = (e: any) => {
    if (e.nativeEvent.key === 'Enter') {
      handleSearch();
    }
  };
  
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Hip #"
        placeholderTextColor="#999"
        value={searchValue}
        onChangeText={setSearchValue}
        onKeyPress={handleKeyPress}
        keyboardType="numeric"
        maxLength={5}
      />
      <TouchableOpacity 
        style={styles.searchButton}
        onPress={handleSearch}
      >
        <Text style={styles.searchIcon}>→</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#f0f0f0',
    borderRadius: 6,
    paddingLeft: 10,
    paddingRight: 4,
    height: 32,
    width: 100,
  },
  input: {
    flex: 1,
    fontSize: 12,
    color: '#333',
    padding: 0,
    marginRight: 4,
  },
  searchButton: {
    width: 24,
    height: 24,
    backgroundColor: '#fff',
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  searchIcon: {
    fontSize: 16,
    color: '#666',
    fontWeight: '600',
  },
});

export default HipSearchBar;