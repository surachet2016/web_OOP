import React from 'react';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

interface ThemeToggleProps {
  variant?: 'auto' | 'dark-surface';
  size?: 'sm' | 'md';
  className?: string;
}

export const ThemeToggle: React.FC<ThemeToggleProps> = ({
  variant = 'auto',
  size = 'sm',
  className = '',
}) => {
  const { theme, setTheme } = useTheme();
  const isDark = theme === 'dark';

  const containerClass =
    variant === 'dark-surface'
      ? 'bg-slate-900 border-slate-700/90'
      : isDark
      ? 'bg-slate-900 border-slate-700'
      : 'bg-slate-100 border-slate-200';

  const buttonPadding = size === 'md' ? 'p-2' : 'p-1.5';
  const iconSize = size === 'md' ? 'w-4 h-4' : 'w-3.5 h-3.5 sm:w-4 sm:h-4';

  return (
    <div
      role="group"
      aria-label="สลับโหมดกลางวันและกลางคืน"
      className={`theme-keep print:hidden inline-flex items-center gap-0.5 p-0.5 rounded-xl border transition-colors shrink-0 ${containerClass} ${className}`}
    >
      <button
        type="button"
        onClick={() => setTheme('light')}
        aria-pressed={!isDark}
        aria-label="โหมดกลางวัน (Light Mode)"
        title="โหมดกลางวัน (สว่าง)"
        className={`flex items-center justify-center ${buttonPadding} rounded-lg transition-all duration-200 ${
          !isDark
            ? 'bg-amber-400 text-slate-950 shadow-sm'
            : variant === 'dark-surface'
            ? 'text-slate-400 hover:text-amber-300 hover:bg-slate-800'
            : 'text-slate-400 hover:text-amber-300 hover:bg-slate-800'
        }`}
      >
        <Sun className={iconSize} />
      </button>

      <button
        type="button"
        onClick={() => setTheme('dark')}
        aria-pressed={isDark}
        aria-label="โหมดกลางคืน (Dark Mode)"
        title="โหมดกลางคืน (มืด)"
        className={`flex items-center justify-center ${buttonPadding} rounded-lg transition-all duration-200 ${
          isDark
            ? 'bg-indigo-500 text-white shadow-sm'
            : variant === 'dark-surface'
            ? 'text-slate-400 hover:text-indigo-300 hover:bg-slate-800'
            : 'text-slate-500 hover:text-indigo-600 hover:bg-white'
        }`}
      >
        <Moon className={iconSize} />
      </button>
    </div>
  );
};
