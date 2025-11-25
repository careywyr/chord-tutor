import { 
  Note, 
  ChordQuality, 
  CAGED_SHAPES, 
  CAGED_MINOR_SHAPES,
  STANDARD_TUNING, 
  FretboardPosition, 
  ChordShape
} from '../domain/music';
import { MusicTheoryService } from './MusicTheoryService';

export interface ChordVariant {
  shapeName: string;
  rootFret: number;
  positions: FretboardPosition[];
  barreFret?: number; // If the shape requires a barre, where is it?
}

export class FretboardService {
  
  // Find all occurrences of a note on a specific string within fret range
  static findNoteOnString(stringIndex: number, note: Note, maxFret: number = 15): number[] {
    const indices: number[] = [];
    for (let fret = 0; fret <= maxFret; fret++) {
      if (MusicTheoryService.getNoteAtPosition(stringIndex, fret) === note) {
        indices.push(fret);
      }
    }
    return indices;
  }

  // Generate playable chord variants for a given root and quality using CAGED
  static generateChordVariants(root: Note, quality: ChordQuality): ChordVariant[] {
    const variants: ChordVariant[] = [];
    
    // Select appropriate shapes based on chord quality
    // Currently supporting Major and Minor
    let shapes: ChordShape[] = [];
    if (quality === 'Major') {
      shapes = CAGED_SHAPES;
    } else if (quality === 'Minor') {
      shapes = CAGED_MINOR_SHAPES;
    } else {
      // Fallback or TODO for 7th chords
      return [];
    }

    shapes.forEach(shape => {
      // Find where the root note is on the shape's root string
      const possibleRootFrets = this.findNoteOnString(shape.rootString, root, 12); // Search up to 12th fret

      possibleRootFrets.forEach(rootFret => {
        const positions: FretboardPosition[] = [];
        let isValid = true;

        // Calculate positions for each string based on shape offsets
        for (let strIndex = 0; strIndex < 6; strIndex++) {
          const offset = shape.offsets[strIndex];
          
          if (offset === -99) {
            // Muted string
            continue;
          }

          const absoluteFret = rootFret + offset;

          // Check if fret is valid (>= 0)
          if (absoluteFret < 0) {
            isValid = false;
            break;
          }

          positions.push({
            stringIndex: strIndex,
            fret: absoluteFret,
            note: MusicTheoryService.getNoteAtPosition(strIndex, absoluteFret),
            isRoot: strIndex === shape.rootString
          });
        }

        if (isValid) {
          // Determine if this needs a barre visual
          // Generally E-based and A-based shapes (Major or Minor) use barres when moved up
          const needsBarre = rootFret > 0 && (
            shape.name.includes('E-Shape') || 
            shape.name.includes('A-Shape') || 
            shape.name.includes('Em-Shape') || 
            shape.name.includes('Am-Shape')
          );

          variants.push({
            shapeName: shape.name,
            rootFret: rootFret,
            positions: positions,
            barreFret: needsBarre ? rootFret : undefined
          });
        }
      });
    });

    // Sort by root fret position (low to high)
    return variants.sort((a, b) => a.rootFret - b.rootFret);
  }
}
