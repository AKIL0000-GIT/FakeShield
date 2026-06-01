import React, { useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  Shield, LayoutDashboard, FileSearch, Clock, BarChart2,
  ChevronLeft, ChevronRight, Zap, X
} from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard' },
  { to: '/analyze', icon: FileSearch, label: 'Analyze' },
  { to: '/history', icon: Clock, label: 'History' },
  { to: '/analytics', icon: BarChart2, label: 'Analytics' },
];

const Sidebar = ({ isMobileOpen, onMobileClose }) => {
  const [collapsed, setCollapsed] = useState(false);
  const { isDark } = useTheme();
  const location = useLocation();

  const baseClass = `
    ${isDark ? 'bg-dark-800/90 border-white/10' : 'bg-white/90 border-gray-200/60'}
    backdrop-blur-xl border-r flex flex-col transition-all duration-300 ease-in-out
    relative z-30
  `;

  return (
    <>
      {/* Mobile overlay */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-20 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          ${baseClass}
          ${collapsed ? 'w-20' : 'w-64'}
          hidden lg:flex flex-col
        `}
      >
        <SidebarContent collapsed={collapsed} isDark={isDark} location={location} />
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(prev => !prev)}
          className={`
            absolute -right-3 top-20 w-6 h-6 rounded-full
            ${isDark ? 'bg-dark-600 border-white/20' : 'bg-white border-gray-300'}
            border flex items-center justify-center
            shadow-lg hover:scale-110 transition-transform duration-200
          `}
        >
          {collapsed
            ? <ChevronRight size={12} className="text-brand-400" />
            : <ChevronLeft size={12} className="text-brand-400" />
          }
        </button>
      </aside>

      {/* Mobile sidebar */}
      <aside
        className={`
          ${baseClass} w-64
          fixed top-0 left-0 h-full z-30
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full'}
          lg:hidden transition-transform duration-300
        `}
      >
        <div className="flex justify-end p-4">
          <button onClick={onMobileClose} className="text-gray-400 hover:text-white">
            <X size={20} />
          </button>
        </div>
        <SidebarContent collapsed={false} isDark={isDark} location={location} />
      </aside>
    </>
  );
};

const SidebarContent = ({ collapsed, isDark, location }) => (
  <div className="flex flex-col h-full py-6">
    {/* Logo */}
    <div className={`px-4 mb-8 flex items-center gap-3 ${collapsed ? 'justify-center' : ''}`}>
      <div className="relative w-10 h-10 flex-shrink-0">
        <div className="absolute inset-0 bg-brand-500 rounded-xl animate-pulse-slow opacity-50" />
        <div className="relative w-10 h-10 bg-gradient-to-br from-brand-400 to-brand-700 rounded-xl flex items-center justify-center shadow-lg shadow-brand-600/50">
          <Shield size={20} className="text-white" />
        </div>
      </div>
      {!collapsed && (
        <div>
          <h1 className={`text-lg font-bold ${isDark ? 'text-white' : 'text-gray-900'} leading-none`}>
            FakeShield
          </h1>
          <p className="text-brand-400 text-xs font-semibold flex items-center gap-1 mt-0.5">
            <Zap size={10} /> AI Powered
          </p>
        </div>
      )}
    </div>

    {/* Nav */}
    <nav className="flex-1 px-3 space-y-1">
      {navItems.map(({ to, icon: Icon, label }) => {
        const isActive = location.pathname === to || (to !== '/' && location.pathname.startsWith(to));
        return (
          <NavLink
            key={to}
            to={to}
            className={`
              flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200 group
              ${collapsed ? 'justify-center' : ''}
              ${isActive
                ? 'bg-brand-600/20 text-brand-400 border border-brand-500/30 shadow-sm shadow-brand-600/10'
                : isDark
                  ? 'text-gray-400 hover:text-white hover:bg-white/5'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }
            `}
          >
            <Icon
              size={18}
              className={`flex-shrink-0 transition-transform duration-200 group-hover:scale-110 ${isActive ? 'text-brand-400' : ''}`}
            />
            {!collapsed && (
              <span className="text-sm font-medium">{label}</span>
            )}
            {isActive && !collapsed && (
              <div className="ml-auto w-1.5 h-1.5 rounded-full bg-brand-400" />
            )}
          </NavLink>
        );
      })}
    </nav>

    {/* Footer badge */}
    {!collapsed && (
      <div className="px-4 mt-4">
        <div className={`
          rounded-xl p-3 border
          ${isDark ? 'bg-brand-900/30 border-brand-700/40' : 'bg-brand-50 border-brand-200'}
        `}>
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-xs font-semibold text-green-400">API Connected</span>
          </div>
          <p className={`text-xs ${isDark ? 'text-gray-500' : 'text-gray-500'}`}>
            Flask backend ready
          </p>
        </div>
      </div>
    )}
  </div>
);

export default Sidebar;
