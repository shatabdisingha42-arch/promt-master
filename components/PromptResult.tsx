
import React, { useState } from 'react';
import { GeneratedPrompt } from '../types';

interface PromptResultProps {
  result: GeneratedPrompt | null;
  onSave?: (result: GeneratedPrompt) => void;
}

const PromptResult: React.FC<PromptResultProps> = ({ result, onSave }) => {
  const [copied, setCopied] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  if (!result) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(result.fullPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSave = () => {
    if (onSave) {
      onSave(result);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 2000);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h2 className="text-xl font-bold flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-green-500/20 text-green-400 flex items-center justify-center text-sm">
            <i className="fas fa-check"></i>
          </span>
          {result.title}
        </h2>
        <div className="flex items-center gap-2">
           <span className="text-xs px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-400">
             {result.metadata.suggestedModel}
           </span>
           {onSave && (
             <button
                onClick={handleSave}
                disabled={isSaved}
                className={`text-xs px-3 py-1 rounded-full border transition-all flex items-center gap-2 ${
                  isSaved 
                  ? 'bg-green-500/10 border-green-500/20 text-green-400' 
                  : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:text-white'
                }`}
             >
               <i className={`fas ${isSaved ? 'fa-check' : 'fa-bookmark'}`}></i>
               {isSaved ? 'Saved to Library' : 'Save to Library'}
             </button>
           )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {result.metadata.keyFeatures.slice(0, 3).map((feature, i) => (
          <div key={i} className="bg-slate-900/50 border border-white/5 p-3 rounded-lg text-xs text-slate-400 flex items-center gap-2">
            <i className="fas fa-star text-indigo-400"></i>
            {feature}
          </div>
        ))}
      </div>

      <div className="relative group">
        <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button
            onClick={handleCopy}
            className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 transition-all shadow-xl"
          >
            {copied ? (
              <>
                <i className="fas fa-check"></i>
                Copied!
              </>
            ) : (
              <>
                <i className="fas fa-copy"></i>
                Copy Prompt
              </>
            )}
          </button>
        </div>
        <pre className="w-full bg-slate-900 border border-white/10 rounded-2xl p-6 overflow-x-auto text-sm text-slate-300 font-mono leading-relaxed whitespace-pre-wrap max-h-[500px]">
          {result.fullPrompt}
        </pre>
      </div>
    </div>
  );
};

export default PromptResult;
