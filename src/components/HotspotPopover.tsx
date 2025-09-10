import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';
import { Hotspot } from '../types';
import { AVAILABLE_TAGS } from '../utils/areaInference';

interface HotspotPopoverProps {
  hotspot: Hotspot;
  onChange: (updates: Partial<Hotspot>) => void;
  onDelete: () => void;
  imageLayout: { width: number; height: number; x: number; y: number };
}

const HotspotPopover: React.FC<HotspotPopoverProps> = ({
  hotspot,
  onChange,
  onDelete,
  imageLayout,
}) => {
  const toggleTag = (tag: string) => {
    const newTags = hotspot.tags.includes(tag)
      ? hotspot.tags.filter(t => t !== tag)
      : [...hotspot.tags, tag];
    onChange({ tags: newTags });
  };
  
  // Calculate popover position
  const popoverX = hotspot.x * imageLayout.width;
  const popoverY = hotspot.y * imageLayout.height;
  
  // Adjust position to keep popover on screen
  const adjustedX = popoverX > imageLayout.width - 340 
    ? popoverX - 320 
    : popoverX + 20;
  const adjustedY = popoverY > imageLayout.height - 400 
    ? popoverY - 380 
    : popoverY + 20;
  
  // Get relevant tags for this area
  const relevantTags = AVAILABLE_TAGS.filter(tag => {
    // Filter tags based on area
    const areaSpecificTags: { [key: string]: string[] } = {
      'knee': ['over at knee', 'back at knee', 'offset knees', 'bench knees', 'tied in below knee'],
      'hock': ['weak hocks', 'sickle hocks', 'cow hocks'],
      'pastern': ['long pasterns', 'short pasterns', 'upright pasterns'],
      'hoof': ['toes-in', 'toes-out'],
      'shoulder': ['good shoulder'],
      'hip': ['good hip'],
      'barrel': ['well balanced', 'long backed', 'short backed'],
      'withers': ['high withers', 'low withers'],
    };
    
    const areaTags = areaSpecificTags[hotspot.area] || [];
    return areaTags.includes(tag) || 
           ['good bone', 'light bone', 'straight walk', 'well balanced'].includes(tag);
  }).slice(0, 8); // Limit to 8 most relevant tags
  
  return (
    <View 
      style={[
        styles.popover,
        {
          position: 'absolute',
          left: adjustedX,
          top: adjustedY,
        }
      ]}
    >
      <View style={styles.header}>
        <Text style={styles.areaLabel}>{hotspot.area.toUpperCase()}</Text>
        <TouchableOpacity onPress={onDelete} style={styles.deleteButton}>
          <Text style={styles.deleteButtonText}>✕</Text>
        </TouchableOpacity>
      </View>
      
      <View style={styles.tagsContainer}>
        {relevantTags.map((tag) => (
          <TouchableOpacity
            key={tag}
            style={[
              styles.tagPill,
              hotspot.tags.includes(tag) && styles.tagPillActive,
            ]}
            onPress={() => toggleTag(tag)}
          >
            <Text 
              style={[
                styles.tagText,
                hotspot.tags.includes(tag) && styles.tagTextActive,
              ]}
            >
              {tag}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
      
      <TextInput
        style={styles.noteInput}
        placeholder="Add note..."
        value={hotspot.note || ''}
        onChangeText={(text) => onChange({ note: text })}
        multiline={false}
        returnKeyType="done"
      />
    </View>
  );
};

const styles = StyleSheet.create({
  popover: {
    width: 320,
    maxHeight: 400,
    backgroundColor: 'white',
    borderRadius: 12,
    padding: 12,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 5,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  areaLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    letterSpacing: 0.5,
  },
  deleteButton: {
    width: 24,
    height: 24,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deleteButtonText: {
    fontSize: 18,
    color: '#ff4444',
    fontWeight: 'bold',
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginBottom: 10,
    gap: 6,
  },
  tagPill: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: '#ddd',
    backgroundColor: '#f5f5f5',
  },
  tagPillActive: {
    backgroundColor: '#ff8c00',
    borderColor: '#ff8c00',
  },
  tagText: {
    fontSize: 12,
    color: '#666',
  },
  tagTextActive: {
    color: 'white',
    fontWeight: '500',
  },
  noteInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 10,
    paddingVertical: 8,
    fontSize: 14,
    color: '#333',
    minHeight: 36,
  },
});

export default HotspotPopover;