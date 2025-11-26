import React, { useState, useEffect, useCallback } from 'react';
import { Button } from './components/Button';
import { HistoryLog } from './components/HistoryLog';
import { ActionType, HistoryItem } from './types';

const App: React.FC = () => {
  const [count, setCount] = useState<number>(0);
  const [step, setStep] = useState<number>(1);
  const [history, setHistory] = useState<HistoryItem[]>([]);

  // Log count changes to console
  useEffect(() => {
    console.log('Current count:', count);
  }, [count]);

  const addToHistory = (action: ActionType, prev: number, curr: number) => {
    const newItem: HistoryItem = {
      id: crypto.randomUUID(),
      action,
      previousValue: prev,
      newValue: curr,
      timestamp: new Date()
    };
    setHistory(prevHistory => [newItem, ...prevHistory].slice(0, 50)); // Keep last 50
    console.log('History Added:', newItem);
  };

  const handleIncrement = useCallback(() => {
    const next = count + step;
    addToHistory(ActionType.INCREMENT, count, next);
    setCount(next);
  }, [count, step]);

  const handleDecrement = useCallback(() => {
    const next = count - step;
    addToHistory(ActionType.DECREMENT, count, next);
    setCount(next);
  }, [count, step]);

  const handleReset = useCallback(() => {
    addToHistory(ActionType.RESET, count, 0);
    setCount(0);
  }, [count]);

  const handleStepChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseInt(e.target.value) || 1;
    setStep(Math.max(1, val));
    console.log('Step changed to:', Math.max(1, val));
  };


  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return; // Ignore if typing in input

      switch (e.key) {
        case 'ArrowUp':
        case '+':
          handleIncrement();
          break;
        case 'ArrowDown':
        case '-':
          handleDecrement();
          break;
        case 'Escape':
        case 'Backspace': // Optional safety
          handleReset();
          break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleIncrement, handleDecrement, handleReset]);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-indigo-500/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12 min-h-screen flex flex-col lg:flex-row gap-8 lg:gap-12">

        {/* Main Content Area */}
        <main className="flex-1 flex flex-col gap-6">

          {/* Header */}
          <header className="flex items-center justify-between pb-6 border-b border-slate-800/60">
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
                Smart Counter
              </h1>
              <p className="text-slate-400 text-sm mt-1">Advanced counting with AI insights</p>
            </div>
            <div className="hidden sm:flex items-center gap-2 text-xs font-medium text-slate-500 bg-slate-900/50 px-3 py-1.5 rounded-full border border-slate-800">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              System Active
            </div>
          </header>

          {/* Counter Card */}
          <div className="bg-slate-900/50 backdrop-blur-xl rounded-3xl p-8 border border-slate-800 shadow-2xl relative overflow-hidden">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none"></div>

            <div className="relative z-10 flex flex-col items-center justify-center py-8">
              <span className="text-slate-500 text-xs font-bold tracking-widest uppercase mb-4">Current Value</span>
              <div className={`text-9xl font-black tracking-tighter tabular-nums transition-colors duration-300 ${count > 0 ? 'text-indigo-400 drop-shadow-[0_0_15px_rgba(129,140,248,0.3)]' :
                count < 0 ? 'text-rose-400 drop-shadow-[0_0_15px_rgba(251,113,133,0.3)]' :
                  'text-slate-200'
                }`}>
                {count}
              </div>
            </div>

            {/* Controls */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mt-8 relative z-10">
              <button
                onClick={handleDecrement}
                className="group relative flex items-center justify-center h-20 rounded-2xl bg-slate-800 hover:bg-slate-700 active:scale-95 transition-all duration-200 border border-slate-700 hover:border-slate-600"
                aria-label="Decrement"
              >
                <span className="text-4xl text-rose-400 group-hover:text-rose-300 transition-colors">−</span>
              </button>

              <button
                onClick={handleIncrement}
                className="group relative flex items-center justify-center h-20 rounded-2xl bg-indigo-600 hover:bg-indigo-500 active:scale-95 transition-all duration-200 shadow-lg shadow-indigo-500/20"
                aria-label="Increment"
              >
                <span className="text-4xl text-white">+</span>
              </button>

              <div className="flex flex-col justify-between gap-2 h-20">
                <div className="flex-1 bg-slate-800 rounded-xl border border-slate-700 flex items-center px-4 gap-3">
                  <span className="text-xs font-bold text-slate-500 uppercase">Step</span>
                  <input
                    type="number"
                    value={step}
                    onChange={handleStepChange}
                    className="w-full bg-transparent text-right text-lg font-bold text-slate-200 focus:outline-none"
                    min="1"
                  />
                </div>
                <button
                  onClick={handleReset}
                  className="flex-1 bg-slate-800/50 hover:bg-rose-500/10 hover:text-rose-400 hover:border-rose-500/30 text-slate-400 text-sm font-semibold rounded-xl border border-slate-700 transition-all duration-200 flex items-center justify-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                  </svg>
                  Reset
                </button>
              </div>
            </div>
          </div>

        </main>

        {/* Sidebar */}
        <aside className="w-full lg:w-96 flex flex-col gap-4">
          <div className="bg-slate-900/80 backdrop-blur-md rounded-2xl border border-slate-800 flex-1 flex flex-col overflow-hidden shadow-xl h-[300px] lg:h-[500px]">
            <div className="p-4 border-b border-slate-800 bg-slate-900/90 flex justify-between items-center sticky top-0 z-20">
              <h2 className="font-semibold text-slate-200 flex items-center gap-2">
                <svg className="w-4 h-4 text-slate-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                History Log
              </h2>
              <button
                onClick={() => setHistory([])}
                className="text-xs text-slate-500 hover:text-rose-400 transition-colors"
              >
                Clear
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-2 custom-scrollbar">
              <HistoryLog history={history} onClear={() => setHistory([])} />
            </div>
          </div>
        </aside>

      </div>
    </div>
  );
};

export default App;