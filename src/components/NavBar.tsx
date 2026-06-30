'use client';

import React, { useEffect, useState } from 'react';
import { Github, Sun, Moon } from 'lucide-react';
import { useTheme } from './ThemeProvider';

export default function NavBar() {
  const [scrolled, setScrolled] = useState(false);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'glass-nav border-b border-[#d2d2d7]/50 dark:border-slate-700/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 h-12 flex items-center justify-between">
        <div className="flex items-center gap-2 text-[#1d1d1f] dark:text-white font-semibold text-sm tracking-tight">
          <Github className="w-5 h-5" />
          <span>TDD Generator</span>
        </div>
        <div className="flex items-center gap-4 text-sm text-[#86868b] dark:text-slate-400">
          <button
            onClick={toggleTheme}
            className="flex items-center justify-center w-8 h-8 rounded-lg text-[#1d1d1f] dark:text-slate-300 hover:bg-[#f5f5f7] dark:hover:bg-slate-800 transition-colors duration-200"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#0071e3] dark:text-blue-400 hover:text-[#0077ed] dark:hover:text-blue-300 transition-colors duration-200 font-medium"
          >
            <span className="hidden sm:inline">GitHub</span>
          </a>
        </div>
      </div>
    </nav>
  );
}
