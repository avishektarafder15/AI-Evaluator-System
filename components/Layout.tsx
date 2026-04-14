import React, { useState } from 'react';
import Sidebar from './Sidebar';
import { AppTab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  return (
    <div className="min-h-screen flex bg-gradient-to-br from-slate-50 via-white to-indigo-50/30 relative overflow-hidden">
      {/* Decorative background blobs */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-violet-200/20 blur-[120px] rounded-full -z-10 animate-pulse"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-200/20 blur-[120px] rounded-full -z-10"></div>
      
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)}
      />
      
      <div className="flex-grow flex flex-col h-screen overflow-hidden transition-all duration-300 ease-in-out">
        <header className="bg-white/70 backdrop-blur-xl border-b border-slate-200/60 px-4 lg:px-8 py-4 flex justify-between items-center z-20 shadow-sm relative">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2.5 rounded-xl hover:bg-violet-50 text-slate-600 hover:text-violet-600 transition-all focus:outline-none focus:ring-2 focus:ring-violet-500/20"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h2 className="text-xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-indigo-950 to-slate-500 hidden sm:block uppercase">
              {activeTab.replace('_', ' ')}
            </h2>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 px-3 py-1.5 bg-white border border-slate-200 rounded-full shadow-sm">
              <span className="w-2 h-2 bg-gradient-to-tr from-violet-500 to-indigo-500 rounded-full animate-pulse"></span>
              <span className="text-[10px] font-black text-slate-600 uppercase tracking-widest">v1.0.0-Beta</span>
            </div>
            <button className="p-2.5 text-slate-400 hover:text-violet-600 bg-white hover:bg-violet-50 border border-slate-200 rounded-xl transition-all shadow-sm">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
          </div>
        </header>
        
        <main className="flex-grow overflow-y-auto p-4 lg:p-8">
          <div className="max-w-7xl mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;