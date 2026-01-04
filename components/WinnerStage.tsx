
import React from 'react';
import { DrawState } from '../types';

interface WinnerStageProps {
  drawState: DrawState;
  currentWinner: string | null;
  participants: string[];
  rotation: number;
}

const WinnerStage: React.FC<WinnerStageProps> = ({ drawState, currentWinner, participants, rotation }) => {
  const COLORS = [
    '#f87171', '#fb923c', '#fbbf24', '#facc15', '#a3e635', 
    '#4ade80', '#34d399', '#2dd4bf', '#22d3ee', '#38bdf8', 
    '#60a5fa', '#818cf8', '#a78bfa', '#c084fc', '#e879f9', '#f472b6'
  ];

  const renderSegments = () => {
    if (participants.length === 0) return null;
    const count = participants.length;
    const angle = 360 / count;
    const radius = 100;

    return participants.map((name, i) => {
      const startAngle = i * angle;
      const endAngle = (i + 1) * angle;
      
      const x1 = radius + radius * Math.cos((Math.PI * startAngle) / 180);
      const y1 = radius + radius * Math.sin((Math.PI * startAngle) / 180);
      const x2 = radius + radius * Math.cos((Math.PI * endAngle) / 180);
      const y2 = radius + radius * Math.sin((Math.PI * endAngle) / 180);

      const largeArcFlag = angle > 180 ? 1 : 0;
      const pathData = `M ${radius} ${radius} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArcFlag} 1 ${x2} ${y2} Z`;

      return (
        <g key={i}>
          <path d={pathData} fill={COLORS[i % COLORS.length]} stroke="rgba(255,255,255,0.2)" strokeWidth="0.5" />
          <text 
            x={radius + (radius * 0.65) * Math.cos((Math.PI * (startAngle + angle / 2)) / 180)}
            y={radius + (radius * 0.65) * Math.sin((Math.PI * (startAngle + angle / 2)) / 180)}
            fill="white"
            fontSize={count > 20 ? "3" : count > 10 ? "5" : "7"}
            fontWeight="bold"
            textAnchor="middle"
            alignmentBaseline="middle"
            transform={`rotate(${startAngle + angle / 2}, ${radius + (radius * 0.65) * Math.cos((Math.PI * (startAngle + angle / 2)) / 180)}, ${radius + (radius * 0.65) * Math.sin((Math.PI * (startAngle + angle / 2)) / 180)})`}
          >
            {name.length > 8 ? name.substring(0, 6) + '...' : name}
          </text>
        </g>
      );
    });
  };

  return (
    <div className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-slate-800 dark:to-slate-900 rounded-3xl p-1 shadow-2xl overflow-hidden relative min-h-[400px] flex flex-col items-center justify-center">
      <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#ffffff 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
      
      {/* 轉盤容器 */}
      <div className="relative z-10 w-full max-w-[320px] aspect-square flex items-center justify-center mt-4">
        {/* 指針 */}
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 z-20">
          <div className="w-8 h-8 bg-white shadow-lg rounded-full flex items-center justify-center">
            <div className="w-0 h-0 border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent border-r-[16px] border-r-primary -mr-4"></div>
          </div>
        </div>

        <div className="w-full h-full relative p-4 rounded-full border-[8px] border-white/10 bg-slate-800 shadow-inner">
           {participants.length > 0 ? (
            <svg 
              viewBox="0 0 200 200" 
              className="w-full h-full transition-transform cubic-bezier(0.1, 0, 0.1, 1)"
              style={{ 
                transform: `rotate(${rotation}deg)`,
                transitionDuration: drawState === DrawState.SPINNING ? '4s' : '0s'
              }}
            >
              {renderSegments()}
              <circle cx="100" cy="100" r="10" fill="white" className="shadow-lg" />
              <circle cx="100" cy="100" r="5" fill="#135bec" />
            </svg>
           ) : (
            <div className="w-full h-full rounded-full border-4 border-dashed border-slate-600 flex items-center justify-center text-slate-500 font-bold text-center p-8">
              請輸入名單以生成轉盤
            </div>
           )}
        </div>
      </div>

      <div className="relative z-10 mt-8 mb-8 text-center px-4">
        <div className={`inline-flex items-center justify-center px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest mb-4 transition-colors
          ${drawState === DrawState.IDLE ? 'bg-slate-500/20 text-slate-400 border border-slate-500/30' : 
            drawState === DrawState.SPINNING ? 'bg-primary/20 text-blue-300 border border-primary/30' :
            'bg-amber-500/20 text-amber-300 border border-amber-500/30'
          }`}>
          {drawState === DrawState.IDLE ? '準備抽獎' : drawState === DrawState.SPINNING ? '正在旋轉中...' : '恭喜幸運兒！'}
        </div>

        <div className="min-h-[60px] flex items-center justify-center">
          {drawState === DrawState.RESULT && currentWinner ? (
            <div className="animate-fade-in">
              <h3 className="text-4xl font-extrabold text-amber-400 tracking-tight drop-shadow-sm mb-1">
                {currentWinner}
              </h3>
              <p className="text-slate-400 text-sm">恭喜成為本次抽獎的幸運贏家！</p>
            </div>
          ) : (
            <p className="text-slate-500 font-medium">
              {drawState === DrawState.SPINNING ? '好運即將降臨...' : '點擊「立即抽獎」開始隨機選取'}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default WinnerStage;
