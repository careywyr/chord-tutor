import { Note } from '@/domain/music';
import { FretboardService, ChordVariant } from './FretboardService';

export interface QuizQuestion {
  id: string;
  type: 'MATCH_SHAPE';
  targetRoot: Note;
  sourceVariant: ChordVariant; // Source chord (e.g. Open D)
  targetShapeName: string;     // Target shape to find (e.g. A-Shape)
  correctVariant: ChordVariant;
  options: ChordVariant[];     // 4 options
}

export class QuizService {
  
  static generateQuestion(): QuizQuestion {
    // 1. Pick a random root from simple keys (C, D, E, F, G, A)
    const roots: Note[] = ['C', 'D', 'E', 'F', 'G', 'A'];
    const root = roots[Math.floor(Math.random() * roots.length)];
    
    // 2. Generate all variants for this root
    const allVariants = FretboardService.generateChordVariants(root, 'Major');
    
    // 3. Pick a "Source" (Open or lowest fret)
    const source = allVariants[0]; // Assumes sorted by fret
    
    // 4. Pick a "Target" (Barre chord, E or A shape, different from source)
    const barreTargets = allVariants.filter(v => 
      v !== source && 
      v.rootFret > 0 && 
      (v.shapeName === 'E-Shape' || v.shapeName === 'A-Shape')
    );
    
    // If no valid barre targets (unlikely), retry
    if (barreTargets.length === 0) return this.generateQuestion();
    
    const target = barreTargets[Math.floor(Math.random() * barreTargets.length)];
    
    // 5. Generate Distractors
    const options: ChordVariant[] = [target];
    
    // Strategy: Mix of:
    // - Same shape, but different root (visual distractor)
    // - Same root, but different shape (conceptual distractor)
    
    const otherRoots = roots.filter(r => r !== root);
    
    // Distractor Set 1: Same shape, different roots (Wrong Position)
    const d1Root = otherRoots[Math.floor(Math.random() * otherRoots.length)];
    const d1Variants = FretboardService.generateChordVariants(d1Root, 'Major')
        .filter(v => v.shapeName === target.shapeName);
    
    // Distractor Set 2: Same root, different shapes (Wrong Shape)
    const d2Variants = allVariants.filter(v => v.shapeName !== target.shapeName && v.rootFret !== source.rootFret);

    // Distractor Set 3: Random valid chords
    const d3Root = otherRoots[Math.floor(Math.random() * otherRoots.length)];
    const d3Variants = FretboardService.generateChordVariants(d3Root, 'Major');

    const pool = [...d1Variants, ...d2Variants, ...d3Variants];
    
    while (options.length < 4 && pool.length > 0) {
      const idx = Math.floor(Math.random() * pool.length);
      const d = pool.splice(idx, 1)[0];
      
      // Ensure uniqueness in options
      const exists = options.some(o => o.rootFret === d.rootFret && o.shapeName === d.shapeName);
      if (!exists) {
        options.push(d);
      }
    }
    
    // Shuffle options
    const shuffledOptions = options.sort(() => Math.random() - 0.5);
    
    return {
      id: Math.random().toString(36).substring(7),
      type: 'MATCH_SHAPE',
      targetRoot: root,
      sourceVariant: source,
      targetShapeName: target.shapeName,
      correctVariant: target,
      options: shuffledOptions
    };
  }
}
