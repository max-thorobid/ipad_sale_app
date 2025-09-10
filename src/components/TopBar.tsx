import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';
import ShortlistDropdown from './ShortlistDropdown';
import HipSearchBar from './HipSearchBar';
import BarnDropdown from './BarnDropdown';
import mockData from '../../assets/mock/hip_191.json';

interface TopBarProps {
  onShare: () => void;
  onHelp: () => void;
}

const TopBar: React.FC<TopBarProps> = ({
  onShare,
  onHelp,
}) => {
  const { currentHip, openDrawer } = useHipStore();
  
  if (!currentHip) return null;
  
  return (
    <View style={styles.container}>
      <View style={styles.leftSection}>
        <View style={styles.hipBadge}>
          <Text style={styles.hipText}>HIP {currentHip.hipId.split('-').pop()}</Text>
        </View>
        <View style={styles.titleSection}>
          <Text style={styles.title}>{currentHip.title}</Text>
          <View style={styles.subtitleRow}>
            <Text style={styles.subtitle}>Barn {currentHip.barn}</Text>
            <Text style={styles.separator}>•</Text>
            <Text style={styles.pedigreeText}>
              {mockData.pedigree.sire} x {mockData.pedigree.dam}
            </Text>
          </View>
        </View>
      </View>
      
      <View style={styles.centerSection}>
        <BarnDropdown />
        <HipSearchBar />
        <ShortlistDropdown />
      </View>
      
      <View style={styles.rightSection}>
        <TouchableOpacity 
          style={styles.dataButton}
          onPress={() => openDrawer('pedigree')}
        >
          <Text style={styles.dataButtonText}>Pedigree</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.dataButton}
          onPress={() => openDrawer('cross')}
        >
          <Text style={styles.dataButtonText}>Cross</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={styles.dataButton}
          onPress={() => openDrawer('vet')}
        >
          <Text style={styles.dataButtonText}>Vet</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.dataButton]}
          onPress={() => openDrawer('notes')}
        >
          <Text style={styles.dataButtonText}>📝</Text>
        </TouchableOpacity>
        <View style={styles.divider} />
        <TouchableOpacity style={styles.actionButton} onPress={onShare}>
          <Text style={styles.actionButtonText}>↗</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.actionButton} onPress={onHelp}>
          <Text style={styles.actionButtonText}>?</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 60,
    backgroundColor: '#fff',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  leftSection: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 0.35,
  },
  hipBadge: {
    backgroundColor: '#ff8c00',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 4,
    marginRight: 15,
  },
  hipText: {
    color: 'white',
    fontSize: 12,
    fontWeight: '600',
  },
  titleSection: {
    flex: 1,
  },
  title: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
  },
  subtitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 2,
  },
  subtitle: {
    fontSize: 12,
    color: '#666',
  },
  separator: {
    fontSize: 10,
    color: '#ccc',
    marginHorizontal: 6,
  },
  pedigreeText: {
    fontSize: 11,
    color: '#888',
    fontStyle: 'italic',
  },
  centerSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    flex: 0.35,
    justifyContent: 'center',
  },
  dividerVertical: {
    width: 1,
    height: 30,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 12,
  },
  dataButton: {
    backgroundColor: '#f0f0f0',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 6,
  },
  dataButtonText: {
    fontSize: 12,
    fontWeight: '500',
    color: '#333',
  },
  rightSection: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    flex: 0.35,
    justifyContent: 'flex-end',
  },
  actionButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#f8f8f8',
    justifyContent: 'center',
    alignItems: 'center',
  },
  actionButtonText: {
    fontSize: 14,
    color: '#333',
    fontWeight: '600',
  },
  divider: {
    width: 1,
    height: 24,
    backgroundColor: '#e0e0e0',
    marginHorizontal: 8,
  },
  disabled: {
    opacity: 0.5,
  },
  disabledText: {
    color: '#999',
  },
});

export default TopBar;