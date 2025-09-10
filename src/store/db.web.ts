// Web version of database - uses in-memory storage
import { HipNote } from '../types';

let memoryStore: { [key: string]: HipNote } = {};

export const initDatabase = async () => {
  // Seed with example data if empty
  if (Object.keys(memoryStore).length === 0) {
    await seedDatabase();
  }
};

export const seedDatabase = async () => {
  const exampleHip: HipNote = {
    hipId: 'KEESEP-2025-0191',
    barn: '42',
    title: 'DARK BAY OR BROWN FILLY',
    shortlist: '',
    hotspots: [],
    freeformNotes: 'Well-balanced filly with good bone structure. Nice shoulder angle, strong hindquarters.',
    updatedAt: Date.now(),
  };
  
  await saveHip(exampleHip);
};

export const loadHip = async (hipId: string): Promise<HipNote | null> => {
  return memoryStore[hipId] || null;
};

export const saveHip = async (hip: HipNote): Promise<void> => {
  memoryStore[hip.hipId] = hip;
};

export const getAllHips = async (): Promise<HipNote[]> => {
  return Object.values(memoryStore).sort((a, b) => b.updatedAt - a.updatedAt);
};