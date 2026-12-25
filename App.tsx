import React, { useState } from 'react';
import { generatePresentationContent } from './services/geminiService';
import { exportToPowerPoint } from './services/pptService';
import { clearApiKey, getEnvApiKey, getStoredApiKey, hasApiKey, saveApiKey } from './services/apiKey';
import { Slide, AppState } from './types';
import { SlidePreview } from './components/SlidePreview';
import { LoadingScreen } from './components/LoadingScreen';
import { ApiKeyPanel } from './components/ApiKeyPanel';
import { Presentation, Download, ArrowRight, Layout, AlertCircle, RefreshCw } from 'lucide-react';

const SUGGESTIONS = [
  "The Future of Artificial Intelligence",
  "Sustainable Urban Gardening",
  "Quarterly Business Review Strategy",
  "History of Space Exploration"
];

const errorMessage = (err: unknown): string => {
  if (err instanceof Error && err.message.trim()) {
    return err.message;
  }
  return "Failed to generate presentation. Please try again.";
};

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.INPUT);
  const [topic, setTopic] = useState('');
  const [slides, setSlides] = useState<Slide[]>([]);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const [storedApiKey, setStoredApiKey] = useState(() => getStoredApiKey());
  const envKeyAvailable = Boolean(getEnvApiKey());

  const handleSaveApiKey = (apiKey: string) => {
    saveApiKey(apiKey);
    setStoredApiKey(getStoredApiKey());
    setError(null);
    if (appState === AppState.ERROR) {
      setAppState(AppState.INPUT);
    }
  };

  const handleClearApiKey = () => {
    clearApiKey();
    setStoredApiKey('');
  };

  const handleGenerate = async (selectedTopic: string = topic) => {
    if (!selectedTopic.trim()) return;

    if (!hasApiKey()) {
      setError("Add a Gemini API key before generating a presentation.");
      setAppState(AppState.ERROR);
      return;
    }
    
    setTopic(selectedTopic);
    setAppState(AppState.GENERATING);
    setError(null);
    
    try {
      const generatedSlides = await generatePresentationContent(selectedTopic);
      setSlides(generatedSlides);
      setCurrentSlideIndex(0);
      setAppState(AppState.EDITOR);
    } catch (err) {
      setError(errorMessage(err));
      setAppState(AppState.ERROR);
    }
  };

  const handleUpdateSlide = (updatedSlide: Slide) => {
    setSlides(prev => prev.map(s => s.id === updatedSlide.id ? updatedSlide : s));
  };

  const handleExport = async () => {
    try {
      await exportToPowerPoint(topic, slides);
    } catch (e) {
      console.error("Export failed", e);
      alert("Failed to create PowerPoint file.");
    }
  };

  // --------------------------------------------------------------------------
  // RENDER: INPUT SCREEN
  // --------------------------------------------------------------------------
  if (appState === AppState.INPUT || appState === AppState.ERROR) {
    return (
      <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6 pb-16 relative overflow-x-hidden overflow-y-auto">
        
        {/* Decorative Background Elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-20 -right-20 w-96 h-96 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
          <div className="absolute -bottom-20 -left-20 w-96 h-96 bg-purple-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
        </div>

        <div className="max-w-3xl w-full z-10">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center p-3 bg-white rounded-xl shadow-sm border border-slate-100 mb-6">
              <Presentation className="w-8 h-8 text-indigo-600 mr-2" />
              <span className="text-xl font-bold text-slate-800">GenPrez</span>
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 tracking-tight mb-4">
              Ideas to <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">PowerPoint</span> in seconds.
            </h1>
            <p className="text-lg text-slate-500 max-w-2xl mx-auto">
              Enter a topic, and our AI will generate professional slides, content, speaker notes, and visuals for you.
            </p>
          </div>

          <ApiKeyPanel
            storedKey={storedApiKey}
            envKeyAvailable={envKeyAvailable}
            onSave={handleSaveApiKey}
            onClear={handleClearApiKey}
          />

          <div className="bg-white p-2 rounded-2xl shadow-xl border border-slate-100 flex flex-col sm:flex-row sm:items-center gap-2 mb-8 transform transition hover:scale-[1.01]">
            <input 
              type="text" 
              placeholder="Enter a presentation topic"
              className="flex-1 min-w-0 p-4 text-base sm:text-lg bg-transparent border-none outline-none text-slate-800 placeholder:text-slate-400"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            />
            <button 
              onClick={() => handleGenerate()}
              disabled={!topic.trim()}
              className="bg-indigo-600 text-white p-4 rounded-xl font-semibold hover:bg-indigo-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 shrink-0"
            >
              Generate <ArrowRight className="w-5 h-5" />
            </button>
          </div>

          {appState === AppState.ERROR && error && (
             <div className="mb-6 bg-red-50 text-red-700 p-4 rounded-lg flex items-center gap-3 border border-red-200">
               <AlertCircle className="w-5 h-5" />
               {error}
             </div>
          )}

          <div className="flex flex-wrap justify-center gap-3">
            {SUGGESTIONS.map((suggestion) => (
              <button
                key={suggestion}
                onClick={() => handleGenerate(suggestion)}
                className="px-4 py-2 bg-white border border-slate-200 rounded-full text-sm text-slate-600 hover:border-indigo-300 hover:text-indigo-600 transition shadow-sm"
              >
                {suggestion}
              </button>
            ))}
          </div>
        </div>
        
        <footer className="absolute bottom-6 text-slate-400 text-sm">
          Powered by Gemini 2.5 Flash
        </footer>
      </div>
    );
  }

  // --------------------------------------------------------------------------
  // RENDER: LOADING SCREEN
  // --------------------------------------------------------------------------
  if (appState === AppState.GENERATING) {
    return <LoadingScreen topic={topic} />;
  }

  // --------------------------------------------------------------------------
  // RENDER: EDITOR / PREVIEW SCREEN
  // --------------------------------------------------------------------------
  return (
    <div className="flex h-screen bg-slate-100 overflow-hidden">
      
      {/* Sidebar: Navigation */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col shrink-0 z-20">
        <div className="p-4 border-b border-slate-100 flex items-center gap-2">
          <div className="bg-indigo-100 p-2 rounded-lg">
             <Layout className="w-5 h-5 text-indigo-600" />
          </div>
          <h1 className="font-bold text-slate-800 truncate" title={topic}>{topic}</h1>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-3 no-scrollbar">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              onClick={() => setCurrentSlideIndex(idx)}
              className={`w-full text-left p-3 rounded-lg border transition-all duration-200 group ${
                idx === currentSlideIndex 
                  ? 'bg-indigo-50 border-indigo-200 ring-1 ring-indigo-200' 
                  : 'bg-white border-slate-200 hover:border-indigo-200 hover:shadow-sm'
              }`}
            >
              <div className="flex justify-between items-center mb-1">
                 <span className={`text-xs font-bold uppercase tracking-wider ${idx === currentSlideIndex ? 'text-indigo-600' : 'text-slate-400'}`}>
                   Slide {idx + 1}
                 </span>
              </div>
              <p className={`text-sm font-medium line-clamp-2 ${idx === currentSlideIndex ? 'text-slate-800' : 'text-slate-600'}`}>
                {slide.title}
              </p>
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-slate-200 bg-slate-50">
           <button 
             onClick={() => setAppState(AppState.INPUT)}
             className="w-full flex items-center justify-center gap-2 text-sm text-slate-500 hover:text-indigo-600 transition p-2"
           >
             <RefreshCw className="w-4 h-4" /> Start Over
           </button>
        </div>
      </aside>

      {/* Main Content: Slide Preview */}
      <main className="flex-1 flex flex-col h-full relative">
        {/* Toolbar */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 shrink-0">
           <div className="text-slate-500 text-sm">
             <span className="hidden md:inline">Previewing Slide </span> 
             <span className="font-bold text-slate-800">{currentSlideIndex + 1}</span> 
             <span className="hidden md:inline"> of {slides.length}</span>
           </div>

           <div className="flex gap-3">
             <button 
               onClick={handleExport}
               className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg font-medium shadow-sm transition flex items-center gap-2"
             >
               <Download className="w-4 h-4" /> Export PPTX
             </button>
           </div>
        </header>

        {/* Viewport */}
        <div className="flex-1 overflow-y-auto p-4 md:p-8 flex justify-center bg-slate-100">
          <div className="w-full max-w-5xl aspect-video">
             <SlidePreview 
                slide={slides[currentSlideIndex]} 
                index={currentSlideIndex} 
                total={slides.length}
                isActive={true} 
                onUpdate={handleUpdateSlide}
             />
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;
