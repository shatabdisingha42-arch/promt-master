
import React from 'react';
import { PromptRequest } from '../types';

interface PromptEditorProps {
  formData: PromptRequest;
  onChange: (data: PromptRequest) => void;
  onSubmit: () => void;
  loading: boolean;
}

const PromptEditor: React.FC<PromptEditorProps> = ({ formData, onChange, onSubmit, loading }) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    onChange({ ...formData, [name]: value });
  };

  return (
    <div className="glass-effect rounded-2xl p-6 lg:p-8 space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-semibold text-slate-300">App Description & Requirements</label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Describe what you want to build or change (e.g., 'A personal finance tracker with interactive charts and automated expense tagging...')"
          className="w-full h-48 bg-slate-900 border border-white/10 rounded-xl p-4 text-slate-200 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 focus:border-indigo-500 transition-all resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300">Tech Stack</label>
          <input
            type="text"
            name="techStack"
            value={formData.techStack}
            onChange={handleChange}
            placeholder="e.g. React, Tailwind, Supabase"
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
        
        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300">Complexity</label>
          <select
            name="complexity"
            value={formData.complexity}
            onChange={handleChange}
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40 appearance-none"
          >
            <option value="MVP">MVP (Simple & Fast)</option>
            <option value="Standard">Standard (Full Features)</option>
            <option value="Enterprise">Enterprise (Robust & Scalable)</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="text-sm font-semibold text-slate-300">UI Style</label>
          <input
            type="text"
            name="uiStyle"
            value={formData.uiStyle}
            onChange={handleChange}
            placeholder="e.g. Minimalist Dark, Apple-style"
            className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500/40"
          />
        </div>
      </div>

      <button
        onClick={onSubmit}
        disabled={loading || !formData.description}
        className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-3 transition-all ${
          loading || !formData.description
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-600/20 active:scale-[0.98]'
        }`}
      >
        {loading ? (
          <>
            <i className="fas fa-circle-notch fa-spin"></i>
            Architecting Your Prompt...
          </>
        ) : (
          <>
            <i className="fas fa-bolt"></i>
            Generate Master Prompt
          </>
        )}
      </button>
    </div>
  );
};

export default PromptEditor;
