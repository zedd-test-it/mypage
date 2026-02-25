export type SkillLevel = 'Expert' | 'Proficient' | 'Familiar';
export type SkillCategory = 'Frontend' | 'Backend' | 'Tools & Infra';

export interface Skill {
  name: string;
  level: SkillLevel;
  description: string;
  category: SkillCategory;
}

export const skills: Skill[] = [
  // Frontend
  { name: 'React', level: 'Expert', description: '3년+ 실무 경험, 커스텀 훅 및 성능 최적화', category: 'Frontend' },
  { name: 'Next.js', level: 'Expert', description: 'App Router, SSR/ISR/SSG 전략 설계 경험', category: 'Frontend' },
  { name: 'TypeScript', level: 'Expert', description: '제네릭, 유틸리티 타입, 타입 가드 활용', category: 'Frontend' },
  { name: 'Tailwind CSS', level: 'Expert', description: '디자인 시스템 구축 및 커스텀 테마 설계', category: 'Frontend' },
  { name: 'Framer Motion', level: 'Proficient', description: '복잡한 인터랙션 및 페이지 전환 애니메이션', category: 'Frontend' },
  { name: 'React Query', level: 'Proficient', description: '서버 상태 관리 및 캐싱 전략 설계', category: 'Frontend' },
  { name: 'Zustand', level: 'Proficient', description: '경량 전역 상태 관리 패턴 적용', category: 'Frontend' },
  { name: 'Storybook', level: 'Proficient', description: '컴포넌트 주도 개발 및 문서화', category: 'Frontend' },

  // Backend
  { name: 'Node.js', level: 'Proficient', description: 'REST API 및 WebSocket 서버 구축', category: 'Backend' },
  { name: 'PostgreSQL', level: 'Proficient', description: '쿼리 최적화, 인덱싱 전략 수립', category: 'Backend' },
  { name: 'Supabase', level: 'Proficient', description: 'Auth, RLS, Realtime 기능 활용', category: 'Backend' },
  { name: 'Prisma', level: 'Proficient', description: 'ORM 스키마 설계 및 마이그레이션 관리', category: 'Backend' },
  { name: 'Redis', level: 'Familiar', description: '캐싱 레이어 및 세션 스토어 구성', category: 'Backend' },
  { name: 'GraphQL', level: 'Familiar', description: 'Apollo Client/Server 기반 API 설계', category: 'Backend' },

  // Tools & Infra
  { name: 'Git / GitHub', level: 'Expert', description: 'Git Flow, PR 리뷰, CI/CD 파이프라인', category: 'Tools & Infra' },
  { name: 'Vercel', level: 'Expert', description: '배포 자동화, 엣지 함수, 도메인 설정', category: 'Tools & Infra' },
  { name: 'GitHub Actions', level: 'Proficient', description: '테스트 자동화 및 배포 워크플로우 구성', category: 'Tools & Infra' },
  { name: 'Docker', level: 'Familiar', description: '개발 환경 컨테이너화 및 compose 설정', category: 'Tools & Infra' },
  { name: 'Figma', level: 'Proficient', description: '디자이너 협업, 컴포넌트 핸드오프', category: 'Tools & Infra' },
  { name: 'Jest / Playwright', level: 'Proficient', description: '단위 테스트 및 E2E 테스트 작성', category: 'Tools & Infra' },
];

export const skillCategories: SkillCategory[] = ['Frontend', 'Backend', 'Tools & Infra'];

export const levelColor: Record<SkillLevel, string> = {
  Expert: 'bg-violet-500/20 text-violet-400 border-violet-500/30',
  Proficient: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  Familiar: 'bg-slate-500/20 text-slate-400 border-slate-500/30',
};
