
import React, { useState, useCallback, useEffect } from 'react';
import Header from './components/Header';
import PromptResult from './components/PromptResult';
import SavedPromptsList from './components/SavedPromptsList';
import { generateMasterPrompt } from './services/geminiService';
import { GeneratedPrompt, SavedPrompt } from './types';

const STORAGE_KEY = 'prompt_master_library';

const App: React.FC = () => {
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<GeneratedPrompt | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [savedPrompts, setSavedPrompts] = useState<SavedPrompt[]>([]);

  // Persistence
  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try { setSavedPrompts(JSON.parse(stored)); } catch (e) { console.error(e); }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(savedPrompts));
  }, [savedPrompts]);

  const handleGenerate = useCallback(async () => {
    if (!description.trim()) return;
    
    setLoading(true);
    setError(null);
    
    try {
      const generated = await generateMasterPrompt({
        description,
        techStack: 'Modern Web Stack (React/Tailwind)',
        complexity: 'Standard',
        uiStyle: 'Professional & Modern'
      });
      setResult(generated);
      // Clear input after successful generation
      setDescription('');
      // Scroll back up to see the result
      window.scrollTo({ top: 400, behavior: 'smooth' });
    } catch (err: any) {
      setError(err.message || 'An unexpected error occurred');
    } finally {
      setLoading(false);
    }
  }, [description]);

  const handleSaveResult = (p: GeneratedPrompt) => {
    const newSaved: SavedPrompt = {
      ...p,
      id: Math.random().toString(36).substr(2, 9),
      timestamp: Date.now()
    };
    setSavedPrompts(prev => [newSaved, ...prev]);
  };

  const handleLoadSaved = (p: SavedPrompt) => {
    setResult(p);
    window.scrollTo({ top: 500, behavior: 'smooth' });
  };

  const handleDeleteSaved = (id: string) => {
    setSavedPrompts(prev => prev.filter(p => p.id !== id));
  };

  return (
    <div className="min-h-screen bg-slate-950 flex flex-col selection:bg-indigo-500/30">
      <Header />

      <main className="flex-grow max-w-5xl mx-auto w-full px-6 pt-16 pb-32">
        {/* Intro Section */}
        <section className="text-center space-y-8 mb-32">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
            </span>
            Meta-Prompting v2.0 • Ultra-Low Latency
          </div>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tighter text-white">
            Architect Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Digital Vision.</span>
          </h1>
          <p className="text-slate-400 max-w-2xl mx-auto text-xl leading-relaxed">
            Turn fragmented ideas into structured, high-performance master prompts. 
            Scroll down to access the Command Center and start building.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-12">
            {[
              { icon: 'fa-cubes', title: 'Solid Architecture', desc: 'Pre-configures file structures and data models.' },
              { icon: 'fa-shield-halved', title: 'Quality Controls', desc: 'Enforces best practices and strict coding rules.' },
              { icon: 'fa-layer-group', title: 'Stack Awareness', desc: 'Aligns generation with your specific technologies.' }
            ].map((item, idx) => (
              <div key={idx} className="glass-effect p-6 rounded-2xl text-left border border-white/5 hover:border-white/10 transition-all">
                <i className={`fas ${item.icon} text-indigo-500 text-2xl mb-4`}></i>
                <h3 className="text-white font-bold mb-2">{item.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="pt-16 animate-bounce text-slate-600">
            <p className="text-xs uppercase tracking-[0.2em] font-bold mb-2">Scroll to Create</p>
            <i className="fas fa-chevron-down"></i>
          </div>
        </section>

        {/* Dynamic Content Area (Results and Saved Library) */}
        <div className="space-y-24 mb-32">
          {result && (
            <div className="space-y-4">
              <div className="flex items-center gap-4 px-2">
                <div className="h-px flex-grow bg-white/5"></div>
                <span className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">Latest Blueprint</span>
                <div className="h-px flex-grow bg-white/5"></div>
              </div>
              <PromptResult result={result} onSave={handleSaveResult} />
            </div>
          )}

          {error && (
            <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-400 text-sm text-center">
              {error}
            </div>
          )}

          <SavedPromptsList 
            prompts={savedPrompts} 
            onSelect={handleLoadSaved} 
            onDelete={handleDeleteSaved} 
          />
        </div>

        {/* Command Center (Now part of the document flow at the bottom) */}
        <section className="pt-32 border-t border-white/5 animate-in fade-in slide-in-from-bottom-8 duration-1000">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-white">Command Center</h2>
              <p className="text-slate-500 text-sm">Powered by Gemini 2.5 Flash Lite for instant responses.</p>
            </div>

            <div className="glass-effect rounded-3xl p-2 shadow-2xl border border-white/10 bg-slate-900/40 focus-within:border-indigo-500/50 transition-colors">
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Describe your app idea or the changes you need..."
                className="w-full h-48 md:h-64 bg-transparent text-slate-100 p-8 focus:outline-none resize-none text-lg leading-relaxed placeholder:text-slate-700"
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && e.ctrlKey) handleGenerate();
                }}
              />
              <div className="p-6 border-t border-white/5 flex justify-between items-center gap-4">
                <div className="hidden md:block">
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">
                    Press <kbd className="bg-white/5 px-2 py-1 rounded border border-white/10 font-sans text-slate-400">Ctrl + Enter</kbd> for instant generation
                  </p>
                </div>
                <div className="flex items-center gap-6">
                  {loading && (
                    <span className="text-indigo-400 text-sm font-medium animate-pulse flex items-center gap-3">
                      <i className="fas fa-bolt animate-bounce"></i>
                      Flash Engine Architecting...
                    </span>
                  )}
                  <button
                    onClick={handleGenerate}
                    disabled={loading || !description.trim()}
                    className={`px-12 py-4 rounded-2xl font-bold transition-all active:scale-95 flex items-center gap-3 text-base ${
                      loading || !description.trim()
                        ? 'bg-slate-800 text-slate-600 cursor-not-allowed'
                        : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-xl shadow-indigo-600/20'
                    }`}
                  >
                    Generate Blueprint
                    <i className="fas fa-arrow-right text-xs"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="py-12 border-t border-white/5 bg-slate-950">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <p className="text-slate-600 text-sm font-medium tracking-wide">
            PROMPTMASTER AI &bull; LOW-LATENCY ENGINE &bull; &copy; 2024
          </p>
        </div>
      </footer>
    </div>
  );
};

export default App;
