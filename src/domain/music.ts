export const NOTES = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'] as const;
export type Note = typeof NOTES[number];

export type ChordQuality = 'Major' | 'Minor' | '7' | 'Maj7' | 'm7';

export interface ChordFormula {
  quality: ChordQuality;
  intervals: number[]; 
  label: string; 
}

export const CHORD_FORMULAS: Record<ChordQuality, ChordFormula> = {
  'Major': { quality: 'Major', intervals: [0, 4, 7], label: '' },
  'Minor': { quality: 'Minor', intervals: [0, 3, 7], label: 'm' },
  '7': { quality: '7', intervals: [0, 4, 7, 10], label: '7' },
  'Maj7': { quality: 'Maj7', intervals: [0, 4, 7, 11], label: 'maj7' },
  'm7': { quality: 'm7', intervals: [0, 3, 7, 10], label: 'm7' },
};

export const STANDARD_TUNING: Note[] = ['E', 'A', 'D', 'G', 'B', 'E'];

export interface FretboardPosition {
  stringIndex: number; 
  fret: number; 
  note: Note;
  interval?: number; 
  isRoot?: boolean;
}

export interface ChordShape {
  name: string; 
  rootString: number; // 0-5
  // Offsets relative to the Root Fret. -99 means mute/skip.
  // Array length 6 [LowE, A, D, G, B, HighE]
  offsets: number[]; 
}

export const CAGED_SHAPES: ChordShape[] = [
  // --- MAJOR SHAPES ---
  // E Shape (Root on Low E)
  { name: 'E-Shape', rootString: 0, offsets: [0, 2, 2, 1, 0, 0] },
  // A Shape (Root on A)
  { name: 'A-Shape', rootString: 1, offsets: [-99, 0, 2, 2, 2, 0] },
  // D Shape (Root on D)
  { name: 'D-Shape', rootString: 2, offsets: [-99, -99, 0, 2, 3, 2] },
  // C Shape (Root on A)
  { name: 'C-Shape', rootString: 1, offsets: [-99, 0, -1, -3, -2, -3] },
  // G Shape (Root on Low E)
  { name: 'G-Shape', rootString: 0, offsets: [0, -1, -3, -3, -3, 0] }
];

export const CAGED_MINOR_SHAPES: ChordShape[] = [
  // --- MINOR SHAPES ---
  // Em Shape (Root on Low E) - Most common minor barre
  // Open Em: 0 2 2 0 0 0
  { name: 'Em-Shape', rootString: 0, offsets: [0, 2, 2, 0, 0, 0] },
  
  // Am Shape (Root on A) - Very common minor barre
  // Open Am: x 0 2 2 1 0
  { name: 'Am-Shape', rootString: 1, offsets: [-99, 0, 2, 2, 1, 0] },
  
  // Dm Shape (Root on D)
  // Open Dm: x x 0 2 3 1
  { name: 'Dm-Shape', rootString: 2, offsets: [-99, -99, 0, 2, 3, 1] }
  
  // Gm and Cm shapes are physically difficult to barre fully and usually simplified to Em/Am shapes, 
  // so we omit them for the "Practical" tutor to avoid confusing users with impossible fingerings.
];
