import React, { useState, useCallback, useMemo } from 'react';
import Layout from './components/Layout';
import RubricManager from './components/RubricManager';
import AssignmentManager from './components/AssignmentManager';
import ResultCard from './components/ResultCard';
import Drawer from './components/Drawer';
import { Assignment, RubricItem, EvaluationStatus, AppTab, PromptTemplate, AssignmentTemplate } from './types';
import { DEFAULT_RUBRIC } from './constants';
import { evaluateAssignment } from './services/geminiService';

const DASHBOARD_DUMMY_DATA: Assignment[] = [
  // Submitted (Pending/Analyzing)
  { id: "s1", studentName: "John Doe", enrollmentNo: "EN2024-010", topic: "Quantum Mechanics Basics", courseBatch: "Physics (B1)", submittedAt: "2024-05-15", assignmentId: "ASGN-001", fileName: "quantum_mechanics.txt", status: EvaluationStatus.PENDING, content: "Quantum mechanics is a fundamental theory...", wordLimit: 1500, maxMarks: 100 },
  { id: "s2", studentName: "Jane Smith", enrollmentNo: "EN2024-015", topic: "Organic Chemistry Intro", courseBatch: "Chemistry (B2)", submittedAt: "2024-05-16", assignmentId: "ASGN-002", fileName: "organic_chem.txt", status: EvaluationStatus.PENDING, content: "Organic chemistry is a branch of chemistry...", wordLimit: 2000, maxMarks: 100 },
  { id: "s3", studentName: "Alice Johnson", enrollmentNo: "EN2024-022", topic: "Macroeconomics Trends", courseBatch: "Economics (B1)", submittedAt: "2024-05-16", assignmentId: "ASGN-005", fileName: "macro_econ.txt", status: EvaluationStatus.PENDING, content: "Macroeconomics deals with performance...", wordLimit: 1200, maxMarks: 100 },
  { id: "s4", studentName: "Bob Wilson", enrollmentNo: "EN2024-030", topic: "Data Structures & Algos", courseBatch: "CS (B3)", submittedAt: "2024-05-17", assignmentId: "ASGN-010", fileName: "dsa_report.txt", status: EvaluationStatus.PENDING, content: "A data structure is a data organization...", wordLimit: 3000, maxMarks: 100 },
  { id: "s5", studentName: "Charlie Brown", enrollmentNo: "EN2024-045", topic: "Abstract Algebra", courseBatch: "Math (B1)", submittedAt: "2024-05-18", assignmentId: "ASGN-004", fileName: "algebra_intro.txt", status: EvaluationStatus.PENDING, content: "Abstract algebra is the set of advanced...", wordLimit: 1800, maxMarks: 100 },
  { id: "s6", studentName: "Diana Prince", enrollmentNo: "EN2024-050", topic: "Classical Literature", courseBatch: "Arts (B2)", submittedAt: "2024-05-18", assignmentId: "ASGN-008", fileName: "lit_study.txt", status: EvaluationStatus.PENDING, content: "Classical literature refers to the great...", wordLimit: 2500, maxMarks: 100 },
  { id: "s7", studentName: "Edward Norton", enrollmentNo: "EN2024-060", topic: "Psychology 101", courseBatch: "Humanities (B1)", submittedAt: "2024-05-19", assignmentId: "ASGN-012", fileName: "psych_basics.txt", status: EvaluationStatus.PENDING, content: "Psychology is the scientific study...", wordLimit: 1500, maxMarks: 100 },
  { id: "s8", studentName: "Fiona Apple", enrollmentNo: "EN2024-072", topic: "Linear Regression", courseBatch: "Statistics (B1)", submittedAt: "2024-05-20", assignmentId: "ASGN-003", fileName: "stats_hw.txt", status: EvaluationStatus.PENDING, content: "Linear regression is a linear approach...", wordLimit: 1000, maxMarks: 100 },
  { id: "s9", studentName: "George Miller", enrollmentNo: "EN2024-080", topic: "Operating Systems", courseBatch: "CS (B2)", submittedAt: "2024-05-20", assignmentId: "ASGN-009", fileName: "os_concepts.txt", status: EvaluationStatus.PENDING, content: "An operating system is system software...", wordLimit: 2200, maxMarks: 100 },
  { id: "s10", studentName: "Hannah Abbott", enrollmentNo: "EN2024-095", topic: "International Law", courseBatch: "Law (B3)", submittedAt: "2024-05-21", assignmentId: "ASGN-015", fileName: "intl_law_brief.txt", status: EvaluationStatus.PENDING, content: "International law is the set of rules...", wordLimit: 1500, maxMarks: 100 },

  // Evaluated (Completed)
  { id: "e1", studentName: "Kevin Hart", enrollmentNo: "EN2024-101", topic: "Web Security", courseBatch: "CS (B1)", submittedAt: "2024-05-10", assignmentId: "ASGN-SEC-01", status: EvaluationStatus.COMPLETED, content: "Web security content...", fileName: "web_sec_01.txt", result: { totalScore: 88, maxScore: 100, qualitativeFeedback: "Excellent understanding of SQL injection mitigations.", breakdown: [], evaluatedAt: "2024-05-11" } },
  { id: "e2", studentName: "Liam Neeson", enrollmentNo: "EN2024-102", topic: "Action Cinema History", courseBatch: "Arts (B1)", submittedAt: "2024-05-11", assignmentId: "ASGN-ART-04", status: EvaluationStatus.COMPLETED, content: "Action history content...", fileName: "action_history.txt", result: { totalScore: 92, maxScore: 100, qualitativeFeedback: "Very detailed analysis of 90s action choreography.", breakdown: [], evaluatedAt: "2024-05-12" } },
  { id: "e3", studentName: "Monica Bellucci", enrollmentNo: "EN2024-103", topic: "Italian Renaissance", courseBatch: "Arts (B2)", submittedAt: "2024-05-11", assignmentId: "ASGN-ART-02", status: EvaluationStatus.COMPLETED, content: "Renaissance art analysis...", fileName: "renaissance.txt", result: { totalScore: 75, maxScore: 100, qualitativeFeedback: "Good content, but needs more citations from primary sources.", breakdown: [], evaluatedAt: "2024-05-12" } },
  { id: "e4", studentName: "Natalie Portman", enrollmentNo: "EN2024-104", topic: "Neuroscience Basics", courseBatch: "Science (B3)", submittedAt: "2024-05-12", assignmentId: "ASGN-SCI-09", status: EvaluationStatus.COMPLETED, content: "Neuroscience content...", fileName: "neuro.txt", result: { totalScore: 95, maxScore: 100, qualitativeFeedback: "Exceptional paper. High scientific rigor.", breakdown: [], evaluatedAt: "2024-05-13" } },
  { id: "e5", studentName: "Oscar Isaac", enrollmentNo: "EN2024-105", topic: "Acting Methodologies", courseBatch: "Arts (B3)", submittedAt: "2024-05-13", assignmentId: "ASGN-ART-12", status: EvaluationStatus.COMPLETED, content: "Acting theory...", fileName: "acting.txt", result: { totalScore: 82, maxScore: 100, qualitativeFeedback: "Strong thesis on Stanislavski's system.", breakdown: [], evaluatedAt: "2024-05-14" } },
  { id: "e6", studentName: "Penelope Cruz", enrollmentNo: "EN2024-106", topic: "Spanish Literature", courseBatch: "Humanities (B2)", submittedAt: "2024-05-13", assignmentId: "ASGN-HUM-05", status: EvaluationStatus.COMPLETED, content: "Lit analysis...", fileName: "span_lit.txt", result: { totalScore: 87, maxScore: 100, qualitativeFeedback: "Eloquent writing style and profound analysis.", breakdown: [], evaluatedAt: "2024-05-14" } },
  { id: "e7", studentName: "Quentin Tarantino", enrollmentNo: "EN2024-107", topic: "Non-Linear Narratives", courseBatch: "Arts (B1)", submittedAt: "2024-05-14", assignmentId: "ASGN-ART-08", status: EvaluationStatus.COMPLETED, content: "Narrative theory...", fileName: "pulp.txt", result: { totalScore: 91, maxScore: 100, qualitativeFeedback: "Highly creative approach to narrative structures.", breakdown: [], evaluatedAt: "2024-05-15" } },
  { id: "e8", studentName: "Robert De Niro", enrollmentNo: "EN2024-108", topic: "Method Acting Theory", courseBatch: "Arts (B2)", submittedAt: "2024-05-14", assignmentId: "ASGN-ART-15", status: EvaluationStatus.COMPLETED, content: "Performance theory...", fileName: "acting_v2.txt", result: { totalScore: 84, maxScore: 100, qualitativeFeedback: "Detailed practical examples provided.", breakdown: [], evaluatedAt: "2024-05-15" } },
  { id: "e9", studentName: "Scarlett Johansson", enrollmentNo: "EN2024-109", topic: "Voice Acting Tech", courseBatch: "Arts (B3)", submittedAt: "2024-05-15", assignmentId: "ASGN-ART-19", status: EvaluationStatus.COMPLETED, content: "Voice tech...", fileName: "voice.txt", result: { totalScore: 79, maxScore: 100, qualitativeFeedback: "Technically sound, but could explore emotional depth more.", breakdown: [], evaluatedAt: "2024-05-16" } },
  { id: "e10", studentName: "Tom Hardy", enrollmentNo: "EN2024-110", topic: "Physical Transformation", courseBatch: "Arts (B1)", submittedAt: "2024-05-15", assignmentId: "ASGN-ART-21", status: EvaluationStatus.COMPLETED, content: "Physical prep...", fileName: "bane.txt", result: { totalScore: 83, maxScore: 100, qualitativeFeedback: "Impressive focus on the physicality of performance.", breakdown: [], evaluatedAt: "2024-05-16" } },
];

