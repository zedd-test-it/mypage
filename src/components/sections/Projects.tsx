'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Github, ExternalLink, ArrowUpRight } from 'lucide-react';
import { projects } from '@/data/projects';
import type { ProjectCategory } from '@/data/projects';
import ProjectModal from '@/components/ui/ProjectModal';
import type { Project } from '@/data/projects';
import FadeIn from '@/components/ui/FadeIn';

const FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: '전체' },
  { id: 'personal', label: '개인 프로젝트' },
  { id: 'team', label: '팀 프로젝트' },
];

export default function Projects() {
  const [filter, setFilter] = useState<ProjectCategory>('all');
  const [selected, setSelected] = useState<Project | null>(null);

  const filtered = filter === 'all' ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="projects" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            Projects
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            프로젝트
          </h2>
          <p className="text-[var(--text-secondary)] mb-10 max-w-lg">
            실무 및 사이드 프로젝트를 통해 쌓아온 결과물들입니다. 카드를 클릭하면 상세 내용을 확인할 수 있습니다.
          </p>
        </FadeIn>

        {/* Filter */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {FILTERS.map(({ id, label }) => (
              <button
                key={id}
                onClick={() => setFilter(id)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${filter === id
                    ? 'bg-[var(--accent)] text-white shadow-md shadow-[var(--accent-glow)]'
                    : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
              >
                {label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="grid md:grid-cols-2 gap-6"
          >
            {filtered.map((project, i) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.08 }}
                className="card overflow-hidden cursor-pointer group"
                onClick={() => setSelected(project)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelected(project)}
                aria-label={`${project.title} 프로젝트 상세 보기`}
              >
                {/* Gradient header */}
                <div
                  className={`h-2 w-full bg-gradient-to-r ${project.gradient}`}
                />

                <div className="p-6">
                  {/* Category badge */}
                  <span className="text-xs text-[var(--text-secondary)] uppercase tracking-widest">
                    {project.category === 'personal' ? 'Personal' : 'Team'}
                  </span>

                  {/* Title row */}
                  <div className="flex items-start justify-between mt-2 mb-3">
                    <h3 className="text-lg font-bold text-[var(--text-primary)] group-hover:text-[var(--accent-light)] transition-colors">
                      {project.title}
                    </h3>
                    <ArrowUpRight
                      size={18}
                      className="text-[var(--text-secondary)] group-hover:text-[var(--accent)] transition-colors flex-shrink-0 mt-0.5"
                    />
                  </div>

                  <p className="text-[var(--text-secondary)] text-sm leading-relaxed mb-5">
                    {project.summary}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {project.tags.slice(0, 4).map((tag) => (
                      <span
                        key={tag}
                        className="px-2.5 py-1 rounded-md text-xs
                          bg-[var(--bg-primary)] text-[var(--text-secondary)]
                          border border-[var(--border)]"
                      >
                        {tag}
                      </span>
                    ))}
                    {project.tags.length > 4 && (
                      <span className="px-2.5 py-1 rounded-md text-xs text-[var(--text-secondary)]">
                        +{project.tags.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Links */}
                  <div
                    className="flex gap-3 pt-4 border-t border-[var(--border)]"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="GitHub 저장소"
                      className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]
                        hover:text-[var(--accent)] transition-colors"
                    >
                      <Github size={14} /> GitHub
                    </a>
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="라이브 데모"
                      className="flex items-center gap-1.5 text-xs text-[var(--text-secondary)]
                        hover:text-[var(--accent)] transition-colors"
                    >
                      <ExternalLink size={14} /> Live
                    </a>
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>

      <ProjectModal project={selected} onClose={() => setSelected(null)} />
    </section>
  );
}
