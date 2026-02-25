'use client';

import { useEffect } from 'react';
import { X, Github, ExternalLink, TrendingUp } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Project } from '@/data/projects';

interface Props {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: Props) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4"
          onClick={onClose}
        >
          {/* Backdrop */}
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto
              bg-[var(--bg-card)] border border-[var(--border)] rounded-2xl
              shadow-2xl shadow-black/50"
          >
            {/* Header gradient bar */}
            <div className={`h-1.5 w-full rounded-t-2xl bg-gradient-to-r ${project.gradient}`} />

            <div className="p-8">
              {/* Close button */}
              <button
                onClick={onClose}
                aria-label="닫기"
                className="absolute top-6 right-6 w-8 h-8 rounded-lg
                  flex items-center justify-center
                  text-[var(--text-secondary)] hover:text-[var(--text-primary)]
                  hover:bg-[var(--border)] transition-colors"
              >
                <X size={16} />
              </button>

              {/* Title */}
              <h3 className="text-2xl font-bold text-[var(--text-primary)] mb-2 pr-10">
                {project.title}
              </h3>
              <p className="text-[var(--text-secondary)] mb-6">{project.summary}</p>

              {/* Description */}
              <p className="text-[var(--text-primary)] leading-relaxed mb-6">
                {project.description}
              </p>

              {/* Features */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[var(--accent-light)] uppercase tracking-widest mb-3">
                  주요 기능
                </h4>
                <ul className="space-y-2">
                  {project.features.map((f, i) => (
                    <li key={i} className="flex items-start gap-2 text-[var(--text-secondary)]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)] flex-shrink-0" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Metrics */}
              <div className="mb-6">
                <h4 className="text-sm font-semibold text-[var(--accent-light)] uppercase tracking-widest mb-3 flex items-center gap-2">
                  <TrendingUp size={14} /> 성과 지표
                </h4>
                <div className="flex flex-wrap gap-2">
                  {project.metrics.map((m, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 rounded-full text-sm
                        bg-[var(--accent-glow)] text-[var(--accent-light)]
                        border border-[rgba(124,92,252,0.3)]"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-8">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-md text-xs
                      bg-[var(--bg-secondary)] text-[var(--text-secondary)]
                      border border-[var(--border)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              <div className="flex gap-3">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl
                    border border-[var(--border)] text-[var(--text-secondary)]
                    hover:border-[var(--accent)] hover:text-[var(--accent)]
                    transition-all duration-200 text-sm font-medium"
                >
                  <Github size={16} /> GitHub
                </a>
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-xl
                    bg-[var(--accent)] text-white
                    hover:opacity-90 transition-opacity text-sm font-medium"
                >
                  <ExternalLink size={16} /> Live Demo
                </a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
