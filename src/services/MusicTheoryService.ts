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
}
