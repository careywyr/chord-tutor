import React from 'react';
import { ChordVariant } from '@/services/FretboardService';
import { Fretboard } from './Fretboard';

interface ChordCardProps {
  variant: ChordVariant;
  selected?: boolean;
  onClick?: () => void;
}

export const ChordCard: React.FC<ChordCardProps> = ({ variant, selected, onClick }) => {
  // Determine display range.
  // Start fret should be a bit before the root/lowest fret.
  const minFret = Math.min(...variant.positions.map(p => p.fret).filter(f => f > 0));
  const maxFret = Math.max(...variant.positions.map(p => p.fret));
  
  // Show at least 5 frets
  let startFret = Math.max(0, minFret - 1);
  // Align startFret to 0 if the chord includes open strings or is low
  if (minFret <= 2) startFret = 0;
  
  const endFret = Math.max(startFret + 5, maxFret + 1);

  return (
    <div 
      onClick={onClick}
      className={`
        border rounded-lg p-4 cursor-pointer transition-all
        ${selected ? 'border-blue-500 ring-2 ring-blue-200 bg-blue-50' : 'border-gray-200 hover:border-blue-300 bg-white'}
      `}
    >
      <div className="flex justify-between items-start mb-2">
        <h3 className="font-bold text-lg text-gray-800">
          {variant.shapeName}
        </h3>
        <div className="flex flex-col items-end">
          <span className="text-xs font-bold text-blue-600 bg-blue-50 px-2 py-1 rounded mb-1">
            根音在 {variant.rootFret} 品
          </span>
          {variant.barreFret !== undefined && (
            <span className="text-[10px] text-gray-500 bg-gray-100 px-1.5 py-0.5 rounded">
              食指横按 {variant.barreFret} 品
            </span>
          )}
        </div>
      </div>
      
      <div className="flex justify-center py-4 min-h-[280px]">
        <Fretboard 
          positions={variant.positions} 
          startFret={startFret} 
          endFret={endFret}
          barreFret={variant.barreFret}
          className="w-full h-full"
        />
      </div>
    </div>
  );
};
