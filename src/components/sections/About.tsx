'use client';

import { Code2, Zap, Users, Lightbulb, Download } from 'lucide-react';
import FadeIn from '@/components/ui/FadeIn';

const STRENGTHS = [
  {
    icon: Zap,
    title: '성능 최적화',
    desc: 'Core Web Vitals 개선, 번들 사이즈 최소화로 빠른 사용자 경험 제공',
  },
  {
    icon: Code2,
    title: '클린 코드',
    desc: '유지보수성을 최우선으로 한 타입 안전한 컴포넌트 설계',
  },
  {
    icon: Users,
    title: '협업 & 소통',
    desc: '디자이너·백엔드와의 원활한 협업 경험, 코드 리뷰 문화 주도',
  },
  {
    icon: Lightbulb,
    title: 'UI/UX 감각',
    desc: '사용자 관점의 인터페이스 설계, 접근성 기준 준수',
  },
];

export default function About() {
  return (
    <section id="about" className="section-padding bg-[var(--bg-secondary)]">
      <div className="max-w-5xl mx-auto px-6">
        {/* Section label */}
        <FadeIn>
          <p className="text-[var(--accent)] text-sm font-semibold uppercase tracking-widest mb-3">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--text-primary)] mb-16">
            개발자 소개
          </h2>
        </FadeIn>

        <div className="grid md:grid-cols-2 gap-16 items-start">
          {/* Left: Avatar + Download */}
          <FadeIn direction="left">
            <div className="flex flex-col items-center md:items-start gap-8">
              {/* Avatar placeholder */}
              <div className="relative">
                <div
                  className="w-52 h-52 rounded-2xl flex items-center justify-center
                    bg-gradient-to-br from-[var(--accent)] to-purple-600
                    text-white text-6xl font-bold select-none
                    shadow-2xl shadow-[var(--accent-glow)]"
                >
                  KJ
                </div>
                <div
                  className="absolute -bottom-3 -right-3 w-10 h-10 rounded-xl
                    bg-[var(--bg-card)] border border-[var(--border)]
                    flex items-center justify-center text-green-400"
                >
                  <span className="text-lg">✓</span>
                </div>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4 w-full">
                {[
                  { value: '5+', label: '년 경력' },
                  { value: '20+', label: '프로젝트' },
                  { value: '3', label: '회사 경험' },
                ].map(({ value, label }) => (
                  <div
                    key={label}
                    className="card p-4 text-center"
                  >
                    <div className="text-2xl font-bold gradient-text">{value}</div>
                    <div className="text-xs text-[var(--text-secondary)] mt-1">{label}</div>
                  </div>
                ))}
              </div>

              {/* Resume download */}
              <a
                href="/resume.pdf"
                download
                className="flex items-center gap-2 px-6 py-3 rounded-xl
                  border border-[var(--border)] text-[var(--text-secondary)]
                  hover:border-[var(--accent)] hover:text-[var(--accent)]
                  transition-all duration-200 text-sm font-medium w-full justify-center md:w-auto"
              >
                <Download size={16} />
                이력서 다운로드 (PDF)
              </a>
            </div>
          </FadeIn>

          {/* Right: Text + Strengths */}
          <FadeIn direction="right" delay={0.1}>
            <div className="space-y-6">
              <p className="text-[var(--text-primary)] leading-relaxed">
                안녕하세요, 5년차 프론트엔드 개발자 <strong className="text-[var(--accent-light)]">김준호</strong>입니다.
                사용자가 실제로 느끼는 경험을 중심으로 인터페이스를 설계하고,
                성능과 접근성을 함께 고려하는 개발을 추구합니다.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                React와 Next.js 생태계에서 다수의 프로덕션 서비스를 구축했으며,
                디자인 시스템 설계부터 CI/CD 파이프라인 구축까지 폭넓은 경험을 보유하고 있습니다.
                팀 내 기술 문화를 만들어가는 것에 큰 보람을 느낍니다.
              </p>
              <p className="text-[var(--text-secondary)] leading-relaxed">
                현재 TechCorp Korea에서 B2B SaaS 플랫폼의 프론트엔드 리드를 맡고 있으며,
                새로운 도전과 의미 있는 프로젝트에 항상 열려 있습니다.
              </p>

              {/* Strengths */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4">
                {STRENGTHS.map(({ icon: Icon, title, desc }) => (
                  <div key={title} className="card p-4 flex gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex-shrink-0 flex items-center justify-center
                        bg-[var(--accent-glow)] text-[var(--accent)]"
                    >
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-[var(--text-primary)] mb-1">{title}</div>
                      <div className="text-xs text-[var(--text-secondary)] leading-relaxed">{desc}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
