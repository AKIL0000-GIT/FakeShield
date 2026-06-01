import React, { useState } from 'react';
import { Clock, Trash2, CheckCircle, XCircle, Search, ChevronDown } from 'lucide-react';
import { useHistory } from '../context/HistoryContext';
import { useTheme } from '../context/ThemeContext';
import ResultCard from '../components/ResultCard';

const HistoryPage = () => {
  const { history, clearHistory } = useHistory();
  const { isDark } = useTheme();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all'); // all | real | fake
  const [expanded, setExpanded] = useState(null);

  const filtered = history.filter((entry) => {
    const matchFilter =
      filter === 'all' ||
      (filter === 'real' && entry.prediction === 'REAL NEWS') ||
      (filter === 'fake' && entry.prediction === 'FAKE NEWS');
    const matchSearch =
      !search ||
      entry.text?.toLowerCase().includes(search.toLowerCase()) ||
      entry.prediction.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <h2 className={`text-2xl font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
            <div className="w-9 h-9 bg-brand-600/20 rounded-xl flex items-center justify-center">
              <Clock size={18} className="text-brand-400" />
            </div>
            Scan History
          </h2>
          <p className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {history.length} total scan{history.length !== 1 ? 's' : ''} recorded
          </p>
        </div>
        {history.length > 0 && (
          <button
            onClick={() => { if (window.confirm('Clear all history?')) clearHistory(); }}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium border transition-all duration-200
              ${isDark ? 'border-red-500/30 text-red-400 hover:bg-red-500/10' : 'border-red-300 text-red-500 hover:bg-red-50'}
            `}
          >
            <Trash2 size={14} />
            Clear All
          </button>
        )}
      </div>

      {/* Filters */}
      {history.length > 0 && (
        <div className="flex flex-col sm:flex-row gap-3">
          {/* Search */}
          <div className={`
            flex-1 flex items-center gap-2 px-4 py-2.5 rounded-xl border
            ${isDark ? 'bg-dark-700/60 border-white/10' : 'bg-white border-gray-200 shadow-sm'}
          `}>
            <Search size={15} className="text-gray-500 flex-shrink-0" />
            <input
              type="text"
              placeholder="Search scans…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className={`flex-1 text-sm outline-none bg-transparent ${isDark ? 'text-white placeholder-gray-600' : 'text-gray-800 placeholder-gray-400'}`}
            />
          </div>
          {/* Filter pills */}
          <div className="flex gap-2">
            {[
              { id: 'all', label: 'All' },
              { id: 'real', label: '✓ Real', color: 'green' },
              { id: 'fake', label: '✕ Fake', color: 'red' },
            ].map(({ id, label, color }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`
                  px-3 py-2 rounded-xl text-xs font-semibold border transition-all duration-150
                  ${filter === id
                    ? id === 'real'
                      ? 'bg-green-500/20 border-green-500/40 text-green-400'
                      : id === 'fake'
                        ? 'bg-red-500/20 border-red-500/40 text-red-400'
                        : isDark
                          ? 'bg-brand-600/20 border-brand-500/40 text-brand-400'
                          : 'bg-brand-100 border-brand-300 text-brand-700'
                    : isDark
                      ? 'border-white/10 text-gray-400 hover:bg-white/5'
                      : 'border-gray-200 text-gray-500 hover:bg-gray-100'
                  }
                `}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Empty state */}
      {history.length === 0 && (
        <div className={`
          rounded-2xl border p-12 text-center
          ${isDark ? 'glass-card' : 'glass-card-light'}
        `}>
          <Clock size={40} className="mx-auto mb-4 text-gray-600" />
          <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>No scans yet</p>
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Analyze your first article to see it appear here.
          </p>
        </div>
      )}

      {/* List */}
      <div className="space-y-3">
        {filtered.map((entry) => {
          const isFake = entry.prediction === 'FAKE NEWS';
          const isOpen = expanded === entry.id;
          return (
            <div
              key={entry.id}
              className={`
                rounded-2xl border overflow-hidden transition-all duration-200
                ${isDark
                  ? isFake
                    ? 'bg-red-950/20 border-red-800/30 hover:border-red-700/50'
                    : 'bg-green-950/20 border-green-800/30 hover:border-green-700/50'
                  : isFake
                    ? 'bg-red-50 border-red-200 hover:border-red-300'
                    : 'bg-green-50 border-green-200 hover:border-green-300'
                }
              `}
            >
              {/* Row summary */}
              <button
                onClick={() => setExpanded(isOpen ? null : entry.id)}
                className="w-full flex items-center gap-4 p-4 text-left"
              >
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${isFake ? 'bg-red-500/15' : 'bg-green-500/15'}`}>
                  {isFake
                    ? <XCircle size={18} className="text-red-400" />
                    : <CheckCircle size={18} className="text-green-400" />
                  }
                </div>
                <div className="flex-1 min-w-0">
                  <p className={`text-sm font-bold ${isFake ? 'text-red-400' : 'text-green-400'}`}>
                    {entry.prediction}
                    <span className={`ml-2 text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      {entry.confidence}% confidence
                    </span>
                  </p>
                  <p className={`text-xs truncate mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                    {entry.text?.slice(0, 120)}…
                  </p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <p className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                    {new Date(entry.timestamp).toLocaleDateString()}
                  </p>
                  <ChevronDown
                    size={16}
                    className={`text-gray-500 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                  />
                </div>
              </button>

              {/* Expanded result */}
              {isOpen && (
                <div className="px-4 pb-4">
                  <ResultCard result={entry} />
                </div>
              )}
            </div>
          );
        })}

        {filtered.length === 0 && history.length > 0 && (
          <p className={`text-center text-sm py-8 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            No results match your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default HistoryPage;
