import React, { useState, useEffect } from 'react';
import {
  CheckCircle, XCircle, Copy, Download,
  AlertTriangle, TrendingUp, Zap, ShieldCheck, ShieldX,
  Info
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

// ─── Confidence Bar (ML mode only) ───────────────────────────────────────────
const ConfidenceBar = ({ value, isFake }) => {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value), 300);
    return () => clearTimeout(t);
  }, [value]);
  const color = isFake ? 'from-red-600 to-red-400' : 'from-green-600 to-green-400';
  return (
    <div className="space-y-2">
      <div className="flex justify-between text-sm font-medium">
        <span className="text-gray-400">Confidence Score</span>
        <span className={isFake ? 'text-red-400' : 'text-green-400'}>{value}%</span>
      </div>
      <div className="h-3 bg-white/10 rounded-full overflow-hidden">
        <div
          className={`h-full bg-gradient-to-r ${color} rounded-full progress-fill shadow-sm`}
          style={{ width: `${width}%` }}
        />
      </div>
    </div>
  );
};

// ─── Risk Meter (ML mode only) ────────────────────────────────────────────────
const RiskMeter = ({ confidence, isFake }) => {
  const angle = isFake
    ? (confidence / 100) * 120 + 60
    : (1 - confidence / 100) * 60;
  const needleRad = ((angle - 90) * Math.PI) / 180;
  const cx = 80, cy = 80, r = 55;
  const nx = cx + r * Math.cos(needleRad);
  const ny = cy + r * Math.sin(needleRad);
  const label = isFake
    ? confidence > 80 ? 'HIGH RISK' : confidence > 60 ? 'MEDIUM RISK' : 'LOW RISK'
    : 'SAFE';
  const labelColor = isFake
    ? confidence > 80 ? 'text-red-400' : confidence > 60 ? 'text-orange-400' : 'text-yellow-400'
    : 'text-green-400';
  return (
    <div className="flex flex-col items-center gap-2">
      <svg width="160" height="100" viewBox="0 0 160 100">
        <defs>
          <linearGradient id="meterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22c55e" />
            <stop offset="33%" stopColor="#eab308" />
            <stop offset="66%" stopColor="#f97316" />
            <stop offset="100%" stopColor="#ef4444" />
          </linearGradient>
        </defs>
        <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="12" strokeLinecap="round" />
        <path d="M 20 80 A 60 60 0 0 1 140 80" fill="none" stroke="url(#meterGrad)" strokeWidth="12" strokeLinecap="round" opacity="0.8" />
        <line x1="80" y1="80" x2={nx} y2={ny} stroke={isFake ? '#ef4444' : '#22c55e'} strokeWidth="3" strokeLinecap="round" style={{ transition: 'all 1s cubic-bezier(0.4,0,0.2,1)' }} />
        <circle cx="80" cy="80" r="5" fill={isFake ? '#ef4444' : '#22c55e'} />
        <text x="15" y="98" fill="#22c55e" fontSize="9" fontWeight="600">LOW</text>
        <text x="125" y="98" fill="#ef4444" fontSize="9" fontWeight="600">HIGH</text>
      </svg>
      <span className={`text-sm font-bold tracking-widest ${labelColor}`}>{label}</span>
    </div>
  );
};

