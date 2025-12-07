import React from 'react';
import { FretboardPosition } from '@/domain/music';
import { cn } from '@/infrastructure/utils';

interface FretboardProps {
  positions: FretboardPosition[];
  startFret?: number;
  endFret?: number;
  barreFret?: number;
  className?: string;
  renderNote?: (pos: FretboardPosition) => React.ReactNode;
}

export const Fretboard: React.FC<FretboardProps> = ({ 
  positions, 
  startFret = 0, 
  endFret = 5, // Show fewer frets for vertical view usually
  barreFret,
  className,
  renderNote
}) => {
  // Ensure at least 4 frets are shown for context
  const safeEndFret = Math.max(endFret, startFret + 3);
  const totalFrets = safeEndFret - startFret + 1;
  
  const visiblePositions = positions.filter(p => p.fret >= startFret && p.fret <= safeEndFret);

  return (
    <div className={cn("relative bg-white pl-14 pr-4 py-4 select-none flex justify-center w-full", className)}>
      <div className="relative w-full max-w-[300px] aspect-[4/5]">
        
        {/* Nut (Top bar) - Only if starting at fret 0 */}
        {startFret === 0 && (
          <div className="absolute top-0 left-0 right-0 h-2 bg-stone-800 z-10" />
        )}

        {/* Main Board Container */}
        <div className={cn("relative w-full h-full border-x-2 border-b-2 border-stone-300", startFret > 0 ? "border-t-2" : "")}>
          
          {/* Vertical Strings (6 strings) */}
          <div className="absolute inset-0 flex justify-between px-[1px]">
            {[0, 1, 2, 3, 4, 5].map((stringIndex) => (
              <div key={stringIndex} className="relative h-full w-[1px] flex flex-col items-center">
                <div className="h-full w-[1px] bg-stone-400" />
              </div>
            ))}
          </div>

          {/* Horizontal Frets */}
          <div className="absolute inset-0 flex flex-col">
            {Array.from({ length: totalFrets }).map((_, i) => (
              <div key={i} className="flex-1 border-b border-stone-300 relative w-full">
                {/* Fret Number Label (Left side) */}
                <span className="absolute left-[-3.5rem] top-[50%] -translate-y-1/2 text-xs text-stone-400 font-mono w-8 text-right pr-2">
                  {startFret + i + 1}
                </span>
                
                {/* Single Dot Markers (3, 5, 7, 9) */}
                {[3, 5, 7, 9].includes(startFret + i + 1) && (
                  <div className="absolute left-[50%] top-[50%] w-3 h-3 rounded-full bg-stone-100 -translate-x-1/2 -translate-y-1/2 z-0" />
                )}
                {/* Double Dot Markers (12) */}
                {(startFret + i + 1) === 12 && (
                  <div className="absolute left-[50%] top-[50%] flex gap-4 -translate-x-1/2 -translate-y-1/2 z-0">
                     <div className="w-3 h-3 rounded-full bg-stone-100" />
                     <div className="w-3 h-3 rounded-full bg-stone-100" />
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Content Layer (Dots & Barre) */}
          <div className="absolute inset-0">
             {/* Barre Visual */}
             {barreFret && barreFret >= startFret && barreFret <= safeEndFret && (
                <div 
                  className="absolute bg-blue-500 opacity-20 rounded-full z-10"
                  style={{
                    top: `${((barreFret - startFret - 1) / totalFrets) * 100 + (100/totalFrets)/2}%`,
                    left: '-5%', 
                    right: '-5%',
                    height: `${60/totalFrets}%`, 
                    transform: 'translateY(-50%)'
                  }}
                />
             )}

             {visiblePositions.map((pos, idx) => {
               const relativeFret = pos.fret - startFret;
               const isVisible = relativeFret >= 0;
               if (!isVisible) return null;

               const isOpen = pos.fret === 0;
               
               const leftPercent = (pos.stringIndex / 5) * 100;
               
               const topPercent = isOpen
                  ? -6 // Above nut
                  : ((relativeFret - 1) / totalFrets) * 100 + (100/totalFrets)/2;

               return (
                 <div 
                    key={idx}
                    className={cn(
                      "absolute w-11 h-11 rounded-full flex flex-col items-center justify-center text-xs font-bold shadow-md z-20 border-2 border-white",
                      pos.isRoot ? "bg-red-500 text-white" : "bg-blue-600 text-white",
                      isOpen ? "bg-white text-stone-800 border-stone-800 border-2" : ""
                    )}
                    style={{ 
                      left: `${leftPercent}%`, 
                      top: `${topPercent}%`,
                      transform: 'translate(-50%, -50%)' 
                    }}
                 >
                   {renderNote ? renderNote(pos) : pos.note}
                 </div>
               );
             })}
          </div>
        </div>

        {/* String Names at Bottom */}
        <div className="absolute -bottom-6 left-0 right-0 flex justify-between text-xs text-stone-400 font-mono px-[1px]">
           {['E','A','D','G','B','E'].map((n, i) => <span key={i}>{n}</span>)}
        </div>
      </div>
    </div>
  );
};
