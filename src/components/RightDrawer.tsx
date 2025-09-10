import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Animated,
  Dimensions,
  TextInput,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';
import mockData from '../../assets/mock/hip_191.json';

const { width: screenWidth } = Dimensions.get('window');
const DRAWER_WIDTH = 400;

const RightDrawer: React.FC = () => {
  const { isDrawerOpen, drawerContent, closeDrawer, currentHip, updateFreeformNotes } = useHipStore();
  const translateX = useRef(new Animated.Value(DRAWER_WIDTH)).current;
  
  useEffect(() => {
    Animated.timing(translateX, {
      toValue: isDrawerOpen ? 0 : DRAWER_WIDTH,
      duration: 300,
      useNativeDriver: true,
    }).start();
  }, [isDrawerOpen]);
  
  const renderContent = () => {
    if (!drawerContent) return null;
    
    switch (drawerContent) {
      case 'pedigree':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Pedigree</Text>
            <View style={styles.pedigreeTree}>
              <View style={styles.pedigreeRow}>
                <Text style={styles.label}>Sire:</Text>
                <Text style={styles.value}>{mockData.pedigree.sire}</Text>
              </View>
              <View style={styles.pedigreeRow}>
                <Text style={styles.label}>Dam:</Text>
                <Text style={styles.value}>{mockData.pedigree.dam}</Text>
              </View>
              <View style={styles.pedigreeRow}>
                <Text style={styles.label}>Dam Sire:</Text>
                <Text style={styles.value}>{mockData.pedigree.damSire}</Text>
              </View>
              <View style={styles.divider} />
              <Text style={styles.subTitle}>Notable Siblings</Text>
              {mockData.pedigree.siblings.map((sibling, index) => (
                <View key={index} style={styles.siblingRow}>
                  <Text style={styles.siblingName}>{sibling.name}</Text>
                  <Text style={styles.siblingAchievement}>{sibling.achievement}</Text>
                </View>
              ))}
            </View>
          </View>
        );
        
      case 'cross':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Cross Statistics</Text>
            <View style={styles.statsGrid}>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{mockData.crossStats.stakesWinners}</Text>
                <Text style={styles.statLabel}>Stakes Winners</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{mockData.crossStats.stakesHorses}</Text>
                <Text style={styles.statLabel}>Stakes Horses</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{mockData.crossStats.winners}</Text>
                <Text style={styles.statLabel}>Winners</Text>
              </View>
              <View style={styles.statCard}>
                <Text style={styles.statValue}>{mockData.crossStats.starters}</Text>
                <Text style={styles.statLabel}>Starters</Text>
              </View>
            </View>
            <View style={styles.percentageBar}>
              <View style={[styles.percentageFill, { width: '73%' }]} />
              <Text style={styles.percentageText}>73% Winners from Starters</Text>
            </View>
          </View>
        );
        
      case 'vet':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Veterinary Report</Text>
            <View style={styles.vetInfo}>
              <Text style={styles.vetDate}>Date: {mockData.vet.date}</Text>
              <Text style={styles.vetRepo}>Repository: {mockData.vet.repository}</Text>
              <View style={styles.divider} />
              <Text style={styles.subTitle}>Notes</Text>
              {mockData.vet.notes.map((note, index) => (
                <View key={index} style={styles.vetNote}>
                  <Text style={styles.vetNoteText}>• {note}</Text>
                </View>
              ))}
            </View>
          </View>
        );
        
      case 'notes':
        return (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>At-Sale Notes</Text>
            <TextInput
              style={styles.notesInput}
              placeholder="Add your notes here... (Apple Pencil Scribble supported)"
              value={currentHip?.freeformNotes || ''}
              onChangeText={updateFreeformNotes}
              multiline
              textAlignVertical="top"
            />
            <View style={styles.notesInfo}>
              <Text style={styles.notesInfoText}>
                💡 Tip: Use Apple Pencil to write naturally with Scribble
              </Text>
            </View>
          </View>
        );
        
      default:
        return null;
    }
  };
  
  return (
    <>
      {isDrawerOpen && (
        <TouchableOpacity 
          style={styles.overlay} 
          activeOpacity={1}
          onPress={closeDrawer}
        />
      )}
      <Animated.View 
        style={[
          styles.drawer,
          {
            transform: [{ translateX }],
          },
        ]}
      >
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            {drawerContent && drawerContent.charAt(0).toUpperCase() + drawerContent.slice(1)}
          </Text>
          <TouchableOpacity onPress={closeDrawer} style={styles.closeButton}>
            <Text style={styles.closeButtonText}>✕</Text>
          </TouchableOpacity>
        </View>
        <ScrollView style={styles.content}>
          {renderContent()}
        </ScrollView>
      </Animated.View>
    </>
  );
};

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.3)',
    zIndex: 999,
  },
  drawer: {
    position: 'absolute',
    top: 60,
    right: 0,
    bottom: 0,
    width: DRAWER_WIDTH,
    backgroundColor: 'white',
    shadowColor: '#000',
    shadowOffset: { width: -2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 10,
    zIndex: 1000,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  closeButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  closeButtonText: {
    fontSize: 20,
    color: '#666',
  },
  content: {
    flex: 1,
    padding: 20,
  },
  section: {
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
    marginBottom: 16,
  },
  subTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#555',
    marginTop: 12,
    marginBottom: 8,
  },
  label: {
    fontSize: 14,
    color: '#666',
    flex: 1,
  },
  value: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    flex: 2,
  },
  pedigreeTree: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 8,
  },
  pedigreeRow: {
    flexDirection: 'row',
    marginBottom: 8,
  },
  siblingRow: {
    marginBottom: 6,
  },
  siblingName: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
  },
  siblingAchievement: {
    fontSize: 12,
    color: '#666',
    fontStyle: 'italic',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  statCard: {
    width: '48%',
    backgroundColor: '#f0f0f0',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
  },
  statValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#ff8c00',
  },
  statLabel: {
    fontSize: 12,
    color: '#666',
    marginTop: 4,
  },
  percentageBar: {
    height: 40,
    backgroundColor: '#e0e0e0',
    borderRadius: 20,
    marginTop: 16,
    overflow: 'hidden',
    justifyContent: 'center',
  },
  percentageFill: {
    position: 'absolute',
    left: 0,
    top: 0,
    bottom: 0,
    backgroundColor: '#4caf50',
    borderRadius: 20,
  },
  percentageText: {
    position: 'absolute',
    alignSelf: 'center',
    color: 'white',
    fontWeight: '600',
  },
  vetInfo: {
    backgroundColor: '#f8f8f8',
    padding: 16,
    borderRadius: 8,
  },
  vetDate: {
    fontSize: 14,
    color: '#666',
    marginBottom: 4,
  },
  vetRepo: {
    fontSize: 14,
    color: '#666',
    marginBottom: 12,
  },
  vetNote: {
    marginBottom: 8,
  },
  vetNoteText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  divider: {
    height: 1,
    backgroundColor: '#e0e0e0',
    marginVertical: 12,
  },
  notesInput: {
    backgroundColor: '#f8f8f8',
    borderRadius: 8,
    padding: 16,
    fontSize: 16,
    color: '#333',
    minHeight: 400,
    borderWidth: 1,
    borderColor: '#e0e0e0',
  },
  notesInfo: {
    marginTop: 12,
    padding: 12,
    backgroundColor: '#f0f8ff',
    borderRadius: 8,
  },
  notesInfoText: {
    fontSize: 13,
    color: '#666',
    fontStyle: 'italic',
  },
});

export default RightDrawer;