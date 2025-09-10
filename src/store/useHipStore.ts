import { create } from 'zustand';
import { HipNote, Hotspot } from '../types';
import { saveHip, loadHip } from './db.web';

interface HipStore {
  currentHip: HipNote | null;
  saveTimeoutId: NodeJS.Timeout | null;
  selectedHotspotId: string | null;
  isDrawerOpen: boolean;
  drawerContent: 'pedigree' | 'cross' | 'vet' | 'notes' | null;
  
  // Actions
  loadHipData: (hipId: string) => Promise<void>;
  updateHip: (updates: Partial<HipNote>) => void;
  addHotspot: (hotspot: Hotspot) => void;
  updateHotspot: (id: string, updates: Partial<Hotspot>) => void;
  deleteHotspot: (id: string) => void;
  selectHotspot: (id: string | null) => void;
  updateShortlist: (shortlist: string) => void;
  updateFreeformNotes: (notes: string) => void;
  openDrawer: (content: 'pedigree' | 'cross' | 'vet' | 'notes') => void;
  closeDrawer: () => void;
  
  // Private save method
  debouncedSave: () => void;
}

const SAVE_DEBOUNCE_MS = 500;

export const useHipStore = create<HipStore>((set, get) => ({
  currentHip: null,
  saveTimeoutId: null,
  selectedHotspotId: null,
  isDrawerOpen: false,
  drawerContent: null,
  
  loadHipData: async (hipId: string) => {
    const hip = await loadHip(hipId);
    if (hip) {
      set({ currentHip: hip });
    }
  },
  
  updateHip: (updates) => {
    set((state) => {
      if (!state.currentHip) return state;
      
      const updatedHip = {
        ...state.currentHip,
        ...updates,
        updatedAt: Date.now(),
      };
      
      get().debouncedSave();
      
      return { currentHip: updatedHip };
    });
  },
  
  addHotspot: (hotspot) => {
    set((state) => {
      if (!state.currentHip) return state;
      
      const updatedHip = {
        ...state.currentHip,
        hotspots: [...state.currentHip.hotspots, hotspot],
        updatedAt: Date.now(),
      };
      
      get().debouncedSave();
      
      return { 
        currentHip: updatedHip,
        selectedHotspotId: hotspot.id 
      };
    });
  },
  
  updateHotspot: (id, updates) => {
    set((state) => {
      if (!state.currentHip) return state;
      
      const updatedHip = {
        ...state.currentHip,
        hotspots: state.currentHip.hotspots.map(h => 
          h.id === id ? { ...h, ...updates } : h
        ),
        updatedAt: Date.now(),
      };
      
      get().debouncedSave();
      
      return { currentHip: updatedHip };
    });
  },
  
  deleteHotspot: (id) => {
    set((state) => {
      if (!state.currentHip) return state;
      
      const updatedHip = {
        ...state.currentHip,
        hotspots: state.currentHip.hotspots.filter(h => h.id !== id),
        updatedAt: Date.now(),
      };
      
      get().debouncedSave();
      
      return { 
        currentHip: updatedHip,
        selectedHotspotId: state.selectedHotspotId === id ? null : state.selectedHotspotId
      };
    });
  },
  
  selectHotspot: (id) => {
    set({ selectedHotspotId: id });
  },
  
  updateShortlist: (shortlist) => {
    get().updateHip({ shortlist });
  },
  
  updateFreeformNotes: (notes) => {
    get().updateHip({ freeformNotes: notes });
  },
  
  openDrawer: (content) => {
    set({ isDrawerOpen: true, drawerContent: content });
  },
  
  closeDrawer: () => {
    set({ isDrawerOpen: false, drawerContent: null });
  },
  
  debouncedSave: () => {
    const state = get();
    
    // Clear existing timeout
    if (state.saveTimeoutId) {
      clearTimeout(state.saveTimeoutId);
    }
    
    // Set new timeout
    const timeoutId = setTimeout(async () => {
      const currentHip = get().currentHip;
      if (currentHip) {
        await saveHip(currentHip);
      }
    }, SAVE_DEBOUNCE_MS);
    
    set({ saveTimeoutId: timeoutId });
  },
}));