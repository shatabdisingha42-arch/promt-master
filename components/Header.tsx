
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="border-b border-white/10 py-6 px-8 sticky top-0 z-50 bg-slate-950/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <i className="fas fa-terminal text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight">PromptMaster <span className="text-indigo-400">AI</span></h1>
            <p className="text-xs text-slate-400 font-medium">META-PROMPT GENERATOR</p>
          </div>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Documentation</a>
          <a href="#" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">Templates</a>
          <div className="h-4 w-px bg-white/10"></div>
          <button className="text-sm font-medium px-4 py-2 rounded-full border border-white/10 hover:bg-white/5 transition-all">
            <i className="fab fa-github mr-2"></i> Star on GitHub
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
