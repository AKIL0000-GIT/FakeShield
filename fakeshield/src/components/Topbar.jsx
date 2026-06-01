import React from 'react';
import { Sun, Moon, Bell, Menu, Shield } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const Topbar = ({ onMenuClick, title }) => {
  const { isDark, toggle } = useTheme();

  return (
    <header className={`
      h-16 flex items-center justify-between px-6
      ${isDark
        ? 'bg-dark-800/80 border-white/10'
        : 'bg-white/80 border-gray-200/60'
      }
      backdrop-blur-xl border-b sticky top-0 z-20
    `}>
      {/* Left */}
      <div className="flex items-center gap-4">
        <button
          onClick={onMenuClick}
          className={`lg:hidden p-2 rounded-lg transition-colors ${isDark ? 'hover:bg-white/10 text-gray-400' : 'hover:bg-gray-100 text-gray-600'}`}
        >
          <Menu size={20} />
        </button>
        {/* Mobile logo */}
        <div className="lg:hidden flex items-center gap-2">
          <div className="w-8 h-8 bg-gradient-to-br from-brand-400 to-brand-700 rounded-lg flex items-center justify-center">
            <Shield size={16} className="text-white" />
          </div>
          <span className={`font-bold text-sm ${isDark ? 'text-white' : 'text-gray-900'}`}>FakeShield AI</span>
        </div>
        {/* Desktop title */}
        <div className="hidden lg:block">
          <h2 className={`text-lg font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
        </div>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        {/* Notification */}
        <button className={`
          relative p-2 rounded-xl transition-all duration-200
          ${isDark ? 'hover:bg-white/10 text-gray-400 hover:text-white' : 'hover:bg-gray-100 text-gray-500 hover:text-gray-900'}
        `}>
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-brand-400 border-2 border-transparent" />
        </button>

        {/* Theme toggle */}
        <button
          onClick={toggle}
          className={`
            p-2 rounded-xl transition-all duration-200
            ${isDark
              ? 'hover:bg-white/10 text-yellow-400 hover:text-yellow-300'
              : 'hover:bg-gray-100 text-brand-600 hover:text-brand-700'
            }
          `}
          title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
        >
          {isDark ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-brand-400 to-purple-600 flex items-center justify-center text-white text-sm font-bold shadow-md shadow-brand-600/20 cursor-pointer">
          AI
        </div>
      </div>
    </header>
  );
};

export default Topbar;
