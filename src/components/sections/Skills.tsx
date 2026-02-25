'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { skills, skillCategories, levelColor } from '@/data/skills';
import type { SkillCategory } from '@/data/skills';
import FadeIn from '@/components/ui/FadeIn';

export default function Skills() {
  const [active, setActive] = useState<SkillCategory | 'All'>('All');

  const filtered = active === 'All' ? skills : skills.filter((s) => s.category === active);

  return (
    <section id="skills" className="section-padding">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-4">
            기술 스택
          </h2>
          <p className="text-[var(--text-secondary)] mb-10 max-w-lg">
            실무에서 사용한 기술들을 숙련도별로 정리했습니다.
          </p>
        </FadeIn>

        {/* Category Tabs */}
        <FadeIn delay={0.1}>
          <div className="flex flex-wrap gap-2 mb-10">
            {(['All', ...skillCategories] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setActive(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200
                  ${active === cat
                    ? 'bg-[var(--accent)] text-white shadow-md shadow-[var(--accent-glow)]'
                    : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Skills Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
          >
            {filtered.map((skill, i) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.04 }}
                className="card p-5 group"
              >
                <div className="flex items-start justify-between mb-3">
                  <span className="text-[var(--text-primary)] font-semibold">
                    {skill.name}
                  </span>
                  <span
                    className={`text-xs px-2.5 py-1 rounded-full border font-medium
                      ${levelColor[skill.level]}`}
                  >
                    {skill.level}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
                  {skill.description}
                </p>
                <div className="mt-3 pt-3 border-t border-[var(--border)]">
                  <span className="text-xs text-[var(--text-secondary)] opacity-60">
                    {skill.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Legend */}
        <FadeIn delay={0.2}>
          <div className="flex flex-wrap gap-4 mt-10 pt-8 border-t border-[var(--border)]">
            <span className="text-xs text-[var(--text-secondary)]">숙련도 기준:</span>
            {(['Expert', 'Proficient', 'Familiar'] as const).map((level) => (
              <span
                key={level}
                className={`text-xs px-2.5 py-1 rounded-full border ${levelColor[level]}`}
              >
                {level}
              </span>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
