import { NOTES, Note, ChordQuality, CHORD_FORMULAS, FretboardPosition, STANDARD_TUNING } from '../domain/music';

export class MusicTheoryService {
  
  // Get index of a note in the chromatic scale
  static getNoteIndex(note: Note): number {
    return NOTES.indexOf(note);
  }

  // Get note from index (handling wrap around)
  static getNoteFromIndex(index: number): Note {
    return NOTES[(index % 12 + 12) % 12];
  }

  // Transpose a note by semitones
  static transpose(note: Note, semitones: number): Note {
    const idx = this.getNoteIndex(note);
    return this.getNoteFromIndex(idx + semitones);
  }

  // Get all notes in a chord
  static getChordNotes(root: Note, quality: ChordQuality): Note[] {
    const formula = CHORD_FORMULAS[quality];
    return formula.intervals.map(interval => this.transpose(root, interval));
  }

  // Get note at a specific string and fret
  static getNoteAtPosition(stringIndex: number, fret: number): Note {
    const openStringNote = STANDARD_TUNING[stringIndex];
    return this.transpose(openStringNote, fret);
  }

  static getIntervalName(semitones: number): string {
    const intervals = [
      'R', 'm2', 'M2', 'm3', 'M3', 'P4', 'd5/A4', 'P5', 'm6', 'M6', 'm7', 'M7'
    ];
    return intervals[semitones % 12];
  }

  static getNeighbors(centerString: number, centerFret: number): FretboardPosition[] {
    const positions: FretboardPosition[] = [];
    const centerNote = this.getNoteAtPosition(centerString, centerFret);
    const centerNoteIdx = this.getNoteIndex(centerNote);

    // Range: Adjacent strings (+/- 1) and frets (+/- 2)
    // You can adjust the range here.
    const minString = Math.max(0, centerString - 1);
    const maxString = Math.min(5, centerString + 1);
    const minFret = Math.max(0, centerFret - 2);
    const maxFret = centerFret + 2; // Upper bound can go high, usually limited by view

    for (let s = minString; s <= maxString; s++) {
      for (let f = minFret; f <= maxFret; f++) {
        // Skip the center itself? No, include it as Root.
        const note = this.getNoteAtPosition(s, f);
        const noteIdx = this.getNoteIndex(note);
        
        // Calculate semitones relative to center (Root)
        // We handle wrap around logic: (noteIdx - centerIdx + 12) % 12
        const semitones = (noteIdx - centerNoteIdx + 12) % 12;
        
        positions.push({
          stringIndex: s,
          fret: f,
          note: note,
          interval: semitones,
          isRoot: s === centerString && f === centerFret
        });
      }
    }
    return positions;
  }
}
