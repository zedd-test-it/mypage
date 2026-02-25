'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Briefcase, GraduationCap, MapPin } from 'lucide-react';
import { workExperiences, educations } from '@/data/experience';
import FadeIn from '@/components/ui/FadeIn';

type Tab = 'work' | 'education';

export default function Experience() {
  const [tab, setTab] = useState<Tab>('work');

  return (
    <section id="experience" className="section-padding">
      <div className="max-w-5xl mx-auto px-6">
        <FadeIn>
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            Experience
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-10">
            경력 및 학력
          </h2>
        </FadeIn>

        {/* Tabs */}
        <FadeIn delay={0.1}>
          <div className="flex gap-2 mb-12">
            {([
              { id: 'work', label: '경력', icon: Briefcase },
              { id: 'education', label: '학력', icon: GraduationCap },
            ] as const).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                onClick={() => setTab(id)}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200
                  ${tab === id
                    ? 'bg-[var(--accent)] text-white shadow-md shadow-[var(--accent-glow)]'
                    : 'border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)]'
                  }`}
              >
                <Icon size={15} />
                {label}
              </button>
            ))}
          </div>
        </FadeIn>

        {/* Timeline */}
        <AnimatePresence mode="wait">
          <motion.div
            key={tab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.25 }}
          >
            {tab === 'work' ? (
              <div className="relative">
                {/* Vertical line */}
                <div className="absolute left-4 top-0 bottom-0 w-px bg-[var(--border)] md:left-1/2" />

                <div className="space-y-10">
                  {workExperiences.map((exp, i) => (
                    <FadeIn key={exp.id} delay={i * 0.1}>
                      <div className={`relative flex gap-8 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                        {/* Dot */}
                        <div className="absolute left-4 top-5 -translate-x-1/2 md:left-1/2 z-10">
                          <div
                            className={`w-3 h-3 rounded-full border-2
                              ${exp.current
                                ? 'bg-[var(--accent)] border-[var(--accent)] shadow-md shadow-[var(--accent-glow)]'
                                : 'bg-[var(--bg-card)] border-[var(--text-secondary)]'
                              }`}
                          />
                        </div>

                        {/* Spacer for desktop alternating layout */}
                        <div className="hidden md:block w-1/2" />

                        {/* Card */}
                        <div className="card p-6 ml-10 md:ml-0 md:w-1/2">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className="font-bold text-[var(--text-primary)]">{exp.company}</h3>
                            {exp.current && (
                              <span className="text-xs px-2 py-0.5 rounded-full bg-[var(--accent-glow)] text-[var(--accent-light)] border border-[rgba(124,92,252,0.3)]">
                                재직중
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-[var(--accent-light)] text-sm font-medium">{exp.role}</span>
                          </div>
                          <div className="flex items-center gap-1 text-xs text-[var(--text-secondary)] mb-4">
                            <MapPin size={12} />
                            {exp.period}
                          </div>
                          <ul className="space-y-2 mb-4">
                            {exp.tasks.map((task, j) => (
                              <li key={j} className="flex items-start gap-2 text-sm text-[var(--text-secondary)]">
                                <span className="mt-1.5 w-1 h-1 rounded-full bg-[var(--accent)] flex-shrink-0" />
                                {task}
                              </li>
                            ))}
                          </ul>
                          <div className="flex flex-wrap gap-2 pt-3 border-t border-[var(--border)]">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="text-xs px-2.5 py-1 rounded-md
                                  bg-[var(--bg-secondary)] text-[var(--text-secondary)]
                                  border border-[var(--border)]"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </FadeIn>
                  ))}
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {educations.map((edu, i) => (
                  <FadeIn key={edu.id} delay={i * 0.1}>
                    <div className="card p-6 flex gap-5">
                      <div
                        className="w-12 h-12 rounded-xl flex-shrink-0 flex items-center justify-center
                          bg-[var(--accent-glow)] text-[var(--accent)]"
                      >
                        <GraduationCap size={22} />
                      </div>
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <h3 className="font-bold text-[var(--text-primary)]">{edu.school}</h3>
                          <span className="text-xs text-[var(--text-secondary)]">{edu.period}</span>
                        </div>
                        <p className="text-[var(--accent-light)] text-sm font-medium mb-2">
                          {edu.degree} · {edu.major}
                        </p>
                        <p className="text-sm text-[var(--text-secondary)] leading-relaxed">
                          {edu.description}
                        </p>
                      </div>
                    </div>
                  </FadeIn>
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
