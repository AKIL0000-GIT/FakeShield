import React, { useState, useMemo } from 'react';
import { FileSearch, Send, Trash2, AlertCircle } from 'lucide-react';
import { predictNews } from '../api/predict';
import { useHistory } from '../context/HistoryContext';
import { useTheme } from '../context/ThemeContext';
import LoadingSpinner from '../components/LoadingSpinner';
import ResultCard from '../components/ResultCard';

const CHAR_LIMIT = 10000;

const sampleTexts = [
  {
    label: '🔍 Fact-Check: Wrong',
    text: `The prime minister of India is Donald Trump.`,
  },
  {
    label: '🔍 Fact-Check: Correct',
    text: `The current Chief Minister of Tamil Nadu is MK Stalin.`,
  },
  {
    label: '📰 Real Article',
    text: `The Federal Reserve raised interest rates by 25 basis points on Wednesday, bringing the benchmark rate to its highest level in 22 years. Fed Chair Jerome Powell said the decision reflects the central bank's ongoing effort to bring inflation down to its 2% target. The move was widely anticipated by financial markets, and economists say further hikes remain possible if inflation data does not cool sufficiently in the coming months. Treasury yields rose following the announcement while stock markets ended the day mixed.`,
  },
  {
    label: '🚨 Fake Article',
    text: `BREAKING: Scientists have discovered that drinking bleach cures COVID-19 in under 24 hours! The cure has been suppressed by Big Pharma for years. A whistleblower inside the CDC has confirmed that the FDA knows about this miracle cure but is hiding it to protect vaccine profits. Share this before they delete it! The mainstream media won't report this truth. Your family needs to know about this NOW before the government shuts it down.`,
  },
];

