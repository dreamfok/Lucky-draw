
import React from 'react';

interface StatsCardsProps {
  totalParticipants: number;
  winnersSelected: number;
}

const StatsCards: React.FC<StatsCardsProps> = ({ totalParticipants, winnersSelected }) => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="size-12 rounded-xl bg-blue-50 dark:bg-blue-900/20 flex items-center justify-center text-primary">
          <span className="material-symbols-outlined text-2xl">groups</span>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">參加總人數</p>
          <p className="text-2xl font-black">{totalParticipants}</p>
        </div>
      </div>
      <div className="bg-white dark:bg-slate-800 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 shadow-sm flex items-center gap-4">
        <div className="size-12 rounded-xl bg-amber-50 dark:bg-amber-900/20 flex items-center justify-center text-amber-600 dark:text-amber-500">
          <span className="material-symbols-outlined text-2xl">emoji_events</span>
        </div>
        <div>
          <p className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">累計得獎人數</p>
          <p className="text-2xl font-black">{winnersSelected}</p>
        </div>
      </div>
    </div>
  );
};

export default StatsCards;
