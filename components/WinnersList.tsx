
import React from 'react';
import { Winner } from '../types';

interface WinnersListProps {
  winners: Winner[];
  onExport: () => void;
}

const WinnersList: React.FC<WinnersListProps> = ({ winners, onExport }) => {
  const getInitials = (name: string) => {
    return name.substring(0, 1).toUpperCase();
  };

  return (
    <div className="flex flex-col gap-4 flex-1">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-bold flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">history</span>
          中獎歷史記錄
        </h3>
        {winners.length > 0 && (
          <button 
            onClick={onExport}
            className="text-sm font-bold text-primary hover:text-blue-600 dark:hover:text-blue-400 flex items-center gap-1 transition-colors px-3 py-1.5 rounded-lg hover:bg-primary/5"
          >
            <span className="material-symbols-outlined text-lg">download</span>
            匯出 CSV
          </button>
        )}
      </div>
      <div className="bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700 overflow-hidden flex flex-col shadow-sm">
        {/* Header */}
        <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700 text-xs font-bold uppercase text-slate-500 dark:text-slate-400 tracking-widest">
          <div className="col-span-1">序號</div>
          <div className="col-span-7">得獎者姓名</div>
          <div className="col-span-4 text-right">中獎時間</div>
        </div>
        
        {/* List Items */}
        <div className="divide-y divide-slate-100 dark:divide-slate-700 overflow-y-auto max-h-[300px] custom-scrollbar">
          {winners.length === 0 ? (
            <div className="p-12 flex flex-col items-center justify-center text-center text-slate-400 dark:text-slate-500">
              <span className="material-symbols-outlined text-5xl mb-3 opacity-30">inbox</span>
              <p className="text-sm font-medium">目前尚無得獎記錄</p>
            </div>
          ) : (
            winners.map((winner, index) => (
              <div key={winner.id} className="grid grid-cols-12 gap-4 px-6 py-4 items-center hover:bg-slate-50 dark:hover:bg-slate-700/50 transition-colors animate-fade-in">
                <div className="col-span-1 font-mono text-sm text-slate-400">#{winners.length - index}</div>
                <div className="col-span-7 font-bold flex items-center gap-3">
                  <div className="size-9 rounded-full bg-gradient-to-br from-primary to-blue-400 flex items-center justify-center text-white text-sm font-black shadow-sm">
                    {getInitials(winner.name)}
                  </div>
                  <span className="text-slate-700 dark:text-slate-200">{winner.name}</span>
                </div>
                <div className="col-span-4 text-right text-sm font-medium text-slate-500 dark:text-slate-400">{winner.time}</div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default WinnersList;
