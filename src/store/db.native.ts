import * as SQLite from 'expo-sqlite';
import { HipNote } from '../types';

const db = SQLite.openDatabaseSync('thorobid.db');

export const initDatabase = async () => {
  await db.execAsync(`
    CREATE TABLE IF NOT EXISTS hip_notes (
      hipId TEXT PRIMARY KEY,
      json TEXT NOT NULL,
      updatedAt INTEGER NOT NULL
    );
  `);
  
  // Seed with example data if empty
  const result = await db.getFirstAsync<{ count: number }>(
    'SELECT COUNT(*) as count FROM hip_notes'
  );
  
  if (result?.count === 0) {
    await seedDatabase();
  }
};

export const seedDatabase = async () => {
  const exampleHip: HipNote = {
    hipId: 'KEESEP-2025-0191',
    barn: '42',
    title: 'DARK BAY OR BROWN FILLY',
    shortlist: false,
    score: 7,
    hotspots: [],
    freeformNotes: 'Well-balanced filly with good bone structure. Nice shoulder angle, strong hindquarters.',
    updatedAt: Date.now(),
  };
  
  await saveHip(exampleHip);
};

export const loadHip = async (hipId: string): Promise<HipNote | null> => {
  try {
    const result = await db.getFirstAsync<{ json: string }>(
      'SELECT json FROM hip_notes WHERE hipId = ?',
      [hipId]
    );
    
    if (result) {
      return JSON.parse(result.json);
    }
    return null;
  } catch (error) {
    console.error('Error loading hip:', error);
    return null;
  }
};

export const saveHip = async (hip: HipNote): Promise<void> => {
  try {
    const json = JSON.stringify(hip);
    await db.runAsync(
      'INSERT OR REPLACE INTO hip_notes (hipId, json, updatedAt) VALUES (?, ?, ?)',
      [hip.hipId, json, hip.updatedAt]
    );
  } catch (error) {
    console.error('Error saving hip:', error);
  }
};

export const getAllHips = async (): Promise<HipNote[]> => {
  try {
    const results = await db.getAllAsync<{ json: string }>(
      'SELECT json FROM hip_notes ORDER BY updatedAt DESC'
    );
    
    return results.map(r => JSON.parse(r.json));
  } catch (error) {
    console.error('Error loading all hips:', error);
    return [];
  }
};