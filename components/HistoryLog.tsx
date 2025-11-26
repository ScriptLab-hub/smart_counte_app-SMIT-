import React, { useState, useEffect } from 'react';
import { HistoryItem, ActionType } from '../types';

interface HistoryLogProps {
  history: HistoryItem[];
  onClear: () => void;
}

const getActionColor = (action: ActionType) => {
  switch (action) {
    case ActionType.INCREMENT: return 'text-emerald-400';
    case ActionType.DECREMENT: return 'text-red-400';
    case ActionType.RESET: return 'text-yellow-400';
    case ActionType.SET_STEP: return 'text-sky-400';
    default: return 'text-slate-400';
  }
};

const getActionLabel = (item: HistoryItem) => {
  if (item.action === ActionType.SET_STEP) return 'Step Changed';
  if (item.action === ActionType.RESET) return 'Reset';
  return item.action === ActionType.INCREMENT ? 'Increased' : 'Decreased';
}

export const HistoryLog: React.FC<HistoryLogProps> = ({ history, onClear }) => {
  const [visibleCount, setVisibleCount] = useState(10);

  // Reset visible count to 10 when history is cleared
  useEffect(() => {
    if (history.length === 0) {
      setVisibleCount(10);
    }
  }, [history.length]);

  const handleShowMore = () => {
    setVisibleCount(prev => prev + 10);
  };

  const visibleHistory = history.slice(0, visibleCount);
  const hasMore = history.length > visibleCount;

  return (
    <div className="w-full h-full flex flex-col bg-slate-900/50 backdrop-blur-md rounded-2xl p-6 shadow-xl border border-slate-800">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-lg font-semibold text-slate-200 flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          History
        </h3>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="text-xs text-slate-400 hover:text-white transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto pr-2 space-y-3 custom-scrollbar">
        {history.length === 0 ? (
          <div className="text-center text-slate-500 py-8 text-sm">
            No history yet. Start counting!
          </div>
        ) : (
          <>
            {visibleHistory.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm p-3 bg-slate-800/50 rounded-lg border border-slate-700/50 hover:border-slate-600 transition-colors">
                <div>
                  <span className={`font-mono font-bold ${getActionColor(item.action)} block text-xs uppercase tracking-wider mb-0.5`}>
                    {getActionLabel(item)}
                  </span>
                  <span className="text-slate-500 text-xs">
                    {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-slate-500 font-mono text-xs">{item.previousValue}</span>
                  <span className="text-slate-600">→</span>
                  <span className="text-white font-mono font-bold">{item.newValue}</span>
                </div>
              </div>
            ))}

            {hasMore && (
              <button
                onClick={handleShowMore}
                className="w-full py-2 mt-2 text-xs font-medium text-indigo-300 bg-indigo-500/10 hover:bg-indigo-500/20 border border-indigo-500/20 rounded-lg transition-all duration-200 flex items-center justify-center gap-1 group"
              >
                <span>See More</span>
                <span className="bg-indigo-500/20 px-1.5 py-0.5 rounded text-[10px] text-indigo-200">
                  +{Math.min(10, history.length - visibleCount)}
                </span>
                <svg className="w-3 h-3 transform group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
            )}
          </>
        )}
      </div>
    </div>
  );
};