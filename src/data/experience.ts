export interface WorkExperience {
  id: number;
  company: string;
  role: string;
  period: string;
  current: boolean;
  tasks: string[];
  tags: string[];
}

export interface Education {
  id: number;
  school: string;
  major: string;
  degree: string;
  period: string;
  description: string;
}

export const workExperiences: WorkExperience[] = [
  {
    id: 1,
    company: 'TechCorp Korea',
    role: 'Senior Frontend Engineer',
    period: '2022.03 — 현재',
    current: true,
    tasks: [
      'Next.js 기반 B2B SaaS 플랫폼 프론트엔드 리드 (팀원 4명)',
      '디자인 시스템 구축으로 개발 속도 40% 향상',
      'Core Web Vitals 개선 (LCP 4.2s → 1.1s)',
      '코드 리뷰 문화 정착 및 기술 문서 체계 수립',
    ],
    tags: ['Next.js', 'TypeScript', 'React Query', 'Storybook'],
  },
  {
    id: 2,
    company: 'StartupX',
    role: 'Frontend Developer',
    period: '2020.07 — 2022.02',
    current: false,
    tasks: [
      'React SPA 기반 핀테크 서비스 개발 (MAU 50,000+)',
      'WebSocket 실시간 알림 시스템 구현',
      '모바일 반응형 UI 전면 개편 (이탈률 22% 감소)',
      'Jest/RTL 테스트 커버리지 0% → 72% 달성',
    ],
    tags: ['React', 'Redux', 'TypeScript', 'Jest'],
  },
  {
    id: 3,
    company: 'Agency Creative',
    role: 'Web Developer',
    period: '2019.01 — 2020.06',
    current: false,
    tasks: [
      '기업 홈페이지 및 랜딩 페이지 20+ 개발',
      'WordPress 커스텀 테마 및 플러그인 개발',
      'SEO 최적화로 유기 트래픽 평균 180% 증가',
    ],
    tags: ['JavaScript', 'HTML/CSS', 'WordPress', 'PHP'],
  },
];

export const educations: Education[] = [
  {
    id: 1,
    school: '한국대학교',
    major: '컴퓨터공학과',
    degree: '학사',
    period: '2015.03 — 2019.02',
    description: '소프트웨어 공학, 자료구조, 알고리즘, 웹 프로그래밍 전공. 졸업 프로젝트: 실시간 협업 코드 에디터 개발.',
  },
  {
    id: 2,
    school: 'Udemy / Coursera',
    major: 'Frontend Specialization',
    degree: '수료',
    period: '2019.03 — 2019.12',
    description: 'React, TypeScript, Node.js 심화 과정 이수. AWS Solutions Architect Associate 취득.',
  },
];
