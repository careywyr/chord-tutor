import React, { useState, useMemo } from 'react';
import { MusicTheoryService } from '@/services/MusicTheoryService';
import { Fretboard } from '@/presentation/components/Fretboard';
import { Settings, Info } from 'lucide-react';
import { FretboardPosition } from '@/domain/music';

export const IntervalExplorerPage: React.FC = () => {
  const [targetString, setTargetString] = useState(0); // 0 = Low E
  const [targetFret, setTargetFret] = useState(5); // A on Low E
  const [showIntervals, setShowIntervals] = useState(true);

  const positions = useMemo(() => {
    return MusicTheoryService.getNeighbors(targetString, targetFret);
  }, [targetString, targetFret]);

  const targetNote = useMemo(() => {
    return MusicTheoryService.getNoteAtPosition(targetString, targetFret);
  }, [targetString, targetFret]);

  const renderNote = (pos: FretboardPosition) => {
    const noteName = pos.note;
    // For root, just show note name (or Root label)
    if (pos.isRoot) {
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-sm font-bold">{noteName}</span>
          <span className="text-[9px] opacity-90 uppercase">Root</span>
        </div>
      );
    }
    
    // For others
    const intervalName = pos.interval !== undefined ? MusicTheoryService.getIntervalName(pos.interval) : '';
    
    if (showIntervals) {
      return (
        <div className="flex flex-col items-center leading-none">
          <span className="text-xs font-bold">{intervalName}</span>
          <span className="text-[9px] opacity-80">{noteName}</span>
        </div>
      );
    } else {
      return (
         <div className="flex flex-col items-center leading-none">
          <span className="text-sm font-bold">{noteName}</span>
          {intervalName && <span className="text-[8px] opacity-80">{intervalName}</span>}
        </div>
      );
    }
  };

  // Determine view range
  const startFret = Math.max(0, targetFret - 2);
  const endFret = targetFret + 2;

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2">音程探查器</h1>
        <p className="text-gray-600">选择一个目标音，查看相邻弦和品位的音程关系。</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        {/* Controls */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex items-center gap-2 mb-6 text-blue-600">
            <Settings size={20} />
            <h2 className="text-lg font-semibold">设置</h2>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                弦 (String)
              </label>
              <div className="flex justify-between gap-1">
                {[0, 1, 2, 3, 4, 5].map((s) => (
                  <button
                    key={s}
                    onClick={() => setTargetString(s)}
                    className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors
                      ${targetString === s 
                        ? 'bg-blue-600 text-white shadow-md' 
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                      }`}
                  >
                    {6 - s}
                  </button>
                ))}
              </div>
              <p className="text-xs text-gray-400 mt-1 flex justify-between">
                <span>Low E (6)</span>
                <span>High E (1)</span>
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                品位 (Fret): <span className="text-blue-600 font-bold text-lg">{targetFret}</span>
              </label>
              <input
                type="range"
                min="0"
                max="15"
                value={targetFret}
                onChange={(e) => setTargetFret(parseInt(e.target.value))}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-gray-400 mt-1">
                <span>0 (Open)</span>
                <span>15</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-sm font-medium text-gray-700">显示模式</span>
              <button
                onClick={() => setShowIntervals(!showIntervals)}
                className="text-sm px-3 py-1 rounded-full bg-blue-50 text-blue-600 font-medium hover:bg-blue-100 transition-colors"
              >
                {showIntervals ? '主显音程 (Intervals)' : '主显音名 (Notes)'}
              </button>
            </div>
            <p className="text-xs text-gray-400 mt-[-10px]">
              * 无论选择哪种模式，都会同时显示音名和音程。
            </p>
          </div>
        </div>

        {/* Fretboard Display */}
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex flex-col">
          <div className="mb-4 text-center">
            <span className="text-sm text-gray-500 block mb-1">目标音</span>
            <div className="text-2xl font-bold text-red-500">{targetNote}</div>
            <div className="text-xs text-gray-400">
              String {6 - targetString}, Fret {targetFret}
            </div>
          </div>

          <Fretboard
            positions={positions}
            startFret={startFret}
            endFret={endFret}
            renderNote={renderNote}
            className="rounded-lg border border-gray-100 w-full"
          />

          <div className="mt-6 w-full">
            <div className="flex items-center gap-2 mb-3 text-gray-500 text-sm">
              <Info size={16} />
              <span className="font-medium">图例</span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-red-500 shadow-sm border-2 border-white flex-shrink-0"></div>
                <span>根音 (Root)</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-6 h-6 rounded-full bg-blue-600 shadow-sm border-2 border-white flex-shrink-0"></div>
                <span>相邻音 (Neighbor)</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Interval Reference Table */}
      <div className="mt-12 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
          <Info size={20} className="text-blue-600" />
          音程符号说明 (Interval Guide)
          <span className="ml-auto text-sm font-normal text-gray-500">
            Based on Root: <span className="font-bold text-red-500">{targetNote}</span>
          </span>
        </h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {[
            { symbol: 'R', name: 'Root', cn: '根音', semi: 0 },
            { symbol: 'm2', name: 'Minor 2nd', cn: '小二度', semi: 1 },
            { symbol: 'M2', name: 'Major 2nd', cn: '大二度', semi: 2 },
            { symbol: 'm3', name: 'Minor 3rd', cn: '小三度', semi: 3 },
            { symbol: 'M3', name: 'Major 3rd', cn: '大三度', semi: 4 },
            { symbol: 'P4', name: 'Perfect 4th', cn: '纯四度', semi: 5 },
            { symbol: 'd5', name: 'Diminished 5th', cn: '减五度', semi: 6 },
            { symbol: 'P5', name: 'Perfect 5th', cn: '纯五度', semi: 7 },
            { symbol: 'm6', name: 'Minor 6th', cn: '小六度', semi: 8 },
            { symbol: 'M6', name: 'Major 6th', cn: '大六度', semi: 9 },
            { symbol: 'm7', name: 'Minor 7th', cn: '小七度', semi: 10 },
            { symbol: 'M7', name: 'Major 7th', cn: '大七度', semi: 11 },
          ].map((item) => {
             const note = MusicTheoryService.transpose(targetNote, item.semi);
             return (
              <div key={item.symbol} className="p-3 bg-gray-50 rounded-lg border border-gray-100 flex flex-col">
                <div className="flex justify-between items-center mb-1">
                  <span className="font-bold text-blue-600 text-lg">{item.symbol}</span>
                  <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-0.5 rounded-full">{note}</span>
                </div>
                <div className="text-sm font-medium text-gray-800">{item.cn}</div>
                <div className="text-xs text-gray-500">{item.name}</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
