
import React, { useState } from 'react';
import { RubricItem, PromptTemplate } from '../types';
import Drawer from './Drawer';

interface RubricManagerProps {
  promptTemplates: PromptTemplate[];
  onAddPrompt: (prompt: PromptTemplate) => void;
}

const DUMMY_PROMPTS: PromptTemplate[] = [
  {
    id: 'p1',
    title: 'Standard Academic Essay',
    description: 'General purpose grading for humanities and social sciences essays.',
    prompt: 'Evaluate the student\'s essay for logical consistency and depth of research.',
    createdAt: '2024-05-01',
    rubric: []
  },
  {
    id: 'p2',
    title: 'Technical Lab Report',
    description: 'Strict evaluation of methodology, results, and technical accuracy.',
    prompt: 'Focus on the experimental setup and the validity of the conclusions drawn from data.',
    createdAt: '2024-05-05',
    rubric: []
  },
  {
    id: 'p3',
    title: 'Creative Writing Brief',
    description: 'Assessment of voice, style, and narrative engagement.',
    prompt: 'Look for evocative imagery and character development over factual accuracy.',
    createdAt: '2024-05-10',
    rubric: []
  },
  {
    id: 'p4',
    title: 'Code Documentation Review',
    description: 'Evaluating the clarity and completeness of technical documentation.',
    prompt: 'Check if the documentation matches the code logic and follows standard formatting.',
    createdAt: '2024-05-12',
    rubric: []
  },
  {
    id: 'p5',
    title: 'Case Study Analysis',
    description: 'Grades the application of theory to real-world business scenarios.',
    prompt: 'Evaluate how well the student identifies business risks and suggests mitigation strategies.',
    createdAt: '2024-05-14',
    rubric: []
  }
];

