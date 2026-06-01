import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, FileSearch, Clock, TrendingUp,
  CheckCircle, XCircle, Zap, ArrowRight, BarChart2
} from 'lucide-react';
import { useHistory } from '../context/HistoryContext';
import { useTheme } from '../context/ThemeContext';

const DashboardPage = () => {
  const { history } = useHistory();
  const { isDark } = useTheme();
  const navigate = useNavigate();

  const total = history.length;
  const real = history.filter(h => h.prediction === 'REAL NEWS').length;
  const fake = history.filter(h => h.prediction === 'FAKE NEWS').length;
  const avgConf = total > 0
    ? (history.reduce((s, h) => s + h.confidence, 0) / total).toFixed(1)
    : null;
  const recent = history.slice(0, 5);

  const cards = [
    {
      icon: Shield,
      label: 'Total Scans',
      value: total,
      sub: 'Articles analyzed',
      color: { text: 'text-brand-400', bg: 'bg-brand-400/10', glow: 'shadow-brand-400/10' },
    },
    {
      icon: CheckCircle,
      label: 'Real News',
      value: real,
      sub: total > 0 ? `${((real / total) * 100).toFixed(0)}% of total` : '—',
      color: { text: 'text-green-400', bg: 'bg-green-400/10', glow: 'shadow-green-400/10' },
    },
    {
      icon: XCircle,
      label: 'Fake News',
      value: fake,
      sub: total > 0 ? `${((fake / total) * 100).toFixed(0)}% of total` : '—',
      color: { text: 'text-red-400', bg: 'bg-red-400/10', glow: 'shadow-red-400/10' },
    },
    {
      icon: TrendingUp,
      label: 'Avg Confidence',
      value: avgConf ? `${avgConf}%` : '—',
      sub: 'Across all scans',
      color: { text: 'text-purple-400', bg: 'bg-purple-400/10', glow: 'shadow-purple-400/10' },
    },
  ];

  const quickActions = [
    { icon: FileSearch, label: 'Analyze Article', desc: 'Submit news for AI verification', to: '/analyze', primary: true },
    { icon: Clock, label: 'View History', desc: 'Browse past scan results', to: '/history' },
    { icon: BarChart2, label: 'Analytics', desc: 'Charts and statistics', to: '/analytics' },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-8 animate-fade-in">
      {/* Welcome banner */}
      <div className={`
        relative rounded-2xl overflow-hidden p-6 lg:p-8
        bg-gradient-to-br from-brand-700/80 via-brand-600/60 to-purple-700/60
        border border-brand-500/30
      `}>
        <div className="absolute inset-0 bg-grid-pattern opacity-20" />
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl" />
        <div className="relative">
          <div className="flex items-center gap-2 mb-2">
            <Zap size={16} className="text-yellow-400" />
            <span className="text-xs font-semibold text-yellow-400 uppercase tracking-widest">AI Ready</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-black text-white mb-2">
            Welcome to <span className="gradient-text">FakeShield AI</span>
          </h1>
          <p className="text-brand-200/80 text-sm lg:text-base max-w-xl">
            Your AI-powered fake news detection platform. Analyze any article, get instant verdicts, and track your results over time.
          </p>
          <button
            onClick={() => navigate('/analyze')}
            className="mt-5 btn-primary flex items-center gap-2 w-fit"
          >
            <FileSearch size={16} />
            Start Analyzing
            <ArrowRight size={16} />
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map(({ icon: Icon, label, value, sub, color }) => (
          <div
            key={label}
            className={`
              rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 cursor-default
              ${isDark ? 'glass-card hover:border-white/20' : 'glass-card-light hover:shadow-xl'}
            `}
          >
            <div className={`w-10 h-10 ${color.bg} rounded-xl flex items-center justify-center mb-3`}>
              <Icon size={18} className={color.text} />
            </div>
            <p className={`text-2xl font-black ${color.text} mb-0.5`}>{value}</p>
            <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{label}</p>
            <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{sub}</p>
          </div>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h3 className={`text-sm font-bold uppercase tracking-wider mb-3 ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
          Quick Actions
        </h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {quickActions.map(({ icon: Icon, label, desc, to, primary }) => (
            <button
              key={to}
              onClick={() => navigate(to)}
              className={`
                text-left rounded-2xl border p-5 transition-all duration-200 hover:-translate-y-1 group
                ${primary
                  ? isDark
                    ? 'bg-brand-600/20 border-brand-500/30 hover:border-brand-400/50 hover:bg-brand-600/30'
                    : 'bg-brand-50 border-brand-200 hover:border-brand-400 hover:shadow-lg'
                  : isDark
                    ? 'glass-card hover:border-white/20'
                    : 'glass-card-light hover:shadow-lg'
                }
              `}
            >
              <div className={`
                w-10 h-10 rounded-xl flex items-center justify-center mb-3
                ${primary ? 'bg-brand-400/20' : isDark ? 'bg-white/5' : 'bg-gray-100'}
              `}>
                <Icon size={18} className={primary ? 'text-brand-400' : isDark ? 'text-gray-400' : 'text-gray-600'} />
              </div>
              <p className={`font-bold text-sm mb-1 ${isDark ? 'text-white' : 'text-gray-900'}`}>{label}</p>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{desc}</p>
            </button>
          ))}
        </div>
      </div>

      {/* Recent scans */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className={`text-sm font-bold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-400'}`}>
            Recent Scans
          </h3>
          {history.length > 0 && (
            <button
              onClick={() => navigate('/history')}
              className="text-xs text-brand-400 hover:text-brand-300 flex items-center gap-1 font-medium"
            >
              View all <ArrowRight size={12} />
            </button>
          )}
        </div>

        {recent.length === 0 ? (
          <div className={`rounded-2xl border p-8 text-center ${isDark ? 'glass-card' : 'glass-card-light'}`}>
            <Shield size={32} className="mx-auto mb-3 text-gray-600" />
            <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              No scans yet. Analyze your first article!
            </p>
          </div>
        ) : (
          <div className="space-y-2">
            {recent.map((entry) => {
              const isFake = entry.prediction === 'FAKE NEWS';
              return (
                <div
                  key={entry.id}
                  className={`
                    flex items-center gap-4 px-4 py-3 rounded-xl border transition-all duration-150
                    ${isDark
                      ? isFake
                        ? 'bg-red-950/15 border-red-800/25 hover:border-red-700/40'
                        : 'bg-green-950/15 border-green-800/25 hover:border-green-700/40'
                      : isFake
                        ? 'bg-red-50 border-red-100 hover:border-red-200'
                        : 'bg-green-50 border-green-100 hover:border-green-200'
                    }
                  `}
                >
                  {isFake
                    ? <XCircle size={16} className="text-red-400 flex-shrink-0" />
                    : <CheckCircle size={16} className="text-green-400 flex-shrink-0" />
                  }
                  <div className="flex-1 min-w-0">
                    <p className={`text-xs font-semibold ${isFake ? 'text-red-400' : 'text-green-400'}`}>
                      {entry.prediction}
                    </p>
                    <p className={`text-xs truncate ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                      {entry.text?.slice(0, 80)}…
                    </p>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className={`text-xs font-bold ${isFake ? 'text-red-400' : 'text-green-400'}`}>
                      {entry.confidence}%
                    </p>
                    <p className={`text-xs ${isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                      {new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
