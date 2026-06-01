import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Shield, Zap, FileSearch, TrendingUp, Lock,
  ChevronRight, BarChart2, CheckCircle, XCircle
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const features = [
  {
    icon: Zap,
    title: 'Instant Analysis',
    desc: 'Get real-time predictions powered by state-of-the-art ML models in milliseconds.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-400/10',
  },
  {
    icon: TrendingUp,
    title: 'Confidence Scoring',
    desc: 'Every result includes a confidence percentage and visual risk meter for clarity.',
    color: 'text-brand-400',
    bg: 'bg-brand-400/10',
  },
  {
    icon: Lock,
    title: 'Privacy First',
    desc: 'Your articles never leave your device beyond the local API call.',
    color: 'text-green-400',
    bg: 'bg-green-400/10',
  },
  {
    icon: BarChart2,
    title: 'Analytics Dashboard',
    desc: 'Track your scan history, accuracy trends, and real vs. fake ratios over time.',
    color: 'text-purple-400',
    bg: 'bg-purple-400/10',
  },
];

const stats = [
  { label: 'Accuracy Rate', value: '94.8%' },
  { label: 'Articles Analyzed', value: '2M+' },
  { label: 'Detection Speed', value: '<500ms' },
  { label: 'Datasets Used', value: 'WELFake' },
];

const Landing = () => {
  const navigate = useNavigate();
  const { isDark } = useTheme();

  return (
    <div className={`min-h-screen ${isDark ? 'text-white' : 'text-gray-900'}`}>

      {/* Hero Section */}
      <section className="relative overflow-hidden px-6 py-20 lg:py-32">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid-pattern opacity-100 pointer-events-none" />

        {/* Gradient orbs */}
        <div className="absolute top-20 -left-40 w-96 h-96 bg-brand-600/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-10 -right-40 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className={`
            inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6
            ${isDark ? 'bg-brand-900/60 border border-brand-700/50' : 'bg-brand-50 border border-brand-200'}
            backdrop-blur-sm
          `}>
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-brand-400 uppercase tracking-widest">
              AI-Powered • Real-time • Free
            </span>
          </div>

          {/* Headline */}
          <h1 className="text-5xl lg:text-7xl font-black leading-tight mb-6">
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Detect </span>
            <span className="gradient-text">Fake News</span>
            <br />
            <span className={isDark ? 'text-white' : 'text-gray-900'}>Instantly with </span>
            <span className="gradient-text">AI</span>
          </h1>

          <p className={`text-lg lg:text-xl mb-10 max-w-2xl mx-auto leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            FakeShield AI analyzes news articles and gives you a verdict with confidence scores
            in under a second. Powered by a machine learning model trained on 72,000+ articles.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => navigate('/analyze')}
              className="btn-primary text-base px-8 py-4 flex items-center gap-2 justify-center"
            >
              <FileSearch size={20} />
              Start Analyzing
              <ChevronRight size={18} />
            </button>
            <button
              onClick={() => navigate('/analytics')}
              className={`
                flex items-center gap-2 justify-center px-8 py-4 rounded-xl text-base font-semibold
                border transition-all duration-200 hover:-translate-y-0.5
                ${isDark
                  ? 'border-white/20 text-white hover:bg-white/10'
                  : 'border-gray-300 text-gray-700 hover:bg-gray-100'
                }
              `}
            >
              <BarChart2 size={20} />
              View Analytics
            </button>
          </div>

          {/* Demo preview pills */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-10">
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${isDark ? 'bg-green-500/10 border border-green-500/20 text-green-400' : 'bg-green-50 border border-green-200 text-green-700'}`}>
              <CheckCircle size={14} />
              REAL NEWS — 91.4% confidence
            </div>
            <div className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${isDark ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-red-50 border border-red-200 text-red-700'}`}>
              <XCircle size={14} />
              FAKE NEWS — 87.3% confidence
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="px-6 pb-16">
        <div className="max-w-4xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map(({ label, value }) => (
            <div key={label} className={`
              rounded-2xl p-6 text-center border
              ${isDark ? 'glass-card' : 'glass-card-light'}
            `}>
              <p className={`text-3xl font-black mb-1 gradient-text`}>{value}</p>
              <p className={`text-sm ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>{label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className={`text-3xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>
              Why FakeShield AI?
            </h2>
            <p className={`text-base ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
              Built for journalists, researchers, and truth-seekers.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5">
            {features.map(({ icon: Icon, title, desc, color, bg }) => (
              <div key={title} className={`
                rounded-2xl p-6 border transition-all duration-300 hover:-translate-y-1
                ${isDark ? 'glass-card hover:border-white/20' : 'glass-card-light hover:shadow-xl'}
              `}>
                <div className={`w-10 h-10 ${bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={20} className={color} />
                </div>
                <h3 className={`text-lg font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h3>
                <p className={`text-sm leading-relaxed ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Landing;