const RubricManager: React.FC<RubricManagerProps> = ({ promptTemplates, onAddPrompt }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [promptContent, setPromptContent] = useState('');
  const [showRubricConfig, setShowRubricConfig] = useState(false);
  const [rubricItems, setRubricItems] = useState<RubricItem[]>([]);
  
  // For the individual rubric item form
  const [newCrit, setNewCrit] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newWeight, setNewWeight] = useState(0);

  const [viewingPrompt, setViewingPrompt] = useState<PromptTemplate | null>(null);

  const handleAddPrompt = (e: React.FormEvent) => {
    e.preventDefault();
    const newPrompt: PromptTemplate = {
      id: Math.random().toString(36).substr(2, 9),
      title,
      description,
      prompt: promptContent,
      rubric: showRubricConfig ? rubricItems : [],
      createdAt: new Date().toISOString().split('T')[0]
    };
    onAddPrompt(newPrompt);
    setTitle('');
    setDescription('');
    setPromptContent('');
    setRubricItems([]);
    setShowRubricConfig(false);
  };

  const addRubricItem = () => {
    if (!newCrit) return;
    setRubricItems([...rubricItems, { criterion: newCrit, description: newDesc, weight: newWeight }]);
    setNewCrit('');
    setNewDesc('');
    setNewWeight(0);
  };

  return (
    <div className="space-y-8">
      {/* Create New Prompt Section */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Create New Prompt Profile</h2>
        </div>
        <form onSubmit={handleAddPrompt} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Evaluation Profile Title"
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                required
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase mb-1">Description</label>
              <input
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Short purpose description"
                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
                required
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">AI Prompt Instructions</label>
            <textarea
              value={promptContent}
              onChange={(e) => setPromptContent(e.target.value)}
              placeholder="The master instruction sent to Gemini..."
              rows={4}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm font-mono"
              required
            />
          </div>

          <div className="pt-2">
            <label className="flex items-center gap-2 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={showRubricConfig}
                onChange={(e) => setShowRubricConfig(e.target.checked)}
                className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500"
              />
              <span className="text-sm font-semibold text-slate-700">Include Active Rubric Configuration</span>
            </label>
          </div>

          {showRubricConfig && (
            <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <h3 className="text-xs font-black text-slate-400 uppercase tracking-widest">Rubric Items</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                <input
                  type="text"
                  placeholder="Criterion"
                  value={newCrit}
                  onChange={(e) => setNewCrit(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm md:col-span-1"
                />
                <input
                  type="text"
                  placeholder="Description"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="px-3 py-2 border border-slate-300 rounded-md text-sm md:col-span-2"
                />
                <div className="flex gap-2">
                  <input
                    type="number"
                    placeholder="W%"
                    value={newWeight}
                    onChange={(e) => setNewWeight(parseInt(e.target.value) || 0)}
                    className="w-16 px-3 py-2 border border-slate-300 rounded-md text-sm"
                  />
                  <button
                    type="button"
                    onClick={addRubricItem}
                    className="flex-grow bg-slate-800 text-white rounded-md text-xs font-bold"
                  >
                    Add
                  </button>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {rubricItems.map((item, i) => (
                  <span key={i} className="px-3 py-1 bg-white border border-slate-200 rounded-full text-xs font-medium text-slate-600 flex items-center gap-2">
                    {item.criterion} ({item.weight}%)
                    <button type="button" onClick={() => setRubricItems(rubricItems.filter((_, idx) => idx !== i))} className="text-slate-400 hover:text-rose-500">×</button>
                  </span>
                ))}
              </div>
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              type="submit"
              className="px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-lg hover:bg-indigo-700 shadow-lg shadow-indigo-100 transition-all active:scale-[0.98]"
            >
              Save Prompt Profile
            </button>
          </div>
        </form>
      </div>

      {/* Prompt Library Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h2 className="text-sm font-bold text-slate-800 uppercase tracking-wider">Prompt Library</h2>
          <span className="text-[10px] font-bold text-slate-400 bg-slate-100 px-2 py-1 rounded">
            {promptTemplates.length + DUMMY_PROMPTS.length} TOTAL PROFILES
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[11px] uppercase tracking-wider text-slate-400 font-bold border-b border-slate-100">
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Created Date</th>
                <th className="px-6 py-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {[...promptTemplates, ...DUMMY_PROMPTS].map((p, idx) => (
                <tr key={idx} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex flex-col">
                      <span className="text-sm font-semibold text-slate-700">{p.title}</span>
                      <span className="text-xs text-slate-400 truncate max-w-[300px]">{p.description}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-500 font-mono">{p.createdAt}</td>
                  <td className="px-6 py-4 text-right">
                    <button 
                      onClick={() => setViewingPrompt(p)}
                      className="p-2 hover:bg-indigo-50 text-slate-400 hover:text-indigo-600 rounded-lg transition-all"
                      title="View Details"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                      </svg>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Prompt Details Drawer */}
      <Drawer
        isOpen={!!viewingPrompt}
        onClose={() => setViewingPrompt(null)}
        title="Prompt Details"
      >
        {viewingPrompt && (
          <div className="space-y-6">
            <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
              <h3 className="text-lg font-bold text-indigo-900">{viewingPrompt.title}</h3>
              <p className="text-sm text-indigo-700">{viewingPrompt.description}</p>
              <p className="text-[10px] text-indigo-400 mt-2 uppercase font-bold tracking-widest">Created: {viewingPrompt.createdAt}</p>
            </div>
            
            <div>
              <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Master Prompt</h4>
              <div className="p-4 bg-slate-900 text-emerald-400 rounded-xl font-mono text-sm leading-relaxed border border-slate-800 italic">
                {viewingPrompt.prompt}
              </div>
            </div>

            {viewingPrompt.rubric.length > 0 && (
              <div>
                <h4 className="text-xs font-black text-slate-400 uppercase tracking-widest mb-2">Attached Rubric</h4>
                <div className="space-y-2">
                  {viewingPrompt.rubric.map((r, i) => (
                    <div key={i} className="p-3 bg-white border border-slate-200 rounded-lg flex justify-between items-center">
                      <div>
                        <p className="text-sm font-bold text-slate-800">{r.criterion}</p>
                        <p className="text-xs text-slate-500">{r.description}</p>
                      </div>
                      <span className="text-xs font-black text-indigo-600">{r.weight}%</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default RubricManager;
