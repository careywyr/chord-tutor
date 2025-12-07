import React, { useState } from 'react';
import { ConversionPage } from '@/presentation/pages/ConversionPage';
import { QuizPage } from '@/presentation/pages/QuizPage';
import { IntervalExplorerPage } from '@/presentation/pages/IntervalExplorerPage';
import { BookOpen, GraduationCap, Activity } from 'lucide-react';

function App() {
  const [activeTab, setActiveTab] = useState<'learn' | 'quiz' | 'intervals'>('learn');

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-900 flex flex-col">
      {/* Navigation */}
      <nav className="bg-white shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-6 h-16 flex items-center justify-between">
          <div className="text-xl font-bold text-blue-600 flex items-center gap-2">
             🎸 ChordMaster
          </div>
          
          <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg">
            <button 
              onClick={() => setActiveTab('learn')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'learn' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <BookOpen size={16} /> 学习与转换
            </button>
            <button 
              onClick={() => setActiveTab('intervals')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'intervals' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <Activity size={16} /> 音程探查
            </button>
            <button 
              onClick={() => setActiveTab('quiz')}
              className={`px-4 py-2 rounded-md text-sm font-medium transition-all flex items-center gap-2
                ${activeTab === 'quiz' ? 'bg-white text-blue-600 shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              <GraduationCap size={16} /> 挑战测试
            </button>
          </div>
        </div>
      </nav>

      {/* Content */}
      <main className="flex-1">
        {activeTab === 'learn' && <ConversionPage />}
        {activeTab === 'intervals' && <IntervalExplorerPage />}
        {activeTab === 'quiz' && <QuizPage />}
      </main>
      
      <footer className="py-6 text-center text-gray-400 text-sm">
        © 2024 Guitar Chord Tutor. Built with React & TypeScript.
      </footer>
    </div>
  );
}

export default App;
