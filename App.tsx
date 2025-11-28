import React, { useState } from 'react';
import { AppState, CICResponse } from './types';
import { generateContextualIdeas } from './services/geminiService';
import InputSection from './components/InputSection';
import IdeaCard from './components/IdeaCard';
import { Zap, RotateCcw, Box } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [response, setResponse] = useState<CICResponse | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleAnalyze = async (image: File, goal: string) => {
    setAppState(AppState.ANALYZING);
    setErrorMsg(null);
    try {
      const result = await generateContextualIdeas(image, goal);
      setResponse(result);
      setAppState(AppState.RESULTS);
    } catch (e: any) {
      console.error(e);
      setErrorMsg(e.message || "Something went wrong during analysis.");
      setAppState(AppState.ERROR);
    }
  };

  const resetApp = () => {
    setAppState(AppState.IDLE);
    setResponse(null);
  };

  return (
    <div className="min-h-screen bg-[#0f172a] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-900 via-slate-950 to-black text-gray-100 selection:bg-indigo-500/30">
      
      {/* Header */}
      <header className="border-b border-gray-800/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2 cursor-pointer" onClick={resetApp}>
            <div className="bg-indigo-600 p-1.5 rounded-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
              CIC <span className="hidden sm:inline">| Contextual Idea Catalyst</span>
            </h1>
          </div>
          {appState === AppState.RESULTS && (
             <button 
               onClick={resetApp}
               className="flex items-center gap-2 text-sm text-gray-400 hover:text-white transition-colors"
             >
               <RotateCcw className="w-4 h-4" />
               New Catalyst
             </button>
          )}
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        
        {/* Intro / Idle State */}
        {appState === AppState.IDLE && (
          <div className="flex flex-col items-center justify-center space-y-8 animate-fadeIn">
             <div className="text-center max-w-2xl mx-auto mb-4">
               <h2 className="text-4xl md:text-5xl font-extrabold text-white mb-6 leading-tight">
                 Turn your surroundings <br /> into <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">actionable ideas.</span>
               </h2>
               <p className="text-lg text-gray-400 leading-relaxed">
                 Don't just brainstorm in a void. CIC uses your physical environment—materials, objects, and textures—as the creative foundation for your next project.
               </p>
             </div>
             
             <InputSection onAnalyze={handleAnalyze} isLoading={false} />
          </div>
        )}

        {/* Loading State */}
        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] animate-pulse">
            <div className="relative w-24 h-24 mb-8">
               <div className="absolute inset-0 border-4 border-indigo-500/20 rounded-full"></div>
               <div className="absolute inset-0 border-4 border-t-indigo-500 rounded-full animate-spin"></div>
               <Box className="absolute inset-0 m-auto text-indigo-400 w-8 h-8 animate-bounce" />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Synthesizing Context...</h3>
            <p className="text-gray-400">Analyzing visual patterns and cross-referencing with your goal.</p>
          </div>
        )}

        {/* Error State */}
        {appState === AppState.ERROR && (
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <div className="bg-red-500/10 p-6 rounded-2xl border border-red-500/20 max-w-md">
              <h3 className="text-xl font-bold text-red-400 mb-2">Analysis Failed</h3>
              <p className="text-gray-300 mb-6">{errorMsg}</p>
              <button 
                onClick={() => setAppState(AppState.IDLE)}
                className="px-6 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          </div>
        )}

        {/* Results State */}
        {appState === AppState.RESULTS && response && (
          <div className="animate-fadeIn pb-20">
            {/* Context Summary */}
            <div className="mb-12 bg-gray-800/30 border border-gray-700 rounded-xl p-6 flex flex-col md:flex-row items-start md:items-center gap-4">
              <div className="bg-indigo-500/20 p-3 rounded-full">
                <Box className="w-6 h-6 text-indigo-400" />
              </div>
              <div>
                <h4 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-1">Environment Analysis</h4>
                <p className="text-gray-200 text-lg leading-snug">{response.environmentAnalysis}</p>
              </div>
            </div>

            {/* Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {response.ideas.map((idea, index) => (
                <IdeaCard key={idea.id} idea={idea} delayIndex={index} />
              ))}
            </div>
          </div>
        )}

      </main>
    </div>
  );
};

export default App;