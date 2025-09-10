import React from 'react';
import {
  TouchableOpacity,
  Text,
  StyleSheet,
  Alert,
  View,
} from 'react-native';

const QRCodeButton: React.FC = () => {
  const handleQRPress = () => {
    Alert.alert(
      'QR Scanner',
      'Camera would open here to scan QR codes for quick hip lookup',
      [{ text: 'OK' }]
    );
  };
  
  return (
    <TouchableOpacity 
      style={styles.container}
      onPress={handleQRPress}
      activeOpacity={0.8}
    >
      <View style={styles.qrIcon}>
        <View style={styles.qrRow}>
          <View style={styles.qrSquare} />
          <View style={styles.qrSquare} />
        </View>
        <View style={styles.qrRow}>
          <View style={styles.qrSquare} />
          <View style={styles.qrSquare} />
        </View>
      </View>
      <Text style={styles.label}>Scan</Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 100,
    right: 20,
    width: 60,
    height: 60,
    backgroundColor: 'rgba(255, 255, 255, 0.95)',
    borderRadius: 30,
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  qrIcon: {
    width: 24,
    height: 24,
    padding: 2,
  },
  qrRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 4,
  },
  qrSquare: {
    width: 9,
    height: 9,
    backgroundColor: '#333',
    borderRadius: 1,
  },
  label: {
    fontSize: 10,
    color: '#666',
    marginTop: 2,
    fontWeight: '600',
  },
});

export default QRCodeButton;