const INITIAL_ASSIGNMENT_TEMPLATES: AssignmentTemplate[] = [
  { id: 'at1', course: 'Computer Science', batch: 'B1', title: 'Final Capstone Project Proposal', description: 'Submit a 5-page proposal...', marks: 100, wordCount: 2000, lastDate: '2024-12-15', promptId: 'p1' },
  { id: 'at2', course: 'Physics', batch: 'B2', title: 'Thermodynamics Lab Analysis', description: 'Experimental analysis...', marks: 50, wordCount: 1500, lastDate: '2024-11-30', promptId: 'p2' },
];

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>(AppTab.DASHBOARD);
  const [dashboardTab, setDashboardTab] = useState<'submitted' | 'evaluated'>('submitted');
  const [rubric, setRubric] = useState<RubricItem[]>(DEFAULT_RUBRIC);
  const [promptTemplates, setPromptTemplates] = useState<PromptTemplate[]>([]);
  const [assignmentTemplates, setAssignmentTemplates] = useState<AssignmentTemplate[]>(INITIAL_ASSIGNMENT_TEMPLATES);
  const [dashboardData, setDashboardData] = useState<Assignment[]>(DASHBOARD_DUMMY_DATA);
  
  // Dashboard Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [filterCourse, setFilterCourse] = useState('');
  const [filterBatch, setFilterBatch] = useState('');
  const [filterAsgnId, setFilterAsgnId] = useState('');
  const [submissionDateFilter, setSubmissionDateFilter] = useState('');

  const [isProcessing, setIsProcessing] = useState(false);
  const [currentAssignment, setCurrentAssignment] = useState<Assignment | null>(null);
  const [isTransmitting, setIsTransmitting] = useState(false);
  const [hasTransmitted, setHasTransmitted] = useState(false);

  // Drawer states
  const [detailsDrawerItem, setDetailsDrawerItem] = useState<Assignment | null>(null);
  const [evaluationDrawerItem, setEvaluationDrawerItem] = useState<Assignment | null>(null);
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  const filteredData = useMemo(() => {
    return dashboardData.filter(item => {
      const matchesSearch = item.studentName.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           item.enrollmentNo.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCourse = !filterCourse || item.courseBatch?.toLowerCase().includes(filterCourse.toLowerCase());
      const matchesBatch = !filterBatch || item.courseBatch?.toLowerCase().includes(filterBatch.toLowerCase());
      const matchesAsgnId = !filterAsgnId || item.assignmentId.toLowerCase().includes(filterAsgnId.toLowerCase());
      const matchesDate = !submissionDateFilter || item.submittedAt.includes(submissionDateFilter);
      return matchesSearch && matchesCourse && matchesBatch && matchesAsgnId && matchesDate;
    });
  }, [dashboardData, searchQuery, filterCourse, filterBatch, filterAsgnId, submissionDateFilter]);

  const submittedList = useMemo(() => filteredData.filter(d => d.status !== EvaluationStatus.COMPLETED), [filteredData]);
  const evaluatedList = useMemo(() => filteredData.filter(d => d.status === EvaluationStatus.COMPLETED), [filteredData]);

  const handleQuickEvaluate = async (assignment: Assignment) => {
    setEvaluationDrawerItem({ ...assignment, status: EvaluationStatus.ANALYZING });
    try {
      const result = await evaluateAssignment(
        assignment.content || "Demo content...",
        rubric,
        { assignmentId: assignment.assignmentId, enrollmentNo: assignment.enrollmentNo }
      );
      const completed = { ...assignment, status: EvaluationStatus.COMPLETED, result };
      setEvaluationDrawerItem(completed);
      setDashboardData(prev => prev.map(item => item.id === assignment.id ? completed : item));
    } catch (error) {
      setEvaluationDrawerItem({ ...assignment, status: EvaluationStatus.FAILED });
    }
  };

  const clearFilters = () => {
    setFilterCourse('');
    setFilterBatch('');
    setFilterAsgnId('');
    setSubmissionDateFilter('');
    setSearchQuery('');
  };

  const renderDashboard = () => (
    <div className="space-y-6 pb-12 animate-in fade-in duration-700">
      {/* Search & Global Filter Row */}
      <div className="flex flex-col md:flex-row gap-4 items-center justify-between">
        <div className="relative w-full md:w-96 group">
          <input 
            type="text" 
            placeholder="Search enrollment or name..." 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-11 pr-4 py-3 bg-white/60 backdrop-blur-md border border-slate-200 rounded-2xl text-sm font-medium focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 outline-none transition-all shadow-sm group-hover:bg-white"
          />
          <svg className="absolute left-4 top-3.5 w-4 h-4 text-slate-400 transition-colors group-focus-within:text-violet-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <div className="flex items-center gap-2">
          <button 
            onClick={() => setIsFilterDrawerOpen(true)}
            className="flex items-center gap-2 px-5 py-3 bg-white/80 backdrop-blur-md border border-slate-200 rounded-2xl text-sm font-black text-slate-600 hover:bg-violet-600 hover:text-white hover:border-violet-600 transition-all shadow-sm hover:shadow-lg hover:shadow-violet-200"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
            </svg>
            Refine View
          </button>
        </div>
      </div>

      {/* Mini Stats Tiles */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Submissions', value: '254', gradient: 'from-violet-500 to-indigo-600', icon: 'M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197' },
          { label: 'Pending AI', value: submittedList.length, gradient: 'from-amber-400 to-orange-500', icon: 'M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z' },
          { label: 'Evaluated', value: evaluatedList.length, gradient: 'from-emerald-400 to-teal-600', icon: 'M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z' },
          { label: 'Portal Sync', value: '99%', gradient: 'from-fuchsia-500 to-pink-600', icon: 'M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15' },
        ].map((stat, i) => (
          <div key={i} className="bg-gradient-to-br from-white to-slate-50 p-4 rounded-3xl shadow-sm border border-slate-100 flex items-center gap-4 group hover:border-violet-200 transition-all hover:shadow-xl hover:shadow-indigo-500/5">
            <div className={`p-2.5 bg-gradient-to-tr ${stat.gradient} rounded-2xl text-white shadow-lg group-hover:scale-110 transition-transform`}>
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d={stat.icon} />
              </svg>
            </div>
            <div>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-[0.15em] mb-0.5">{stat.label}</p>
              <p className="text-xl font-black text-slate-800 leading-tight">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Content Area with Tabs */}
      <div className="bg-white/80 backdrop-blur-xl rounded-[2.5rem] shadow-sm border border-slate-200/60 overflow-hidden transition-all">
        <div className="flex bg-slate-50/50 p-1.5 m-2 rounded-[2rem] border border-slate-200/50">
          <button 
            onClick={() => setDashboardTab('submitted')}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-[1.5rem] transition-all duration-300 ${dashboardTab === 'submitted' ? 'bg-gradient-to-r from-white via-indigo-50 to-violet-50 text-indigo-700 shadow-md border border-white/80' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Assignment Submitted ({submittedList.length})
          </button>
          <button 
            onClick={() => setDashboardTab('evaluated')}
            className={`flex-1 py-4 text-xs font-black uppercase tracking-widest rounded-[1.5rem] transition-all duration-300 ${dashboardTab === 'evaluated' ? 'bg-gradient-to-r from-white via-indigo-50 to-violet-50 text-indigo-700 shadow-md border border-white/80' : 'text-slate-400 hover:text-slate-600'}`}
          >
            Assignment Evaluated ({evaluatedList.length})
          </button>
        </div>

        <div className="overflow-x-auto px-2 pb-2">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400/80">
                <th className="px-6 py-6">Student Info</th>
                <th className="px-6 py-6">Assignment</th>
                <th className="px-6 py-6">Course Path</th>
                <th className="px-6 py-6">Timestamp</th>
                {dashboardTab === 'evaluated' && <th className="px-6 py-6">AI Score</th>}
                <th className="px-6 py-6 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100/50">
              {(dashboardTab === 'submitted' ? submittedList : evaluatedList).map((row) => (
                <tr key={row.id} className="hover:bg-indigo-50/30 transition-all group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-violet-50 to-indigo-50 border border-violet-100 flex items-center justify-center text-sm font-black text-violet-600 group-hover:from-violet-600 group-hover:to-indigo-600 group-hover:text-white transition-all shadow-sm">
                        {row.studentName.charAt(0)}
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-800 tracking-tight">{row.studentName}</span>
                        <span className="text-[10px] text-slate-400 font-mono tracking-tighter">{row.enrollmentNo}</span>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[10px] font-black text-indigo-600 bg-indigo-50 border border-indigo-100/50 px-2.5 py-1 rounded-full uppercase tracking-tighter">{row.assignmentId}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-[11px] font-bold text-slate-600">{row.courseBatch}</span>
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500 font-mono">{row.submittedAt}</td>
                  {dashboardTab === 'evaluated' && (
                    <td className="px-6 py-4">
                      <div className={`text-lg font-black tracking-tighter ${row.result!.totalScore >= 80 ? 'text-emerald-600' : 'text-amber-600'}`}>
                        {row.result?.totalScore}%
                      </div>
                    </td>
                  )}
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end gap-1.5 transition-opacity">
                      {dashboardTab === 'submitted' ? (
                        <>
                          <button onClick={() => setDetailsDrawerItem(row)} className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-violet-600 hover:border-violet-200 rounded-xl transition-all shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                            </svg>
                          </button>
                          <button onClick={() => handleQuickEvaluate(row)} className="p-2.5 bg-violet-50 text-violet-600 border border-violet-100 hover:bg-violet-600 hover:text-white rounded-xl transition-all shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                          </button>
                        </>
                      ) : (
                        <>
                          <button onClick={() => setEvaluationDrawerItem(row)} className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-violet-600 hover:border-violet-200 rounded-xl transition-all shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                            </svg>
                          </button>
                          <button onClick={() => handleQuickEvaluate(row)} className="p-2.5 bg-amber-50 text-amber-600 border border-amber-100 hover:bg-amber-500 hover:text-white rounded-xl transition-all shadow-sm">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                            </svg>
                          </button>
                        </>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      
      {/* Filters Overlay */}
      <Drawer isOpen={isFilterDrawerOpen} onClose={() => setIsFilterDrawerOpen(false)} title="Refine Your View">
        <div className="space-y-6">
          <div className="flex flex-col space-y-5">
            {[
              { label: 'Course Pipeline', placeholder: 'Select Course', state: filterCourse, setState: setFilterCourse, options: ["CS", "Arts", "Physics", "Economics", "Math"] },
              { label: 'Batch Identifier', placeholder: 'Select Batch', state: filterBatch, setState: setFilterBatch, options: ["B1", "B2", "B3"] },
            ].map((f, i) => (
              <div key={i}>
                <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">{f.label}</label>
                <select 
                  value={f.state} 
                  onChange={(e) => f.setState(e.target.value)} 
                  className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-4 focus:ring-violet-500/10 focus:border-violet-500/50 transition-all"
                >
                  <option value="">All Streams</option>
                  {f.options.map(o => <option key={o} value={o}>{o}</option>)}
                </select>
              </div>
            ))}
            <div>
              <label className="block text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Assignment ID</label>
              <input 
                type="text" placeholder="Search ID..." value={filterAsgnId} onChange={(e) => setFilterAsgnId(e.target.value)} 
                className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-4 py-3.5 text-sm font-medium outline-none focus:ring-4 focus:ring-violet-500/10 transition-all" 
              />
            </div>
          </div>
          <div className="pt-6 border-t border-slate-100 flex flex-col gap-3">
             <button onClick={() => setIsFilterDrawerOpen(false)} className="w-full py-4 bg-gradient-to-r from-violet-600 to-indigo-600 text-white font-black text-xs uppercase tracking-widest rounded-2xl shadow-xl shadow-indigo-100 transition-all active:scale-[0.98]">
               Apply Filters
             </button>
             <button onClick={clearFilters} className="w-full py-4 bg-white border border-slate-200 text-slate-500 font-black text-xs uppercase tracking-widest rounded-2xl hover:bg-slate-50 transition-all">
               Reset Defaults
             </button>
          </div>
        </div>
      </Drawer>

      <Drawer isOpen={!!detailsDrawerItem} onClose={() => setDetailsDrawerItem(null)} title="Assignment Metadata">
        {detailsDrawerItem && (
          <div className="space-y-6">
            <div className="p-5 bg-gradient-to-br from-violet-50 to-indigo-50 rounded-3xl border border-violet-100 shadow-sm">
              <p className="text-[10px] font-black text-violet-400 uppercase tracking-widest mb-1">Student Candidate</p>
              <p className="text-lg font-black text-violet-900 tracking-tight">{detailsDrawerItem.studentName}</p>
              <p className="text-xs text-indigo-500/60 font-mono font-bold">{detailsDrawerItem.enrollmentNo}</p>
            </div>
            <div className="space-y-3">
              <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em]">Source Content Preview</h4>
              <div className="p-6 bg-slate-900 text-indigo-100/80 rounded-3xl font-mono text-xs leading-relaxed border border-slate-800 shadow-xl overflow-hidden relative">
                <div className="absolute top-0 right-0 p-2 text-[9px] font-black text-slate-700 uppercase bg-slate-800 rounded-bl-xl">Raw View</div>
                {detailsDrawerItem.content || "Encryption protocol active. Preview only..."}
              </div>
            </div>
          </div>
        )}
      </Drawer>

      <Drawer isOpen={!!evaluationDrawerItem} onClose={() => {setEvaluationDrawerItem(null); setHasTransmitted(false);}} title="AI Logic Analysis">
        {evaluationDrawerItem && (
          <div className="space-y-6">
            {evaluationDrawerItem.status === EvaluationStatus.ANALYZING ? (
              <div className="flex flex-col items-center justify-center py-24 text-center">
                 <div className="w-16 h-16 border-4 border-violet-100 border-t-violet-600 rounded-full animate-spin mb-6"></div>
                 <p className="text-lg font-black text-slate-800 tracking-tight">AI Neural Processor Active</p>
                 <p className="text-xs text-slate-400 font-medium">Decoding semantics and assessing rubric alignment...</p>
              </div>
            ) : (
              <ResultCard 
                assignment={evaluationDrawerItem} 
                onSendToPortal={() => setHasTransmitted(true)}
                isSending={isTransmitting}
                sent={hasTransmitted}
              />
            )}
          </div>
        )}
      </Drawer>
    </div>
  );

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {activeTab === AppTab.DASHBOARD && renderDashboard()}
      {activeTab === AppTab.ASSIGNMENTS && <AssignmentManager prompts={promptTemplates} assignmentTemplates={assignmentTemplates} onAddAssignment={(at) => setAssignmentTemplates([at, ...assignmentTemplates])} onDeleteAssignment={(id) => setAssignmentTemplates(assignmentTemplates.filter(at => at.id !== id))} onNavigateToPrompts={() => setActiveTab(AppTab.PROMPT_MANAGEMENT)} />}
      {activeTab === AppTab.PROMPT_MANAGEMENT && <div className="max-w-4xl mx-auto"><RubricManager promptTemplates={promptTemplates} onAddPrompt={(p) => setPromptTemplates([p, ...promptTemplates])} /></div>}
      {activeTab === AppTab.ANALYTICS && <div className="bg-white p-12 rounded-[3rem] border border-slate-200 text-center"><h3 className="font-black text-2xl text-slate-800 mb-2">Insight Engine</h3><p className="text-slate-400">Processing global score trends and cohort performance...</p></div>}
      {activeTab === AppTab.SETTINGS && <div className="max-w-2xl bg-white p-12 rounded-[3rem] border border-slate-200"><h3 className="font-black text-xl text-slate-800 mb-6 uppercase tracking-widest text-sm">Portal Integration</h3><div className="space-y-6"><div><label className="block text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Sync Endpoint</label><input type="text" readOnly value="https://portal.edu/api/v1/sync" className="w-full bg-slate-50 border border-slate-200 rounded-2xl px-6 py-4 text-sm text-slate-500 font-mono" /></div></div></div>}
    </Layout>
  );
};

export default App;