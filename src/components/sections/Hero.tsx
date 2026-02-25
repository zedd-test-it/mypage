'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const ROLES = [
  'Frontend Developer',
  'React Specialist',
  'UI/UX Engineer',
  'Next.js Expert',
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIndex];
    let timeout: ReturnType<typeof setTimeout>;

    if (!isDeleting && displayed.length < current.length) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 80);
    } else if (!isDeleting && displayed.length === current.length) {
      timeout = setTimeout(() => setIsDeleting(true), 2000);
    } else if (isDeleting && displayed.length > 0) {
      timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length - 1)), 45);
    } else if (isDeleting && displayed.length === 0) {
      setIsDeleting(false);
      setRoleIndex((i) => (i + 1) % ROLES.length);
    }

    return () => clearTimeout(timeout);
  }, [displayed, isDeleting, roleIndex]);

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background glow orbs */}
      <div
        className="glow-orb w-[600px] h-[600px] -top-40 -left-40"
        style={{ background: 'radial-gradient(circle, rgba(124,92,252,0.3) 0%, transparent 70%)' }}
      />
      <div
        className="glow-orb w-[400px] h-[400px] bottom-0 right-0"
        style={{ background: 'radial-gradient(circle, rgba(192,132,252,0.2) 0%, transparent 70%)' }}
      />

      {/* Grid pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(var(--text-primary) 1px, transparent 1px),
            linear-gradient(90deg, var(--text-primary) 1px, transparent 1px)`,
          backgroundSize: '60px 60px',
        }}
      />

      <div className="relative z-10 text-center px-6 max-w-4xl mx-auto">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full
            border border-[var(--accent)]/30 bg-[var(--accent-glow)]
            text-[var(--accent-light)] text-sm font-medium mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-[var(--accent)] animate-pulse" />
          Available for hire
        </motion.div>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4
            text-[var(--text-primary)]"
        >
          Kim Junho
        </motion.h1>

        {/* Typing role */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-2xl md:text-3xl font-semibold mb-6 h-10 flex items-center justify-center"
          aria-live="polite"
        >
          <span className="gradient-text">{displayed}</span>
          <span className="ml-0.5 w-0.5 h-8 bg-[var(--accent)] animate-pulse inline-block" />
        </motion.div>

        {/* Description */}
        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-[var(--text-secondary)] text-lg max-w-xl mx-auto mb-10 leading-relaxed"
        >
          사용자 경험을 최우선으로 생각하는 프론트엔드 개발자입니다.
          <br />
          성능 최적화와 깔끔한 코드로 비즈니스 가치를 만들어냅니다.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-14"
        >
          <button
            onClick={() => scrollTo('projects')}
            className="px-7 py-3 rounded-xl bg-[var(--accent)] text-white font-semibold
              hover:opacity-90 hover:scale-105 transition-all duration-200
              shadow-lg shadow-[var(--accent-glow)]"
          >
            프로젝트 보기
          </button>
          <button
            onClick={() => scrollTo('contact')}
            className="px-7 py-3 rounded-xl border border-[var(--border)]
              text-[var(--text-primary)] font-semibold
              hover:border-[var(--accent)] hover:text-[var(--accent)]
              transition-all duration-200"
          >
            연락하기
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="flex items-center justify-center gap-4 mb-16"
        >
          {[
            { href: 'https://github.com', icon: Github, label: 'GitHub' },
            { href: 'https://linkedin.com', icon: Linkedin, label: 'LinkedIn' },
            { href: 'mailto:hello@example.com', icon: Mail, label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="w-10 h-10 rounded-xl flex items-center justify-center
                border border-[var(--border)] text-[var(--text-secondary)]
                hover:border-[var(--accent)] hover:text-[var(--accent)]
                transition-all duration-200"
            >
              <Icon size={18} />
            </a>
          ))}
        </motion.div>

        {/* Scroll indicator */}
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          onClick={() => scrollTo('about')}
          aria-label="아래로 스크롤"
          className="flex flex-col items-center gap-2 text-[var(--text-secondary)]
            hover:text-[var(--accent)] transition-colors mx-auto"
        >
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
          >
            <ArrowDown size={18} />
          </motion.div>
        </motion.button>
      </div>
    </section>
  );
}