const AnalyzePage = () => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const { addEntry } = useHistory();
  const { isDark } = useTheme();

  const handleAnalyze = async () => {
    if (!text.trim() || text.trim().length < 20) return;
    setLoading(true);
    setResult(null);
    setError(null);

    try {
      const data = await predictNews(text.trim());
      const entry = addEntry({ ...data, text: text.trim() });
      setResult(entry);
    } catch (err) {
      const apiError = err.response?.data?.error || '';
      if (apiError.toLowerCase().includes('quota') || err.response?.status === 429 || err.response?.status === 502) {
        setError(
          '⚡ Gemini AI quota limit reached. The free tier allows limited requests per minute. Please wait 30–60 seconds and try again.'
        );
      } else if (apiError) {
        setError(apiError);
      } else if (!err.response) {
        setError('Could not reach the Flask API. Make sure it is running on http://127.0.0.1:5000');
      } else {
        setError(`Server error (${err.response?.status}). Please try again.`);
      }
    } finally {
      setLoading(false);
    }
  };

  const handleClear = () => {
    setText('');
    setResult(null);
    setError(null);
  };

  const charRatio = text.length / CHAR_LIMIT;
  const charColor = charRatio > 0.9 ? 'text-red-400' : charRatio > 0.7 ? 'text-yellow-400' : isDark ? 'text-gray-500' : 'text-gray-400';

  const wordCount = useMemo(() => text.trim() ? text.trim().split(/\s+/).length : 0, [text]);
  const isFactCheckMode = wordCount > 0 && wordCount < 50;
  const isShortText = isFactCheckMode; // kept for char counter color

  return (
    <div className="p-6 max-w-3xl mx-auto space-y-6 animate-fade-in">
      {/* Header */}
      <div>
        <h2 className={`text-2xl font-bold flex items-center gap-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <div className="w-9 h-9 bg-brand-600/20 rounded-xl flex items-center justify-center">
            <FileSearch size={18} className="text-brand-400" />
          </div>
          News Analyzer
        </h2>
        <p className={`mt-1 text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
          Paste any news article or headline below and let the AI determine its authenticity.
        </p>
      </div>

      {/* Sample buttons */}
      <div className="flex flex-wrap gap-2">
        <span className={`text-xs font-medium ${isDark ? 'text-gray-500' : 'text-gray-500'} self-center`}>Try a sample:</span>
        {sampleTexts.map(({ label, text: sampleText }) => (
          <button
            key={label}
            onClick={() => { setText(sampleText); setResult(null); setError(null); }}
            className={`
              text-xs px-3 py-1.5 rounded-lg border font-medium transition-all duration-150
              ${isDark ? 'border-white/15 text-gray-300 hover:bg-white/10' : 'border-gray-300 text-gray-600 hover:bg-gray-100'}
            `}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Textarea card */}
      <div className={`
        rounded-2xl border overflow-hidden transition-all duration-300
        ${isDark
          ? 'bg-dark-700/60 border-white/10 focus-within:border-brand-500/50'
          : 'bg-white border-gray-200 focus-within:border-brand-400 shadow-sm'
        }
      `}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value.slice(0, CHAR_LIMIT))}
          placeholder={`Paste your news article, headline, or paragraph here…\n\nThe AI model will analyze the text and determine whether it is likely REAL or FAKE news with a confidence score.\n\n📌 Tip: For best results, paste the full article (at least 50 words).`}
          rows={12}
          className={`
            w-full p-5 resize-none outline-none text-sm leading-relaxed
            ${isDark ? 'bg-transparent text-gray-100 placeholder-gray-600' : 'bg-transparent text-gray-800 placeholder-gray-400'}
          `}
        />
        {/* Toolbar */}
        <div className={`
          flex items-center justify-between px-5 py-3 border-t
          ${isDark ? 'border-white/10 bg-dark-800/40' : 'border-gray-100 bg-gray-50/80'}
        `}>
          <div className="flex items-center gap-3">
            <span className={`text-xs ${charColor} font-mono`}>
              {text.length.toLocaleString()} / {CHAR_LIMIT.toLocaleString()} chars
            </span>
            {wordCount > 0 && (
              <span className={`text-xs font-mono ${isShortText ? 'text-yellow-400' : isDark ? 'text-gray-600' : 'text-gray-400'}`}>
                {wordCount} word{wordCount !== 1 ? 's' : ''}
                {isShortText && ' ⚠'}
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {text.length > 0 && (
              <button
                onClick={handleClear}
                className={`p-1.5 rounded-lg text-xs flex items-center gap-1 transition-colors
                  ${isDark ? 'text-gray-500 hover:text-red-400 hover:bg-red-400/10' : 'text-gray-400 hover:text-red-500'}
                `}
              >
                <Trash2 size={13} />
                Clear
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Mode indicator pill */}
      {wordCount > 0 && (
        <div className="flex items-center gap-3 animate-fade-in">
          {isFactCheckMode ? (
            <div className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold
              ${isDark
                ? 'bg-brand-500/10 border-brand-500/40 text-brand-300'
                : 'bg-brand-50 border-brand-300 text-brand-700'
              }
            `}>
              <span className="w-2 h-2 bg-brand-400 rounded-full animate-pulse" />
              🔍 FACT-CHECK MODE — Gemini AI will verify this claim
            </div>
          ) : (
            <div className={`
              flex items-center gap-2 px-4 py-2 rounded-xl border text-xs font-bold
              ${isDark
                ? 'bg-white/5 border-white/15 text-gray-400'
                : 'bg-gray-100 border-gray-300 text-gray-600'
              }
            `}>
              <span className="w-2 h-2 bg-green-400 rounded-full" />
              📊 ARTICLE ANALYSIS MODE — ML model will classify this article
            </div>
          )}
        </div>
      )}

      {/* Analyze button */}
      <button
        onClick={handleAnalyze}
        disabled={loading || text.trim().length < 20}
        className={`
          w-full py-4 rounded-xl font-bold text-base flex items-center justify-center gap-3
          transition-all duration-300
          ${loading || text.trim().length < 20
            ? 'bg-brand-800/40 text-brand-700 cursor-not-allowed'
            : 'btn-primary text-lg'
          }
        `}
      >
        {loading ? (
          <>
            <div className="w-5 h-5 border-2 border-brand-400 border-t-transparent rounded-full animate-spin" />
            Analyzing with AI…
          </>
        ) : (
          <>
            <Send size={18} />
            Analyze Article
          </>
        )}
      </button>

      {/* Min chars notice */}
      {text.trim().length > 0 && text.trim().length < 20 && (
        <p className="text-xs text-yellow-400 flex items-center gap-1.5">
          <AlertCircle size={12} />
          Please enter at least 20 characters for accurate analysis.
        </p>
      )}

      {/* Loading */}
      {loading && (
        <div className={`
          rounded-2xl border p-6
          ${isDark ? 'glass-card' : 'glass-card-light'}
        `}>
          <LoadingSpinner />
        </div>
      )}

      {/* Error */}
      {error && (
        <div className={`
          rounded-2xl border border-red-500/30 p-5 flex items-start gap-3
          ${isDark ? 'bg-red-950/30' : 'bg-red-50'}
          animate-slide-up
        `}>
          <AlertCircle size={18} className="text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-red-400">API Error</p>
            <p className={`text-xs mt-1 ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{error}</p>
          </div>
        </div>
      )}

      {/* Result */}
      {result && !loading && (
        <>
          {/* Low-confidence banner from API */}
          {result.low_confidence && result.warning && (
            <div className={`
              rounded-2xl border border-yellow-500/40 p-5 flex items-start gap-3
              ${isDark ? 'bg-yellow-950/25' : 'bg-yellow-50'}
              animate-slide-up
            `}>
              <AlertCircle size={18} className="text-yellow-400 flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-bold text-yellow-400 mb-1">⚠ Low Reliability Warning</p>
                <p className={`text-xs leading-relaxed ${isDark ? 'text-gray-300' : 'text-gray-700'}`}>
                  {result.warning}
                </p>
                <p className={`text-xs mt-2 font-medium ${isDark ? 'text-gray-400' : 'text-gray-500'}`}>
                  The result below is the model's best guess but <strong>should not be trusted</strong> for short inputs.
                  Paste the full article for an accurate verdict.
                </p>
              </div>
            </div>
          )}
          <ResultCard result={result} />
        </>
      )}
    </div>
  );
};

export default AnalyzePage;
