import React from 'react';
import { Loader2, Sparkles } from 'lucide-react';

interface LoadingScreenProps {
  topic: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ topic }) => {
  return (
    <div className="flex flex-col items-center justify-center h-full w-full bg-slate-50 p-8 text-center animate-in fade-in duration-700">
      <div className="relative">
        <div className="absolute inset-0 bg-indigo-500 blur-2xl opacity-20 rounded-full"></div>
        <div className="relative bg-white p-6 rounded-2xl shadow-xl border border-indigo-100">
           <Loader2 className="w-12 h-12 text-indigo-600 animate-spin mx-auto" />
        </div>
      </div>
      
      <h2 className="mt-8 text-2xl font-bold text-slate-800">Drafting Presentation</h2>
      <p className="mt-2 text-slate-500 max-w-md">
        We are generating structured slides, speaking points, and visual concepts for <span className="font-semibold text-indigo-600">"{topic}"</span>.
      </p>

      <div className="mt-8 flex gap-3 text-sm text-slate-400">
        <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Structuring flow</span>
        <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Writing content</span>
        <span className="flex items-center gap-1"><Sparkles className="w-3 h-3" /> Selecting visuals</span>
      </div>
    </div>
  );
};
