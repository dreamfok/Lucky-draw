
import React, { useState, useCallback, useMemo, useEffect, useRef } from 'react';
import { Winner, DrawState } from './types';
import Header from './components/Header';
import ParticipantInput from './components/ParticipantInput';
import StatsCards from './components/StatsCards';
import WinnerStage from './components/WinnerStage';
import WinnersList from './components/WinnersList';

const App: React.FC = () => {
  const [participantsText, setParticipantsText] = useState<string>('');
  const [winners, setWinners] = useState<Winner[]>([]);
  const [drawState, setDrawState] = useState<DrawState>(DrawState.IDLE);
  const [currentDisplayWinner, setCurrentDisplayWinner] = useState<string | null>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [wheelRotation, setWheelRotation] = useState<number>(0);
  
  const drawSectionRef = useRef<HTMLDivElement>(null);

  const participantsList = useMemo(() => {
    return participantsText
      .split('\n')
      .map(name => name.trim())
      .filter(name => name.length > 0);
  }, [participantsText]);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const scrollToDraw = () => {
    drawSectionRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleStartDraw = useCallback(() => {
    if (participantsList.length === 0) {
      alert("請先輸入參加者名單！");
      scrollToDraw();
      return;
    }
    if (drawState === DrawState.SPINNING) return;

    setDrawState(DrawState.SPINNING);
    
    // 隨機選出贏家
    const winnerIndex = Math.floor(Math.random() * participantsList.length);
    const finalWinnerName = participantsList[winnerIndex];

    // 計算旋轉角度 (旋轉至少 5 圈 + 抵達目標位置的角度)
    // 轉盤的角度計算：0度在右側，我們需要抵達對應 index 的扇區
    const segmentAngle = 360 / participantsList.length;
    // 加上額外的隨機偏位讓指針不總是停在扇區正中央
    const extraRandomOffset = (Math.random() * 0.8 + 0.1) * segmentAngle;
    const targetRotation = (360 * 8) + (360 - (winnerIndex * segmentAngle) - extraRandomOffset);
    
    setWheelRotation(prev => prev + targetRotation);

    // 等待動畫結束 (約 4 秒)
    setTimeout(() => {
      const newWinner: Winner = {
        id: Math.random().toString(36).substr(2, 9),
        name: finalWinnerName,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        order: winners.length + 1
      };
      setWinners(prev => [newWinner, ...prev]);
      setCurrentDisplayWinner(finalWinnerName);
      setDrawState(DrawState.RESULT);
    }, 4000);

  }, [participantsList, drawState, winners.length]);

  const handleClear = useCallback(() => {
    if (window.confirm("確定要清除所有數據嗎？這將重置所有參加者與中獎記錄。")) {
      setParticipantsText('');
      setWinners([]);
      setCurrentDisplayWinner(null);
      setDrawState(DrawState.IDLE);
      setWheelRotation(0);
    }
  }, []);

  const handleImportCSV = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        const text = e.target?.result as string;
        const names = text.split(/[\r\n,]+/).map(n => n.trim()).filter(n => n.length > 0);
        setParticipantsText(prev => (prev ? prev + '\n' : '') + names.join('\n'));
        scrollToDraw();
      };
      reader.readAsText(file);
    }
    event.target.value = '';
  };

  const handleExportCSV = useCallback(() => {
    if (winners.length === 0) return;
    const csvContent = "data:text/csv;charset=utf-8,#,姓名,中獎時間\n" 
      + winners.map(w => `${w.order},${w.name},${w.time}`).join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `得獎名單_${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, [winners]);

  return (
    <div className="min-h-screen flex flex-col selection:bg-primary/20">
      <Header isDarkMode={isDarkMode} onToggleDarkMode={() => setIsDarkMode(!isDarkMode)} onStartClick={scrollToDraw} />
      
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none opacity-40 dark:opacity-20">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[120px] rounded-full"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/20 blur-[120px] rounded-full"></div>
      </div>

      <main className="flex-1">
        {/* Hero Section */}
        <section id="home" className="pt-24 pb-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/5 text-primary text-sm font-semibold mb-8 animate-fade-in">
            <span className="material-symbols-outlined text-lg">verified</span>
            超過 10,000+ 活動主辦方信任使用
          </div>
          <h1 className="text-5xl sm:text-7xl font-extrabold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 via-primary to-blue-600 dark:from-white dark:via-primary dark:to-blue-400 animate-slide-up">
            隨機抽選，<br />輕鬆簡單。
          </h1>
          <p className="text-xl text-slate-600 dark:text-slate-400 max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: '0.1s' }}>
            專為各類活動、聚會與贈獎設計的最強抽獎引擎。<br className="hidden sm:block"/>
            公平、透明且完全免費。
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
            <button 
              onClick={scrollToDraw}
              className="px-8 py-4 bg-primary hover:bg-blue-600 text-white rounded-full font-bold text-lg shadow-xl shadow-primary/25 transition-all hover:scale-105 active:scale-95"
            >
              立即開始抽獎
            </button>
            <button className="px-8 py-4 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full font-bold text-lg transition-all hover:bg-slate-50 dark:hover:bg-slate-700">
              使用指南
            </button>
          </div>
        </section>

        {/* Feature Grid */}
        <section id="features" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { icon: 'shield_check', title: '公平透明', desc: '基於算法的隨機選擇，確保每位參加者都有相等的獲勝機會。' },
              { icon: 'speed', title: '幸運大轉盤', desc: '動態轉盤動畫，為您的活動營造緊張刺激的氛圍。' },
              { icon: 'file_download', title: '匯出結果', desc: '輕鬆下載 CSV 格式的得獎名單，方便後續行政管理。' }
            ].map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white/50 dark:bg-slate-800/50 backdrop-blur-sm border border-slate-200 dark:border-slate-700 hover:border-primary/50 transition-colors group">
                <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined">{feature.icon}</span>
                </div>
                <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                <p className="text-slate-500 dark:text-slate-400 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Main Draw Engine */}
        <section ref={drawSectionRef} id="draw" className="py-20 bg-slate-50 dark:bg-slate-900/50 border-y border-slate-200 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-5 flex flex-col gap-6">
                <div>
                  <h2 className="text-3xl font-bold tracking-tight mb-2">配置參加者</h2>
                  <p className="text-slate-500 dark:text-slate-400">匯入您的出席名單或手動輸入姓名。</p>
                </div>
                
                <ParticipantInput 
                  value={participantsText} 
                  onChange={setParticipantsText} 
                  onClear={handleClear}
                  onImport={handleImportCSV}
                />
              </div>

              <div className="lg:col-span-7 flex flex-col gap-8">
                <StatsCards 
                  totalParticipants={participantsList.length} 
                  winnersSelected={winners.length} 
                />

                <button 
                  onClick={handleStartDraw}
                  disabled={drawState === DrawState.SPINNING}
                  className={`group relative w-full overflow-hidden rounded-2xl shadow-xl transition-all duration-300 h-24 flex items-center justify-center
                    ${drawState === DrawState.SPINNING 
                      ? 'bg-slate-400 cursor-not-allowed opacity-50' 
                      : 'bg-primary hover:bg-blue-600 shadow-primary/20 hover:scale-[1.02] active:scale-[0.98]'
                    }`}
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700"></div>
                  <div className="flex items-center gap-4 text-white">
                    <span className={`material-symbols-outlined text-5xl ${drawState === DrawState.SPINNING ? 'animate-spin' : ''}`}>
                      {drawState === DrawState.SPINNING ? 'progress_activity' : 'play_circle'}
                    </span>
                    <span className="text-3xl font-extrabold tracking-wide">
                      {drawState === DrawState.SPINNING ? '旋轉中...' : '立即抽獎'}
                    </span>
                  </div>
                </button>

                <WinnerStage 
                  drawState={drawState} 
                  currentWinner={currentDisplayWinner}
                  participants={participantsList}
                  rotation={wheelRotation}
                />

                <WinnersList 
                  winners={winners} 
                  onExport={handleExportCSV}
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-3 mb-6">
            <div className="size-8 bg-primary/10 rounded flex items-center justify-center text-primary">
              <span className="material-symbols-outlined">casino</span>
            </div>
            <span className="text-xl font-bold">Lucky Draw Pro</span>
          </div>
          <p className="text-slate-400 dark:text-slate-500 mb-8 max-w-md mx-auto">
            讓每一場活動都充滿驚喜。您的首選抽獎與隨機選擇工具。
          </p>
          <div className="flex justify-center gap-8 text-sm text-slate-500 mb-8">
            <a href="#" className="hover:text-primary transition-colors">隱私政策</a>
            <a href="#" className="hover:text-primary transition-colors">服務條款</a>
            <a href="#" className="hover:text-primary transition-colors">聯絡支援</a>
          </div>
          <div className="text-xs text-slate-400">
            © {new Date().getFullYear()} Lucky Draw Pro. 保留所有權利。
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
