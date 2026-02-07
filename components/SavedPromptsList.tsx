
import React from 'react';
import { SavedPrompt } from '../types';

interface SavedPromptsListProps {
  prompts: SavedPrompt[];
  onSelect: (prompt: SavedPrompt) => void;
  onDelete: (id: string) => void;
}

const SavedPromptsList: React.FC<SavedPromptsListProps> = ({ prompts, onSelect, onDelete }) => {
  if (prompts.length === 0) return null;

  return (
    <section className="space-y-6 pt-12 border-t border-white/5">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold flex items-center gap-3">
          <i className="fas fa-book-bookmark text-indigo-400"></i>
          Your Prompt Library
        </h3>
        <span className="text-xs text-slate-500 font-medium bg-white/5 px-2 py-1 rounded">
          {prompts.length} Saved
        </span>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {prompts.map((prompt) => (
          <div 
            key={prompt.id} 
            className="glass-effect p-5 rounded-2xl border border-white/5 hover:border-indigo-500/30 transition-all group flex flex-col justify-between"
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-slate-200 line-clamp-1 group-hover:text-indigo-300 transition-colors">
                  {prompt.title}
                </h4>
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onDelete(prompt.id);
                  }}
                  className="text-slate-600 hover:text-red-400 transition-colors p-1"
                  title="Delete"
                >
                  <i className="fas fa-trash-can text-sm"></i>
                </button>
              </div>
              <p className="text-xs text-slate-500">
                {new Date(prompt.timestamp).toLocaleDateString()} • {prompt.metadata.suggestedModel}
              </p>
              <div className="flex flex-wrap gap-1">
                {prompt.metadata.keyFeatures.slice(0, 2).map((f, i) => (
                  <span key={i} className="text-[10px] px-2 py-0.5 bg-white/5 text-slate-400 rounded-full">
                    {f}
                  </span>
                ))}
              </div>
            </div>
            
            <button
              onClick={() => onSelect(prompt)}
              className="mt-4 w-full py-2 bg-white/5 hover:bg-indigo-600 hover:text-white rounded-lg text-xs font-bold text-slate-300 transition-all flex items-center justify-center gap-2"
            >
              <i className="fas fa-arrow-up-right-from-square"></i>
              Load into View
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SavedPromptsList;
