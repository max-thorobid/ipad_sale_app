export type Area =
  | 'head' | 'neck' | 'shoulder' | 'withers' | 'barrel' | 'hip' | 'stifle'
  | 'hock' | 'knee' | 'fetlock' | 'pastern' | 'hoof' | 'forearm' | 'gaskin';

export interface Hotspot {
  id: string;
  x: number; // 0..1 relative to image width
  y: number; // 0..1 relative to image height
  area: Area;
  tags: string[];
  note?: string;
  createdAt: number;
}

export interface HipNote {
  hipId: string;         // e.g., "KEESEP-2025-0191"
  barn: string;
  title: string;         // catalog title
  shortlist: string;     // Name of shortlist or empty string
  hotspots: Hotspot[];
  freeformNotes: string; // multiline
  updatedAt: number;
}

export interface MockData {
  pedigree: {
    sire: string;
    dam: string;
    damSire: string;
    siblings: Array<{name: string; achievement: string}>;
  };
  crossStats: {
    stakesWinners: number;
    stakesHorses: number;
    winners: number;
    starters: number;
  };
  roi: {
    avgSalesPrice: string;
    avgEarnings: string;
    roi: string;
  };
  vet: {
    date: string;
    repository: string;
    notes: string[];
  };
}