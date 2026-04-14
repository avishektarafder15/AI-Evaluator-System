import React, { useState, useRef, useEffect } from 'react';
import { AssignmentTemplate, PromptTemplate } from '../types';
import Drawer from './Drawer';

interface AssignmentManagerProps {
  prompts: PromptTemplate[];
  assignmentTemplates: AssignmentTemplate[];
  onAddAssignment: (assignment: AssignmentTemplate) => void;
  onDeleteAssignment: (id: string) => void;
  onNavigateToPrompts: () => void;
}

const COURSES = ["Computer Science", "Physics", "Mathematics", "Economics", "Literature"];
const BATCHES = ["Batch A (Morning)", "Batch B (Afternoon)", "Batch C (Evening)", "B1", "B2", "B3"];

const AssignmentManager: React.FC<AssignmentManagerProps> = ({ 
  prompts, 
  assignmentTemplates, 
  onAddAssignment,
  onDeleteAssignment,
  onNavigateToPrompts
}) => {
  const [course, setCourse] = useState('');
  const [batch, setBatch] = useState('');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [marks, setMarks] = useState(100);
  const [wordCount, setWordCount] = useState(1000);
  const [lastDate, setLastDate] = useState('');
  const [promptId, setPromptId] = useState('');
  const [promptSearch, setPromptSearch] = useState('');
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const [viewingAssignment, setViewingAssignment] = useState<AssignmentTemplate | null>(null);

  const filteredPrompts = prompts.filter(p => 
    p.title.toLowerCase().includes(promptSearch.toLowerCase())
  );

  const selectedPrompt = prompts.find(p => p.id === promptId);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!course || !batch || !title || !promptId) {
      alert("Please fill in all mandatory fields.");
      return;
    }

    const newAssignment: AssignmentTemplate = {
      id: Math.random().toString(36).substr(2, 9),
      course,
      batch,
      title,
      description,
      marks,
      wordCount,
      lastDate,
      promptId
    };

    onAddAssignment(newAssignment);
    // Reset form
    setCourse('');
    setBatch('');
    setTitle('');
    setDescription('');
    setMarks(100);
    setWordCount(1000);
    setLastDate('');
    setPromptId('');
    setPromptSearch('');
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Create New Assignment Form */}
      <div className="bg-white rounded-[2.5rem] shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50">
          <h2 className="text-xs font-black text-slate-800 uppercase tracking-widest flex items-center gap-3">
            <div className="p-1.5 bg-gradient-to-tr from-violet-600 to-indigo-600 rounded-lg shadow-sm">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
              </svg>
            </div>
            Design New Assignment Task
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="lg:col-span-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Assignment Title</label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Mid-term Research Paper"
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Course</label>
              <select 
                value={course} 
                onChange={(e) => setCourse(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all appearance-none cursor-pointer"
                required
              >
                <option value="">Select Course</option>
                {COURSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Batch</label>
              <select 
                value={batch} 
                onChange={(e) => setBatch(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all appearance-none cursor-pointer"
                required
              >
                <option value="">Select Batch</option>
                {BATCHES.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Task Description</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide detailed instructions for the students..."
              rows={3}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all resize-none"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Maximum Marks</label>
              <input
                type="number"
                value={marks}
                onChange={(e) => setMarks(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Word Count Requirement</label>
              <input
                type="number"
                value={wordCount}
                onChange={(e) => setWordCount(parseInt(e.target.value) || 0)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Submission Deadline</label>
              <input
                type="date"
                value={lastDate}
                onChange={(e) => setLastDate(e.target.value)}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all cursor-pointer"
                required
              />
            </div>
          </div>

          <div className="relative" ref={dropdownRef}>
            <div className="flex justify-between items-center mb-2">
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest">AI Evaluation Prompt Profile</label>
              <button 
                type="button"
                onClick={onNavigateToPrompts}
                className="flex items-center gap-1.5 text-[10px] font-black text-violet-600 hover:text-violet-700 bg-violet-50 hover:bg-violet-100 px-3 py-1.5 rounded-xl transition-all uppercase tracking-widest"
              >
                <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M12 4v16m8-8H4" />
                </svg>
                Add new prompt
              </button>
            </div>
            <div 
              onClick={() => setIsDropdownOpen(!isDropdownOpen)}
              className="w-full px-4 py-3.5 bg-white border border-slate-200 rounded-2xl flex justify-between items-center cursor-pointer text-sm font-medium hover:border-violet-300 transition-all shadow-sm"
            >
              <span className={selectedPrompt ? 'text-slate-800' : 'text-slate-400 italic'}>
                {selectedPrompt ? selectedPrompt.title : 'Select the master AI instructions profile...'}
              </span>
              <svg className={`w-5 h-5 text-slate-400 transition-transform duration-300 ${isDropdownOpen ? 'rotate-180 text-violet-500' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 9l-7 7-7-7" />
              </svg>
            </div>

            {isDropdownOpen && (
              <div className="absolute z-50 mt-2 w-full bg-white border border-slate-200 rounded-[1.5rem] shadow-2xl shadow-indigo-900/10 overflow-hidden animate-in fade-in zoom-in-95 duration-200">
                <div className="p-3 bg-slate-50 border-b border-slate-100">
                  <div className="relative group">
                    <input
                      type="text"
                      placeholder="Search neural profiles..."
                      value={promptSearch}
                      onChange={(e) => setPromptSearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                      className="w-full px-4 py-2.5 bg-white border border-slate-200 rounded-xl text-xs pl-10 focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all font-medium"
                    />
                    <svg className="absolute left-3.5 top-3 w-4 h-4 text-slate-400 group-focus-within:text-violet-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>
                </div>
                <div className="max-h-72 overflow-y-auto">
                  {filteredPrompts.length === 0 ? (
                    <div className="px-6 py-8 text-center">
                      <p className="text-xs text-slate-400 font-medium italic mb-3">No matching neural profiles found</p>
                      <button 
                        type="button"
                        onClick={onNavigateToPrompts}
                        className="text-[10px] font-black text-violet-600 bg-violet-50 px-4 py-2 rounded-xl border border-violet-100 uppercase tracking-widest"
                      >
                        Create One Now
                      </button>
                    </div>
                  ) : (
                    filteredPrompts.map(p => (
                      <div
                        key={p.id}
                        onClick={(e) => {
                          e.stopPropagation();
                          setPromptId(p.id);
                          setIsDropdownOpen(false);
                          setPromptSearch('');
                        }}
                        className={`px-6 py-4 cursor-pointer hover:bg-violet-50 transition-all border-l-4 ${promptId === p.id ? 'bg-violet-50/50 border-violet-600' : 'border-transparent'}`}
                      >
                        <div className="flex justify-between items-start">
                          <span className="font-bold text-slate-800 text-sm">{p.title}</span>
                          <span className="text-[9px] font-black text-slate-300 uppercase tracking-widest">ID: {p.id}</span>
                        </div>
                        <span className="text-xs text-slate-400 line-clamp-1 mt-1 font-medium">{p.description}</span>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="flex justify-end pt-4">
            <button
              type="submit"
              className="px-10 py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-xs uppercase tracking-[0.2em] rounded-2xl shadow-xl shadow-indigo-200 transition-all active:scale-95 flex items-center gap-3"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
              Publish Assignment
            </button>
          </div>
        </form>
      </div>

      {/* Assignment Registry Table */}
      <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-sm border border-slate-200/60 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-center">
          <h2 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Assignment Registry</h2>
          <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-3 py-1.5 rounded-full uppercase tracking-widest">
            {assignmentTemplates.length} ACTIVE ASSIGNMENTS
          </span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400/80">
                <th className="px-8 py-6">Task Details</th>
                <th className="px-8 py-6">Target Audience</th>
                <th className="px-8 py-6 text-center">Marks / Words</th>
                <th className="px-8 py-6">Deadline</th>
                <th className="px-8 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {assignmentTemplates.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-8 py-20 text-center">
                    <div className="flex flex-col items-center gap-3">
                      <div className="p-4 bg-slate-50 rounded-full text-slate-200">
                        <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                        </svg>
                      </div>
                      <p className="text-sm font-medium text-slate-400 italic">No assignments created yet. Start by defining a task above.</p>
                    </div>
                  </td>
                </tr>
              ) : (
                assignmentTemplates.map((at) => (
                  <tr key={at.id} className="hover:bg-indigo-50/30 transition-all group">
                    <td className="px-8 py-5">
                      <div className="flex flex-col">
                        <span className="text-sm font-black text-slate-800 tracking-tight">{at.title}</span>
                        <span className="text-[11px] text-slate-400 line-clamp-1 max-w-[240px] font-medium">{at.description || 'No description provided'}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex flex-col gap-1">
                        <span className="text-[11px] font-black text-violet-600 bg-violet-50 px-2 py-0.5 rounded-lg border border-violet-100/50 inline-block w-fit uppercase">{at.course}</span>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{at.batch}</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center justify-center gap-1.5">
                        <span className="px-2.5 py-1 bg-white border border-slate-200 text-slate-600 rounded-xl text-[10px] font-black tracking-tighter shadow-sm">{at.marks} pts</span>
                        <span className="px-2.5 py-1 bg-white border border-slate-200 text-slate-600 rounded-xl text-[10px] font-black tracking-tighter shadow-sm">{at.wordCount} words</span>
                      </div>
                    </td>
                    <td className="px-8 py-5">
                      <div className="flex items-center gap-2">
                        <div className={`w-1.5 h-1.5 rounded-full ${new Date(at.lastDate) < new Date() ? 'bg-rose-500 animate-pulse' : 'bg-emerald-500'}`}></div>
                        <span className={`text-[11px] font-mono font-bold ${new Date(at.lastDate) < new Date() ? 'text-rose-600' : 'text-slate-500'}`}>
                          {at.lastDate}
                        </span>
                      </div>
                    </td>
                    <td className="px-8 py-5 text-right">
                      <div className="flex justify-end gap-1.5 transition-opacity">
                        <button 
                          onClick={() => setViewingAssignment(at)}
                          className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-violet-600 hover:border-violet-200 rounded-xl transition-all shadow-sm"
                          title="View Details"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                          </svg>
                        </button>
                        <button 
                          className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-amber-600 hover:border-amber-200 rounded-xl transition-all shadow-sm"
                          title="Edit Assignment"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                          </svg>
                        </button>
                        <button 
                          onClick={() => { if(confirm('Are you sure you want to delete this assignment?')) onDeleteAssignment(at.id); }}
                          className="p-2.5 bg-rose-50 text-rose-400 border border-rose-100 hover:bg-rose-500 hover:text-white rounded-xl transition-all shadow-sm"
                          title="Delete Assignment"
                        >
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* View Assignment Details Drawer */}
      <Drawer
        isOpen={!!viewingAssignment}
        onClose={() => setViewingAssignment(null)}
        title="Assignment Specification"
      >
        {viewingAssignment && (
          <div className="space-y-8">
            <div className="p-6 bg-gradient-to-br from-indigo-50 to-violet-50 rounded-[2rem] border border-indigo-100 shadow-sm">
              <h3 className="text-2xl font-black text-indigo-900 tracking-tight leading-tight mb-3">{viewingAssignment.title}</h3>
              <div className="flex flex-wrap items-center gap-2 mt-3">
                <span className="px-4 py-1 bg-indigo-600 text-white text-[10px] font-black rounded-full uppercase tracking-widest shadow-lg shadow-indigo-200">
                  {viewingAssignment.course}
                </span>
                <span className="px-4 py-1 bg-white text-indigo-600 text-[10px] font-black rounded-full border border-indigo-200 uppercase tracking-widest">
                  {viewingAssignment.batch}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4">
              <div className="p-4 bg-white rounded-[1.5rem] border border-slate-200 shadow-sm text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Max Score</p>
                <p className="text-2xl font-black text-slate-800 tracking-tighter">{viewingAssignment.marks}</p>
              </div>
              <div className="p-4 bg-white rounded-[1.5rem] border border-slate-200 shadow-sm text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Word Target</p>
                <p className="text-2xl font-black text-slate-800 tracking-tighter">{viewingAssignment.wordCount}</p>
              </div>
              <div className="p-4 bg-white rounded-[1.5rem] border border-slate-200 shadow-sm text-center">
                <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">Closing</p>
                <p className="text-xs font-black text-rose-600 pt-1 tracking-widest">{viewingAssignment.lastDate}</p>
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Task Instructions</h4>
              <div className="text-sm text-slate-600 leading-relaxed bg-white p-6 rounded-[2rem] border border-slate-200/60 shadow-sm font-medium">
                {viewingAssignment.description || 'No detailed instructions provided for this evaluation task.'}
              </div>
            </div>

            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Neural Evaluation Logic</h4>
              <div className="flex items-center gap-4 p-5 bg-gradient-to-r from-violet-50 to-indigo-50 border border-violet-100 rounded-[2rem] shadow-sm">
                <div className="p-3 bg-white text-violet-600 rounded-2xl shadow-sm">
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <p className="text-sm font-black text-slate-800 tracking-tight">
                    {prompts.find(p => p.id === viewingAssignment.promptId)?.title || 'Assigned Evaluation Profile'}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Reference ID: {viewingAssignment.promptId}</p>
                </div>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </div>
  );
};

export default AssignmentManager;