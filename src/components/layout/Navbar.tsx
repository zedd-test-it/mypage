'use client';

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useActiveSection } from '@/hooks/useActiveSection';
import ThemeToggle from '@/components/ui/ThemeToggle';

const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Navbar() {
  const activeSection = useActiveSection();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-2 left-0 right-0 z-[100] px-4"
      role="banner"
    >
      <nav
        className="max-w-5xl mx-auto flex items-center justify-between
          px-5 py-3 rounded-2xl
          bg-[var(--bg-card)]/80 backdrop-blur-xl
          border border-[var(--border)]
          shadow-lg shadow-black/20"
        aria-label="메인 네비게이션"
      >
        {/* Logo */}
        <button
          onClick={() => scrollTo('hero')}
          className="text-[var(--text-primary)] font-bold text-lg tracking-tight
            hover:text-[var(--accent)] transition-colors"
        >
          KJ<span className="text-[var(--accent)]">.</span>
        </button>

        {/* Desktop Nav */}
        <ul className="hidden md:flex items-center gap-1" role="list">
          {NAV_ITEMS.map(({ id, label }) => (
            <li key={id}>
              <button
                onClick={() => scrollTo(id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${activeSection === id
                    ? 'text-[var(--accent)] bg-[var(--accent-glow)]'
                    : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--border)]'
                  }`}
                aria-current={activeSection === id ? 'page' : undefined}
              >
                {label}
              </button>
            </li>
          ))}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2">
          <ThemeToggle />
          {/* Mobile hamburger */}
          <button
            className="md:hidden w-9 h-9 rounded-lg flex items-center justify-center
              border border-[var(--border)] bg-[var(--bg-card)]
              text-[var(--text-secondary)] hover:text-[var(--text-primary)]
              transition-colors"
            onClick={() => setMenuOpen((p) => !p)}
            aria-label={menuOpen ? '메뉴 닫기' : '메뉴 열기'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="md:hidden mt-2 max-w-5xl mx-auto
              bg-[var(--bg-card)]/95 backdrop-blur-xl
              border border-[var(--border)] rounded-2xl
              shadow-lg shadow-black/20 overflow-hidden"
          >
            <ul className="py-2" role="list">
              {NAV_ITEMS.map(({ id, label }) => (
                <li key={id}>
                  <button
                    onClick={() => { scrollTo(id); setMenuOpen(false); }}
                    className={`w-full text-left px-6 py-3 text-sm font-medium transition-colors
                      ${activeSection === id
                        ? 'text-[var(--accent)] bg-[var(--accent-glow)]'
                        : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                      }`}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
