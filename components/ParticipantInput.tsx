
import React from 'react';

interface ParticipantInputProps {
  value: string;
  onChange: (val: string) => void;
  onClear: () => void;
  onImport: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

const ParticipantInput: React.FC<ParticipantInputProps> = ({ value, onChange, onClear, onImport }) => {
  return (
    <div className="bg-white dark:bg-slate-800 rounded-2xl shadow-sm border border-slate-200 dark:border-slate-700 flex flex-col flex-1 min-h-[500px] overflow-hidden">
      <div className="p-4 border-b border-slate-200 dark:border-slate-700 bg-slate-50/50 dark:bg-slate-800/50 flex justify-between items-center">
        <label className="font-semibold text-sm flex items-center gap-2" htmlFor="participants">
          <span className="material-symbols-outlined text-lg text-slate-400">list</span>
          參加者名單
        </label>
        <span className="text-xs font-medium px-2 py-1 bg-primary/10 text-primary rounded-full">
          手動輸入
        </span>
      </div>
      <textarea 
        id="participants"
        className="custom-scrollbar form-textarea flex-1 w-full resize-none border-0 bg-transparent p-6 text-base focus:ring-0 placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:bg-slate-50 dark:focus:bg-slate-900/50 transition-colors leading-relaxed"
        placeholder="請在此貼上姓名，每行一位參加者...&#10;王小明&#10;李大華&#10;張美麗"
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className="p-4 bg-slate-50 dark:bg-slate-900/30 border-t border-slate-200 dark:border-slate-700 flex gap-3">
        <label className="flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-600 hover:bg-white dark:hover:bg-slate-700 hover:border-slate-300 dark:hover:border-slate-500 transition-all text-sm font-semibold shadow-sm bg-white dark:bg-slate-800 cursor-pointer group">
          <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">upload_file</span>
          匯入 CSV/TXT
          <input type="file" accept=".csv,.txt" onChange={onImport} className="hidden" />
        </label>
        <button 
          onClick={onClear}
          className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-red-200 dark:border-red-900/50 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-all text-sm font-semibold bg-white dark:bg-slate-800 group"
        >
          <span className="material-symbols-outlined text-lg group-hover:scale-110 transition-transform">delete</span>
          清空
        </button>
      </div>
    </div>
  );
};

export default ParticipantInput;
