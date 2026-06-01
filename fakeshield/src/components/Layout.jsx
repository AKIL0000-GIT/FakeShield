import React, { useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useTheme } from '../context/ThemeContext';

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/analyze': 'News Analyzer',
  '/history': 'Scan History',
  '/analytics': 'Analytics',
};

const Layout = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { isDark } = useTheme();
  const location = useLocation();
  const title = PAGE_TITLES[location.pathname] || 'FakeShield AI';

  return (
    <div className={`flex h-screen overflow-hidden ${isDark ? 'bg-dark-900 text-white' : 'bg-gray-50 text-gray-900'}`}>
      <Sidebar isMobileOpen={mobileOpen} onMobileClose={() => setMobileOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <Topbar onMenuClick={() => setMobileOpen(true)} title={title} />
        <main className="flex-1 overflow-y-auto custom-scrollbar">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