// ─── Fact-Check Card (short text mode) ───────────────────────────────────────
const FactCheckCard = ({ result }) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const isCorrect = result.is_correct;

  const handleCopy = () => {
    const text = `FakeShield Fact-Check Result\n---\nVerdict: ${result.verdict}\nClaim: ${result.claim}\n${!isCorrect ? `Correction: ${result.correction}\n` : ''}Explanation: ${result.explanation}`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className={`
      relative rounded-2xl border overflow-hidden animate-slide-up
      ${isDark
        ? isCorrect
          ? 'bg-gradient-to-br from-green-950/40 to-dark-800 border-green-500/30 shadow-xl shadow-green-500/10'
          : 'bg-gradient-to-br from-red-950/40 to-dark-800 border-red-500/30 shadow-xl shadow-red-500/10'
        : isCorrect
          ? 'bg-green-50 border-green-200 shadow-lg'
          : 'bg-red-50 border-red-200 shadow-lg'
      }
    `}>
      {/* Glow overlay */}
      <div className={`absolute inset-0 opacity-5 pointer-events-none ${isCorrect ? 'bg-green-500' : 'bg-red-500'}`} />

      <div className="relative p-6 space-y-5">

        {/* Mode Badge */}
        <div className="flex items-center gap-2">
          <div className={`
            flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border
            ${isDark ? 'border-brand-500/40 bg-brand-500/10 text-brand-300' : 'border-brand-400 bg-brand-50 text-brand-700'}
          `}>
            <Zap size={10} />
            AI FACT-CHECK MODE
          </div>
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-14 h-14 rounded-xl flex items-center justify-center ${isCorrect ? 'bg-green-500/15' : 'bg-red-500/15'}`}>
              {isCorrect
                ? <ShieldCheck size={32} className="text-green-400" />
                : <ShieldX size={32} className="text-red-400" />
              }
            </div>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
                Fact-Check Verdict
              </p>
              <h3 className={`text-3xl font-bold ${isCorrect ? 'text-green-400' : 'text-red-400'}`}>
                {isCorrect ? '✅ CORRECT' : '❌ INCORRECT'}
              </h3>
            </div>
          </div>
          <span className={`
            text-xs font-bold px-3 py-1.5 rounded-full border
            ${isCorrect
              ? 'bg-green-500/20 text-green-300 border-green-500/30'
              : 'bg-red-500/20 text-red-300 border-red-500/30'
            }
          `}>
            {isCorrect ? '✓ Verified' : '⚠ Misinformation'}
          </span>
        </div>

        {/* Claim */}
        <div className={`rounded-xl p-4 border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/60 border-gray-200'}`}>
          <p className={`text-xs font-semibold uppercase tracking-wider mb-2 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Claim Analyzed
          </p>
          <p className={`text-sm italic ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            "{result.claim}"
          </p>
        </div>

        {/* Correction (only if wrong) */}
        {!isCorrect && result.correction && (
          <div className={`rounded-xl p-4 border border-green-500/30 ${isDark ? 'bg-green-950/20' : 'bg-green-50'}`}>
            <p className="text-xs font-semibold uppercase tracking-wider text-green-400 mb-2">
              ✓ Correct Fact
            </p>
            <p className={`text-sm font-semibold ${isDark ? 'text-green-300' : 'text-green-800'}`}>
              {result.correction}
            </p>
          </div>
        )}

        {/* Explanation */}
        <div className={`rounded-xl p-4 border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/60 border-gray-200'}`}>
          <div className="flex items-center gap-2 mb-2">
            <Info size={13} className={isDark ? 'text-gray-400' : 'text-gray-500'} />
            <p className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
              Explanation
            </p>
          </div>
          <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
            {result.explanation}
          </p>
        </div>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Mode', value: 'Fact-Check' },
            { label: 'Engine', value: 'Gemini AI' },
            { label: 'Words', value: `${result.word_count} words` },
          ].map(({ label, value }) => (
            <div key={label} className={`rounded-xl p-3 text-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/70 border-gray-200'}`}>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mb-1`}>{label}</p>
              <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</p>
            </div>
          ))}
        </div>

        {/* Knowledge cutoff disclaimer */}
        <div className={`
          rounded-xl p-4 border flex items-start gap-3
          ${isDark
            ? 'bg-yellow-950/20 border-yellow-500/25'
            : 'bg-yellow-50 border-yellow-300'
          }
        `}>
          <span className="text-lg flex-shrink-0">⏰</span>
          <div>
            <p className={`text-xs font-bold mb-1 ${isDark ? 'text-yellow-400' : 'text-yellow-700'}`}>
              AI Knowledge Cutoff Notice
            </p>
            <p className={`text-xs leading-relaxed ${isDark ? 'text-yellow-200/70' : 'text-yellow-800'}`}>
              This fact-check is based on Gemini AI's training data, which has a knowledge cutoff and may not reflect
              very recent events such as <strong>new elections, political appointments, or breaking news</strong>.
              For time-sensitive facts, always verify with a live source like{' '}
              <a
                href="https://news.google.com"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:opacity-80"
              >
                Google News
              </a>{' '}
              or{' '}
              <a
                href="https://www.bbc.com/news"
                target="_blank"
                rel="noopener noreferrer"
                className="underline font-semibold hover:opacity-80"
              >
                BBC News
              </a>.
            </p>
          </div>
        </div>

        {/* Copy button */}
        <button
          onClick={handleCopy}
          className={`
            w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium
            border transition-all duration-200
            ${isDark
              ? 'border-white/15 text-gray-300 hover:bg-white/10 hover:text-white'
              : 'border-gray-300 text-gray-700 hover:bg-gray-100'
            }
          `}
        >
          <Copy size={15} />
          {copied ? 'Copied!' : 'Copy Result'}
        </button>
      </div>
    </div>
  );
};

// ─── ML Result Card (long article mode) ──────────────────────────────────────
const MLResultCard = ({ result }) => {
  const { isDark } = useTheme();
  const [copied, setCopied] = useState(false);
  const isFake = result.prediction === 'FAKE NEWS';

  const accent = isFake ? {
    border: 'border-red-500/30',
    bg: 'from-red-950/40 to-dark-800',
    icon: <XCircle size={28} className="text-red-400" />,
    badge: 'bg-red-500/20 text-red-300 border border-red-500/30',
    glow: 'shadow-red-500/20',
    text: 'text-red-400',
  } : {
    border: 'border-green-500/30',
    bg: 'from-green-950/30 to-dark-800',
    icon: <CheckCircle size={28} className="text-green-400" />,
    badge: 'bg-green-500/20 text-green-300 border border-green-500/30',
    glow: 'shadow-green-500/20',
    text: 'text-green-400',
  };

  const handleCopy = () => {
    const text = `FakeShield AI Result\n---\nPrediction: ${result.prediction}\nConfidence: ${result.confidence}%\nAnalyzed: ${new Date(result.timestamp).toLocaleString()}\n\nArticle Excerpt:\n${result.text?.slice(0, 300)}...`;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleExport = () => {
    const json = JSON.stringify({ prediction: result.prediction, confidence: result.confidence, timestamp: result.timestamp, text: result.text }, null, 2);
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fakeshield-result-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`
      relative rounded-2xl border overflow-hidden
      ${isDark
        ? `bg-gradient-to-br ${accent.bg} ${accent.border} shadow-xl ${accent.glow}`
        : isFake ? 'bg-red-50 border-red-200 shadow-lg' : 'bg-green-50 border-green-200 shadow-lg'
      }
      animate-slide-up
    `}>
      <div className={`absolute inset-0 opacity-5 pointer-events-none ${isFake ? 'bg-red-500' : 'bg-green-500'}`} />

      <div className="relative p-6 space-y-6">
        {/* Mode Badge */}
        <div className="flex items-center gap-2">
          <div className={`
            flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full border
            ${isDark ? 'border-white/20 bg-white/5 text-gray-400' : 'border-gray-300 bg-gray-100 text-gray-600'}
          `}>
            <TrendingUp size={10} />
            ML ARTICLE ANALYSIS
          </div>
        </div>

        {/* Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isFake ? 'bg-red-500/15' : 'bg-green-500/15'}`}>
              {accent.icon}
            </div>
            <div>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-1 ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>AI Verdict</p>
              <h3 className={`text-2xl font-bold ${accent.text}`}>{result.prediction}</h3>
            </div>
          </div>
          <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${accent.badge}`}>
            {isFake ? '⚠ Misinformation' : '✓ Verified'}
          </span>
        </div>

        <ConfidenceBar value={result.confidence} isFake={isFake} />

        <div className={`rounded-xl p-4 flex flex-col items-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/60 border-gray-200'}`}>
          <div className="flex items-center gap-2 mb-3 self-start">
            <AlertTriangle size={14} className={isFake ? 'text-red-400' : 'text-green-400'} />
            <span className={`text-xs font-semibold uppercase tracking-wider ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>AI Risk Meter</span>
          </div>
          <RiskMeter confidence={result.confidence} isFake={isFake} />
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Confidence', value: `${result.confidence}%` },
            { label: 'Model', value: 'ML v2' },
            { label: 'Words', value: `${result.word_count}` },
          ].map(({ label, value }) => (
            <div key={label} className={`rounded-xl p-3 text-center border ${isDark ? 'bg-white/5 border-white/10' : 'bg-white/70 border-gray-200'}`}>
              <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'} mb-1`}>{label}</p>
              <p className={`text-sm font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{value}</p>
            </div>
          ))}
        </div>

        <div className="flex gap-3">
          <button onClick={handleCopy} className={`flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium border transition-all duration-200 ${isDark ? 'border-white/15 text-gray-300 hover:bg-white/10 hover:text-white' : 'border-gray-300 text-gray-700 hover:bg-gray-100'}`}>
            <Copy size={15} />
            {copied ? 'Copied!' : 'Copy Result'}
          </button>
          <button onClick={handleExport} className="flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-sm font-medium bg-brand-600 text-white hover:bg-brand-500 transition-all duration-200 shadow-sm shadow-brand-600/30">
            <Download size={15} />
            Export JSON
          </button>
        </div>
      </div>
    </div>
  );
};

// ─── Main ResultCard Router ───────────────────────────────────────────────────
const ResultCard = ({ result }) => {
  if (result.mode === 'fact-check') {
    return <FactCheckCard result={result} />;
  }
  return <MLResultCard result={result} />;
};

export default ResultCard;
