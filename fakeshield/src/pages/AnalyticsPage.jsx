import React from 'react';
import {
  BarChart2, CheckCircle, XCircle, TrendingUp,
  Activity, Zap
} from 'lucide-react';
import {
  PieChart, Pie, Cell, Tooltip, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  LineChart, Line, Legend
} from 'recharts';
import { useHistory } from '../context/HistoryContext';
import { useTheme } from '../context/ThemeContext';

const COLORS = { real: '#22c55e', fake: '#ef4444' };

const StatCard = ({ icon: Icon, label, value, sub, color, isDark }) => (
  <div className={`
    rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-0.5
    ${isDark ? 'glass-card hover:border-white/20' : 'glass-card-light hover:shadow-xl'}
  `}>
    <div className="flex items-start justify-between mb-3">
      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color.bg}`}>
        <Icon size={18} className={color.text} />
      </div>
    </div>
    <p className={`text-3xl font-black mb-1 ${color.text}`}>{value}</p>
    <p className={`text-sm font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{label}</p>
    {sub && <p className={`text-xs mt-0.5 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{sub}</p>}
  </div>
);

const AnalyticsPage = () => {
  const { history } = useHistory();
  const { isDark } = useTheme();

  const total = history.length;
  const real = history.filter(h => h.prediction === 'REAL NEWS').length;
  const fake = history.filter(h => h.prediction === 'FAKE NEWS').length;
  const avgConf = total > 0
    ? (history.reduce((s, h) => s + h.confidence, 0) / total).toFixed(1)
    : '—';

  const pieData = [
    { name: 'Real News', value: real || 1 },
    { name: 'Fake News', value: fake || 1 },
  ];

  // Build last-7-day bar chart
  const dayMap = {};
  const now = new Date();
  for (let i = 6; i >= 0; i--) {
    const d = new Date(now);
    d.setDate(d.getDate() - i);
    const key = d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    dayMap[key] = { date: key, real: 0, fake: 0 };
  }
  history.forEach((h) => {
    const key = new Date(h.timestamp).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    if (dayMap[key]) {
      if (h.prediction === 'REAL NEWS') dayMap[key].real += 1;
      else dayMap[key].fake += 1;
    }
  });
  const barData = Object.values(dayMap);

  // Confidence trend
  const confData = [...history].reverse().slice(-20).map((h, i) => ({
    index: i + 1,
    confidence: h.confidence,
    type: h.prediction === 'REAL NEWS' ? 'real' : 'fake',
  }));

  const tooltipStyle = {
    backgroundColor: isDark ? '#1a1a35' : '#fff',
    border: isDark ? '1px solid rgba(255,255,255,0.1)' : '1px solid #e5e7eb',
    borderRadius: 12,
    color: isDark ? '#e5e7eb' : '#111827',
  };

  const axisStyle = { fill: isDark ? '#6b7280' : '#9ca3af', fontSize: 11 };

  const noData = total === 0;

  return (
    <div className="p-6 max-w-5xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className={`text-2xl font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <div className="w-9 h-9 bg-brand-600/20 rounded-xl flex items-center justify-center">
            <BarChart2 size={18} className="text-brand-400" />
          </div>
          Analytics Dashboard
        </h2>
        <p className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Insights from your analysis history
        </p>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          icon={Activity} label="Total Scans" value={total}
          color={{ text: 'text-brand-400', bg: 'bg-brand-400/10' }}
          isDark={isDark}
        />
        <StatCard
          icon={CheckCircle} label="Real News" value={real}
          sub={total > 0 ? `${((real / total) * 100).toFixed(0)}% of scans` : ''}
          color={{ text: 'text-green-400', bg: 'bg-green-400/10' }}
          isDark={isDark}
        />
        <StatCard
          icon={XCircle} label="Fake News" value={fake}
          sub={total > 0 ? `${((fake / total) * 100).toFixed(0)}% of scans` : ''}
          color={{ text: 'text-red-400', bg: 'bg-red-400/10' }}
          isDark={isDark}
        />
        <StatCard
          icon={TrendingUp} label="Avg Confidence" value={avgConf !== '—' ? `${avgConf}%` : '—'}
          color={{ text: 'text-purple-400', bg: 'bg-purple-400/10' }}
          isDark={isDark}
        />
      </div>

      {noData ? (
        <div className={`rounded-2xl border p-16 text-center ${isDark ? 'glass-card' : 'glass-card-light'}`}>
          <BarChart2 size={48} className="mx-auto mb-4 text-gray-600" />
          <p className={`text-lg font-semibold mb-2 ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>No data yet</p>
          <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Start analyzing articles to see charts here.
          </p>
        </div>
      ) : (
        <>
          {/* Pie + Bar row */}
          <div className="grid lg:grid-cols-2 gap-5">
            {/* Pie chart */}
            <div className={`rounded-2xl border p-5 ${isDark ? 'glass-card' : 'glass-card-light'}`}>
              <h3 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Real vs Fake Breakdown
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%" cy="50%"
                    innerRadius={60} outerRadius={90}
                    paddingAngle={4}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill={COLORS.real} />
                    <Cell fill={COLORS.fake} />
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(v, n) => [v === 1 && real === 0 && fake === 0 ? 0 : v, n]}
                  />
                  <Legend
                    iconType="circle"
                    formatter={(v) => (
                      <span style={{ color: isDark ? '#d1d5db' : '#374151', fontSize: 12 }}>{v}</span>
                    )}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>

            {/* Bar chart */}
            <div className={`rounded-2xl border p-5 ${isDark ? 'glass-card' : 'glass-card-light'}`}>
              <h3 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Scans Last 7 Days
              </h3>
              <ResponsiveContainer width="100%" height={220}>
                <BarChart data={barData} barSize={10}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6'} />
                  <XAxis dataKey="date" tick={axisStyle} axisLine={false} tickLine={false} />
                  <YAxis tick={axisStyle} axisLine={false} tickLine={false} allowDecimals={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="real" fill={COLORS.real} radius={[4, 4, 0, 0]} name="Real" />
                  <Bar dataKey="fake" fill={COLORS.fake} radius={[4, 4, 0, 0]} name="Fake" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Line chart */}
          {confData.length > 1 && (
            <div className={`rounded-2xl border p-5 ${isDark ? 'glass-card' : 'glass-card-light'}`}>
              <h3 className={`text-sm font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>
                Confidence Score Trend (last 20 scans)
              </h3>
              <ResponsiveContainer width="100%" height={200}>
                <LineChart data={confData}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.05)' : '#f3f4f6'} />
                  <XAxis dataKey="index" tick={axisStyle} axisLine={false} tickLine={false} label={{ value: 'Scan #', position: 'insideBottom', offset: -2, ...axisStyle }} />
                  <YAxis domain={[0, 100]} tick={axisStyle} axisLine={false} tickLine={false} unit="%" />
                  <Tooltip contentStyle={tooltipStyle} formatter={(v) => [`${v}%`, 'Confidence']} />
                  <Line
                    type="monotone" dataKey="confidence"
                    stroke="#6366f1" strokeWidth={2.5}
                    dot={{ fill: '#6366f1', strokeWidth: 0, r: 4 }}
                    activeDot={{ r: 6 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default AnalyticsPage;
