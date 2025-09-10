import React, { useEffect, useState } from 'react';
import {
  View,
  StyleSheet,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  Alert,
  Modal,
  Text,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useHipStore } from '../store/useHipStore';
import { initDatabase } from '../store/db.web';
import TopBar from '../components/TopBar';
import HorseCanvas from '../components/HorseCanvas';
import RightDrawer from '../components/RightDrawer';

const HipScreen: React.FC = () => {
  const [showShareModal, setShowShareModal] = useState(false);
  const { 
    currentHip, 
    loadHipData
  } = useHipStore();
  
  useEffect(() => {
    const setup = async () => {
      await initDatabase();
      await loadHipData('KEESEP-2025-0191');
    };
    setup();
  }, []);
  
  const handleShare = () => {
    setShowShareModal(true);
  };
  
  
  const handleHelp = () => {
    Alert.alert(
      'Help',
      'Tips:\n• Tap on the horse to add hotspots\n• Tap a hotspot to edit tags and notes\n• Use pinch to zoom in/out\n• Toggle shortlist and adjust score on the right\n• Write notes below the image'
    );
  };
  
  const getShareSummary = () => {
    if (!currentHip) return '';
    
    let summary = `Hip ${currentHip.hipId}\n`;
    summary += `${currentHip.title}\n`;
    summary += `Barn ${currentHip.barn}\n\n`;
    summary += `Shortlist: ${currentHip.shortlist || 'None'}\n\n`;
    
    if (currentHip.hotspots.length > 0) {
      summary += 'Hotspots:\n';
      currentHip.hotspots.forEach((h) => {
        summary += `• ${h.area}: `;
        if (h.tags.length > 0) {
          summary += h.tags.join(', ');
        }
        if (h.note) {
          summary += ` - ${h.note}`;
        }
        summary += '\n';
      });
      summary += '\n';
    }
    
    if (currentHip.freeformNotes) {
      summary += `Notes:\n${currentHip.freeformNotes}`;
    }
    
    return summary;
  };
  
  if (!currentHip) {
    return (
      <View style={styles.loadingContainer}>
        <Text>Loading...</Text>
      </View>
    );
  }
  
  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <TopBar
        onShare={handleShare}
        onHelp={handleHelp}
      />
      
      <View style={styles.mainContent}>
        <HorseCanvas />
      </View>
      
      <RightDrawer />
      
      {/* Share Modal */}
      <Modal
        visible={showShareModal}
        animationType="slide"
        transparent
        onRequestClose={() => setShowShareModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <View style={styles.modalHeader}>
              <Text style={styles.modalTitle}>Share Summary</Text>
              <TouchableOpacity 
                onPress={() => setShowShareModal(false)}
                style={styles.modalCloseButton}
              >
                <Text style={styles.modalCloseText}>✕</Text>
              </TouchableOpacity>
            </View>
            <ScrollView style={styles.modalBody}>
              <Text style={styles.summaryText}>{getShareSummary()}</Text>
            </ScrollView>
            <View style={styles.modalFooter}>
              <TouchableOpacity 
                style={styles.shareButton}
                onPress={() => {
                  Alert.alert('Share', 'Summary would be shared via email/text');
                  setShowShareModal(false);
                }}
              >
                <Text style={styles.shareButtonText}>Share</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainContent: {
    flex: 1,
    position: 'relative',
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    width: '80%',
    maxWidth: 600,
    backgroundColor: 'white',
    borderRadius: 12,
    overflow: 'hidden',
    maxHeight: '80%',
  },
  modalHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    borderBottomWidth: 1,
    borderBottomColor: '#e0e0e0',
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
  },
  modalCloseButton: {
    width: 30,
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalCloseText: {
    fontSize: 20,
    color: '#666',
  },
  modalBody: {
    padding: 20,
    maxHeight: 400,
  },
  summaryText: {
    fontSize: 14,
    color: '#333',
    lineHeight: 20,
  },
  modalFooter: {
    padding: 20,
    borderTopWidth: 1,
    borderTopColor: '#e0e0e0',
  },
  shareButton: {
    backgroundColor: '#ff8c00',
    paddingHorizontal: 24,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  shareButtonText: {
    color: 'white',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default HipScreen;