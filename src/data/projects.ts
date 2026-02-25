export type ProjectCategory = 'all' | 'personal' | 'team';

export interface Project {
  id: number;
  title: string;
  summary: string;
  description: string;
  features: string[];
  metrics: string[];
  tags: string[];
  category: Exclude<ProjectCategory, 'all'>;
  github: string;
  live: string;
  gradient: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    summary: '대규모 트래픽을 처리하는 풀스택 쇼핑몰 플랫폼',
    description:
      'Next.js App Router 기반의 B2C 쇼핑몰로, 실시간 재고 관리와 결제 시스템을 구현했습니다. SSR/ISR 전략을 혼합해 SEO와 성능을 동시에 최적화했습니다.',
    features: [
      'Stripe 결제 연동 및 웹훅 처리',
      'Redis 기반 장바구니 세션 관리',
      'Algolia 검색 자동완성',
      '관리자 대시보드 (매출 통계, 재고 관리)',
    ],
    metrics: ['Lighthouse 96점', '월 MAU 12,000+', '전환율 3.8%'],
    tags: ['Next.js', 'TypeScript', 'Prisma', 'PostgreSQL', 'Redis', 'Stripe'],
    category: 'personal',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-violet-500 to-purple-600',
  },
  {
    id: 2,
    title: 'Real-time Collaboration Tool',
    summary: '팀 단위 실시간 협업 도구 (Notion 클론)',
    description:
      'WebSocket과 Yjs CRDT 알고리즘을 활용한 실시간 공동 편집 도구입니다. 블록 기반 에디터와 권한 관리 시스템을 직접 설계·구현했습니다.',
    features: [
      'Yjs 기반 충돌 없는 동시 편집',
      '블록 드래그앤드롭 에디터',
      '팀/워크스페이스 권한 관리',
      '변경 이력 타임라인',
    ],
    metrics: ['동시 접속자 200+ 처리', '편집 지연 < 50ms', '팀 내 도입 후 회의 30% 감소'],
    tags: ['React', 'TypeScript', 'WebSocket', 'Yjs', 'Node.js', 'MongoDB'],
    category: 'team',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-cyan-500 to-blue-600',
  },
  {
    id: 3,
    title: 'AI Dashboard',
    summary: 'OpenAI API 연동 데이터 분석 대시보드',
    description:
      'GPT-4 API를 활용해 자연어로 데이터를 질의하고 시각화하는 BI 도구입니다. 복잡한 SQL 없이 누구나 데이터 인사이트를 얻을 수 있도록 UX를 설계했습니다.',
    features: [
      '자연어 → SQL 자동 변환',
      'D3.js 인터랙티브 차트',
      'CSV/Excel 데이터 업로드',
      '리포트 PDF 내보내기',
    ],
    metrics: ['쿼리 응답 평균 1.2초', '비개발자 사용률 68%', 'Product Hunt #3 of the day'],
    tags: ['Next.js', 'OpenAI', 'D3.js', 'TypeScript', 'Supabase', 'Tailwind'],
    category: 'personal',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-emerald-500 to-teal-600',
  },
  {
    id: 4,
    title: 'Design System',
    summary: '사내 공용 디자인 시스템 및 컴포넌트 라이브러리',
    description:
      '5개 프로덕트에서 공통으로 사용하는 디자인 시스템을 설계했습니다. Storybook 기반 문서화와 자동화된 배포 파이프라인을 구축해 팀 생산성을 크게 향상시켰습니다.',
    features: [
      '60+ 재사용 컴포넌트',
      'Storybook 인터랙티브 문서',
      'npm 패키지 배포 자동화',
      '다크모드 / 테마 커스터마이징',
    ],
    metrics: ['개발 속도 40% 향상', '디자인 일관성 95%', '주간 다운로드 1,200+'],
    tags: ['React', 'TypeScript', 'Storybook', 'Rollup', 'CSS-in-JS'],
    category: 'team',
    github: 'https://github.com',
    live: 'https://example.com',
    gradient: 'from-orange-500 to-rose-500',
  },
];
