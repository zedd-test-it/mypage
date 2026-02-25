'use client';

import { Moon, Sun } from 'lucide-react';
import { useTheme } from '@/hooks/useTheme';

export default function ThemeToggle() {
  const { theme, toggle } = useTheme();

  return (
    <button
      onClick={toggle}
      aria-label={theme === 'dark' ? '라이트 모드로 전환' : '다크 모드로 전환'}
      className="relative w-9 h-9 rounded-lg flex items-center justify-center
        border border-[var(--border)] bg-[var(--bg-card)]
        hover:border-[var(--accent)] hover:text-[var(--accent)]
        text-[var(--text-secondary)] transition-all duration-200"
    >
      {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
    </button>
  );
}
