
import React, { useState } from 'react';
import { Assignment, EvaluationStatus } from '../types';

interface FileProcessorProps {
  onProcess: (assignment: Partial<Assignment>) => void;
  isProcessing: boolean;
}

const FileProcessor: React.FC<FileProcessorProps> = ({ onProcess, isProcessing }) => {
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [assignmentId, setAssignmentId] = useState('');
  const [content, setContent] = useState('');
  const [fileName, setFileName] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setFileName(file.name);
      const reader = new FileReader();
      reader.onload = (event) => {
        setContent(event.target?.result as string);
      };
      reader.readAsText(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!enrollmentNo || !assignmentId || !content) {
      alert("Please fill all fields and provide assignment content.");
      return;
    }
    onProcess({
      enrollmentNo,
      assignmentId,
      content,
      fileName,
      submittedAt: new Date().toISOString(),
      status: EvaluationStatus.PENDING
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
      <h2 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <svg className="w-5 h-5 text-indigo-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
        </svg>
        Ingest Assignment
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Enrollment No.</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g., EN2024-001"
              value={enrollmentNo}
              onChange={(e) => setEnrollmentNo(e.target.value)}
              disabled={isProcessing}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Assignment ID</label>
            <input
              type="text"
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500"
              placeholder="e.g., ASGN-MATH-01"
              value={assignmentId}
              onChange={(e) => setAssignmentId(e.target.value)}
              disabled={isProcessing}
            />
          </div>
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Assignment Content (Text/File)</label>
          <div className="mt-1 flex flex-col gap-2">
            <textarea
              rows={6}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 text-sm"
              placeholder="Paste assignment text here or upload a file..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              disabled={isProcessing}
            />
            <div className="flex items-center gap-2">
              <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-md text-sm border border-slate-300 transition-colors">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15.172 7l-6.586 6.586a2 2 0 102.828 2.828l6.414-6.586a4 4 0 00-5.656-5.656l-6.415 6.585a6 6 0 108.486 8.486L20.5 13" />
                </svg>
                {fileName || "Upload Document (.txt, .md)"}
                <input type="file" className="hidden" accept=".txt,.md" onChange={handleFileChange} disabled={isProcessing} />
              </label>
            </div>
          </div>
        </div>
        <button
          type="submit"
          disabled={isProcessing}
          className={`w-full py-3 px-4 rounded-md font-semibold text-white transition-all shadow-md flex items-center justify-center gap-2 ${
            isProcessing ? 'bg-slate-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 active:scale-[0.98]'
          }`}
        >
          {isProcessing ? (
            <>
              <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analyzing and Evaluating...
            </>
          ) : (
            'Initiate AI Evaluation'
          )}
        </button>
      </form>
    </div>
  );
};

export default FileProcessor;
