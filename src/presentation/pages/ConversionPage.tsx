import React, { useState, useEffect } from 'react';
import { Note, ChordQuality } from '@/domain/music';
import { FretboardService, ChordVariant } from '@/services/FretboardService';
import { ChordCard } from '@/presentation/components/ChordCard';
import { BookOpen, Music2, ArrowDown } from 'lucide-react';

// Define Diatonic Chords for C Major Scale
const DIATONIC_CHORDS: Array<{
  degree: string;
  root: Note;
  quality: ChordQuality;
  label: string;
  description: string;
}> = [
  { 
    degree: 'I', root: 'C', quality: 'Major', label: 'C Major', 
    description: 'C 大调的主和弦 (Tonic)。最稳定的开始和结束。' 
  },
  { 
    degree: 'ii', root: 'D', quality: 'Minor', label: 'Dm', 
    description: '二级小和弦。通常用于连接 IV 级或 V 级。试着在 5 品用 Am 指型按按看。' 
  },
  { 
    degree: 'iii', root: 'E', quality: 'Minor', label: 'Em', 
    description: '三级小和弦。听起来比较忧伤。在 7 品用 Am 指型，或者 12 品用 Em 指型。' 
  },
  { 
    degree: 'IV', root: 'F', quality: 'Major', label: 'F Major', 
    description: '四级下属和弦 (Subdominant)。如果你能按好 1 品的大横按，恭喜你入门了！' 
  },
  { 
    degree: 'V', root: 'G', quality: 'Major', label: 'G Major', 
    description: '五级属和弦 (Dominant)。它强烈倾向于回到 C 和弦。在 3 品用 E 指型是个好选择。' 
  },
  { 
    degree: 'vi', root: 'A', quality: 'Minor', label: 'Am', 
    description: '六级关系小和弦。C 大调悲伤的亲戚。5 品的 Em 指型非常经典。' 
  },
];

export const ConversionPage: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [variants, setVariants] = useState<ChordVariant[]>([]);
  
  const currentChord = DIATONIC_CHORDS[activeIndex];

  useEffect(() => {
    // Generate variants for the currently selected chord
    const result = FretboardService.generateChordVariants(currentChord.root, currentChord.quality);
    setVariants(result);
  }, [activeIndex]);

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <header className="mb-10 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">C 大调顺阶和弦 (1-6 级) 转换图鉴</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          点击下方的级数，探索该和弦在吉他指板上的各种“分身”。
        </p>
      </header>

      {/* Diatonic Navigation */}
      <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-4 mb-10">
        {DIATONIC_CHORDS.map((chord, idx) => (
          <button
            key={chord.degree}
            onClick={() => setActiveIndex(idx)}
            className={`flex flex-col items-center p-4 rounded-xl border-2 transition-all
              ${activeIndex === idx 
                ? 'border-blue-500 bg-blue-50 shadow-md transform scale-105' 
                : 'border-gray-100 bg-white hover:border-blue-200 hover:bg-gray-50'}
            `}
          >
            <span className={`text-xs font-bold px-2 py-1 rounded mb-2
               ${activeIndex === idx ? 'bg-blue-200 text-blue-800' : 'bg-gray-100 text-gray-500'}`
            }>
              {chord.degree} 级
            </span>
            <span className={`text-xl font-bold ${activeIndex === idx ? 'text-blue-700' : 'text-gray-700'}`}>
              {chord.label}
            </span>
          </button>
        ))}
      </div>

      {/* Active Chord Details */}
      <div className="animate-in fade-in duration-500">
        <div className="bg-gradient-to-br from-slate-900 to-slate-800 rounded-2xl p-8 text-white mb-10 shadow-xl">
          <div className="flex items-start justify-between flex-col md:flex-row gap-6">
            <div>
              <div className="flex items-center gap-3 mb-2">
                 <h2 className="text-4xl font-bold">{currentChord.root} <span className="text-2xl font-normal opacity-80">{currentChord.quality}</span></h2>
                 <span className="px-3 py-1 rounded-full border border-white/30 text-sm">
                   {currentChord.degree} 级
                 </span>
              </div>
              <p className="text-slate-300 text-lg leading-relaxed max-w-xl">
                {currentChord.description}
              </p>
            </div>
            <Music2 size={64} className="text-white/10 hidden md:block" />
          </div>
        </div>

        {/* Variants Grid */}
        <div>
          <h3 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-2">
            <BookOpen className="text-blue-600"/>
            {currentChord.label} 的所有 CAGED 形态
          </h3>
          
          {variants.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {variants.map((v, i) => (
                <div key={i} className="group">
                  <div className="mb-2 flex items-center justify-between px-1">
                     <span className="text-sm font-bold text-gray-500">
                       {v.shapeName}
                     </span>
                     {v.rootFret === 0 ? (
                       <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded">Open / 开放</span>
                     ) : (
                       <span className="text-xs bg-amber-100 text-amber-700 px-2 py-0.5 rounded">Barre / 封闭</span>
                     )}
                  </div>
                  <ChordCard variant={v} />
                  <div className="mt-2 text-center text-xs text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity">
                    根音在 {v.rootFret} 品
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-xl border-2 border-dashed">
               <p className="text-gray-400">暂无数据</p>
            </div>
          )}
        </div>
      </div>
      
      {/* Hint */}
      <div className="mt-16 text-center text-gray-400 text-sm flex flex-col items-center">
        <ArrowDown className="animate-bounce mb-2" />
        <p>试着切换上面的级数，观察不同和弦在指板上的分布规律</p>
      </div>
    </div>
  );
};
