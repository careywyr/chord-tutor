import React, { useState, useEffect } from 'react';
import { QuizService, QuizQuestion } from '@/services/QuizService';
import { ChordCard } from '@/presentation/components/ChordCard';
import { CheckCircle, XCircle, ArrowRight, HelpCircle, RefreshCw } from 'lucide-react';
import { ChordVariant } from '@/services/FretboardService';

export const QuizPage: React.FC = () => {
  const [question, setQuestion] = useState<QuizQuestion | null>(null);
  const [selectedVariant, setSelectedVariant] = useState<ChordVariant | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  
  const loadQuestion = () => {
    setQuestion(QuizService.generateQuestion());
    setSelectedVariant(null);
    setIsCorrect(null);
  };

  useEffect(() => {
    loadQuestion();
  }, []);

  const handleAnswer = (variant: ChordVariant) => {
    if (selectedVariant !== null || !question) return; // Prevent changing answer
    
    setSelectedVariant(variant);
    
    // Compare by checking root fret and shape name
    const correct = variant.shapeName === question.correctVariant.shapeName && 
                    variant.rootFret === question.correctVariant.rootFret;
    setIsCorrect(correct);
  };

  if (!question) return <div className="p-12 text-center text-gray-500">加载中...</div>;

  return (
    <div className="container mx-auto p-6 max-w-5xl">
      <div className="mb-8 flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
          <HelpCircle className="text-blue-600"/> 和弦形态挑战
        </h1>
        <button 
          onClick={loadQuestion}
          className="flex items-center gap-2 text-sm text-gray-500 hover:text-blue-600 transition-colors"
        >
          <RefreshCw size={16} /> 跳过 / 下一题
        </button>
      </div>

      {/* Question Section */}
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 mb-8">
        <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12">
          
          {/* Source Chord Display */}
          <div className="flex flex-col items-center">
             <span className="text-sm font-bold text-gray-400 mb-2 uppercase tracking-wider">当前指型</span>
             <div className="w-40 md:w-48 transform scale-90 md:scale-100 origin-top">
               <ChordCard variant={question.sourceVariant} />
             </div>
             <p className="text-center mt-2 font-bold text-gray-700">
               {question.targetRoot} Major (开放/低把位)
             </p>
          </div>

          <div className="hidden md:block text-gray-300">
            <ArrowRight size={48} />
          </div>

          {/* Question Text */}
          <div className="flex-1 text-center md:text-left">
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 leading-tight">
              如何在高把位使用 <span className="text-blue-600 inline-block px-2 py-1 bg-blue-50 rounded-lg border border-blue-100">{question.targetShapeName}</span> 按出这个和弦？
            </h2>
            <p className="text-gray-500 leading-relaxed">
              我们在左边看到的是 {question.targetRoot} 大调的基础形态。
              <br/>
              请在下方的选项中，找出<strong>根音正确</strong>且<strong>指型为 {question.targetShapeName}</strong> 的那个封闭和弦。
            </p>
            
            {selectedVariant && (
               <div className={`mt-6 p-4 rounded-xl flex items-center gap-3 font-bold animate-in fade-in slide-in-from-bottom-2
                 ${isCorrect ? 'bg-green-50 text-green-700 border border-green-200' : 'bg-red-50 text-red-700 border border-red-200'}`}>
                 {isCorrect ? <CheckCircle size={24}/> : <XCircle size={24}/>}
                 {isCorrect 
                   ? '太棒了！回答正确。' 
                   : `回答错误。正确答案是 ${question.correctVariant.rootFret} 品的 ${question.correctVariant.shapeName}。`
                 }
                 
                 {selectedVariant && (
                   <button 
                     onClick={loadQuestion}
                     className="ml-auto px-4 py-2 bg-white rounded-lg text-sm shadow-sm hover:shadow border border-gray-200 text-gray-700"
                   >
                     下一题
                   </button>
                 )}
               </div>
            )}
          </div>
        </div>
      </div>

      {/* Options Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {question.options.map((option, idx) => {
           // Determine styling state
           const isSelected = selectedVariant === option;
           const isCorrectOption = option.shapeName === question.correctVariant.shapeName && option.rootFret === question.correctVariant.rootFret;
           
           let borderClass = 'border-gray-200 hover:border-blue-300';
           let bgClass = 'bg-white';
           
           if (selectedVariant) {
             if (isSelected) {
               borderClass = isCorrect ? 'border-green-500 ring-4 ring-green-100' : 'border-red-500 ring-4 ring-red-100';
               bgClass = isCorrect ? 'bg-green-50' : 'bg-red-50';
             } else if (isCorrectOption && !isCorrect) {
               // Show correct answer if user picked wrong
               borderClass = 'border-green-500 border-dashed opacity-60';
               bgClass = 'bg-green-50/30';
             } else {
               borderClass = 'border-gray-100 opacity-50';
             }
           }

           return (
             <div 
               key={idx}
               onClick={() => handleAnswer(option)}
               className={`relative rounded-xl border-2 transition-all cursor-pointer overflow-hidden ${borderClass} ${bgClass}`}
             >
               <div className="p-1">
                 <ChordCard variant={option} />
               </div>
               {/* Overlay for selection if needed */}
             </div>
           );
        })}
      </div>
    </div>
  );
};
