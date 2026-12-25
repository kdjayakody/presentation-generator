import React, { useState } from 'react';
import { KeyRound, Eye, EyeOff, Check } from 'lucide-react';

interface ApiKeyPanelProps {
  storedKey: string;
  envKeyAvailable: boolean;
  onSave: (apiKey: string) => void;
  onClear: () => void;
}

export const ApiKeyPanel: React.FC<ApiKeyPanelProps> = ({
  storedKey,
  envKeyAvailable,
  onSave,
  onClear,
}) => {
  const [draft, setDraft] = useState(storedKey);
  const [visible, setVisible] = useState(false);
  const hasBrowserKey = Boolean(storedKey);
  const ready = hasBrowserKey || envKeyAvailable;

  const handleSave = () => {
    onSave(draft);
  };

  return (
    <div className="bg-white/90 backdrop-blur border border-slate-200 rounded-2xl shadow-sm p-4 mb-6 text-left">
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="bg-indigo-50 p-2 rounded-lg">
            <KeyRound className="w-4 h-4 text-indigo-600" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-slate-800">Gemini API key</h2>
            <p className="text-xs text-slate-500">
              Stored only in this browser. Get a key from{' '}
              <a
                href="https://aistudio.google.com/apikey"
                target="_blank"
                rel="noreferrer"
                className="text-indigo-600 hover:underline"
              >
                Google AI Studio
              </a>
              .
            </p>
          </div>
        </div>
        <span
          className={`shrink-0 text-xs font-medium px-2 py-1 rounded-full ${
            ready ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'
          }`}
        >
          {hasBrowserKey ? 'Saved in browser' : envKeyAvailable ? 'Using local env key' : 'Key required'}
        </span>
      </div>

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <input
            type={visible ? 'text' : 'password'}
            autoComplete="off"
            spellCheck={false}
            placeholder={envKeyAvailable && !hasBrowserKey ? 'Optional: override the local env key' : 'Paste your Gemini API key'}
            className="w-full p-3 pr-10 text-sm bg-slate-50 border border-slate-200 rounded-xl outline-none focus:border-indigo-400 text-slate-800 placeholder:text-slate-400"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSave()}
          />
          <button
            type="button"
            onClick={() => setVisible((v) => !v)}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            aria-label={visible ? 'Hide API key' : 'Show API key'}
          >
            {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
        <button
          type="button"
          onClick={handleSave}
          disabled={!draft.trim()}
          className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-medium hover:bg-slate-800 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
        >
          <Check className="w-4 h-4" /> Save key
        </button>
        {hasBrowserKey && (
          <button
            type="button"
            onClick={() => {
              setDraft('');
              onClear();
            }}
            className="px-4 py-2 rounded-xl text-sm font-medium text-slate-600 border border-slate-200 hover:bg-slate-50"
          >
            Clear
          </button>
        )}
      </div>
    </div>
  );
};
