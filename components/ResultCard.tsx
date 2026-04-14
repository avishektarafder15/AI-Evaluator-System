import React from 'react';
import { Assignment } from '../types';

interface ResultCardProps {
  assignment: Assignment;
  onSendToPortal: () => void;
  isSending: boolean;
  sent: boolean;
}

const ResultCard: React.FC<ResultCardProps> = ({ assignment, onSendToPortal, isSending, sent }) => {
  if (!assignment.result) return null;

  const { result } = assignment;
  
  const getScoreColor = (score: number) => {
    if (score >= 80) return 'text-emerald-600';
    if (score >= 50) return 'text-amber-600';
    return 'text-rose-600';
  };

  const getProgressColor = (score: number) => {
    if (score >= 80) return 'from-emerald-400 to-teal-500';
    if (score >= 50) return 'from-amber-400 to-orange-500';
    return 'from-rose-400 to-pink-500';
  };

  return (
    <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-indigo-900/5 border border-slate-100 overflow-hidden animate-in zoom-in-95 duration-500">
      <div className="bg-gradient-to-br from-indigo-50/50 to-white border-b border-indigo-100/50 p-8 flex justify-between items-end">
        <div>
          <p className="text-[10px] font-black text-indigo-400 uppercase tracking-widest mb-1">Evaluation Outcome</p>
          <h3 className="text-xl font-black text-indigo-950 tracking-tight">{assignment.assignmentId}</h3>
          <p className="text-xs text-indigo-600 font-bold opacity-60">{assignment.enrollmentNo}</p>
        </div>
        <div className="text-right">
          <div className={`text-5xl font-black tracking-tighter ${getScoreColor(result.totalScore)}`}>
            {result.totalScore}<span className="text-xl text-slate-300 ml-1">/100</span>
          </div>
        </div>
      </div>
      
      <div className="p-8 space-y-8">
        <div>
          <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4">Neural Scoring Breakdown</h4>
          <div className="space-y-6">
            {result.breakdown.map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-bold text-slate-700">{item.criterion}</span>
                  <span className="text-xs font-black text-slate-900 bg-slate-100 px-2 py-1 rounded-lg">{item.score}%</span>
                </div>
                <div className="w-full bg-slate-100 rounded-full h-2.5 overflow-hidden p-0.5">
                  <div 
                    className={`h-full rounded-full bg-gradient-to-r ${getProgressColor(item.score)} shadow-lg shadow-indigo-200 transition-all duration-1000 ease-out`}
                    style={{ width: `${item.score}%` }}
                  ></div>
                </div>
                <p className="text-[11px] text-slate-400 font-medium italic">"{item.comment}"</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-violet-50/50 to-indigo-50/50 rounded-3xl p-6 border border-violet-100/50">
          <h4 className="text-[10px] font-black text-violet-600 uppercase tracking-widest mb-3">AI Contextual Insights</h4>
          <p className="text-sm text-slate-600 font-medium leading-relaxed italic">"{result.qualitativeFeedback}"</p>
        </div>

        <button
          onClick={onSendToPortal}
          disabled={isSending || sent}
          className={`w-full py-4 px-6 rounded-2xl font-black text-xs uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-3 ${
            sent 
              ? 'bg-emerald-50 text-emerald-600 border border-emerald-100'
              : 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-xl shadow-indigo-200 hover:scale-[1.02] active:scale-95'
          }`}
        >
          {sent ? (
            <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>PORTAL SYNCED</>
          ) : (
            <><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4" /></svg>TRANSMIT RESULTS</>
          )}
        </button>
      </div>
    </div>
  );
};

export default ResultCard;