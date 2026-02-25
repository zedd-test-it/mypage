# 프론트엔드 개발자 포트폴리오 — 기능 명세서

> 기업 대상 프론트엔드 개발자 포트폴리오 홈페이지  
> 1페이지 풀스크롤 방식 | Next.js 16 App Router | TypeScript | Tailwind CSS v4

---

## 1. 프로젝트 개요

| 항목 | 내용 |
|------|------|
| 목적 | 기업 채용 담당자 및 클라이언트를 대상으로 개발자의 역량과 프로젝트를 효과적으로 전달 |
| 타겟 | IT 기업 인사담당자, 스타트업 CTO, 프리랜서 의뢰 클라이언트 |
| 페이지 구조 | 단일 페이지(SPA), 섹션 단위 수직 스크롤 |
| 배포 환경 | Vercel |

---

## 2. 페이지 섹션 구성

```
Hero → About → Skills → Projects → Experience → Contact
```

---

## 3. 섹션별 기능 명세

### 3-1. Hero (랜딩)

| 기능 | 설명 |
|------|------|
| 이름 / 직함 표시 | 개발자 이름과 직함(예: Frontend Developer) 중앙 배치 |
| 타이핑 애니메이션 | 직군 키워드를 순환 출력 (예: React Developer → UI Engineer → ...) |
| CTA 버튼 | "프로젝트 보기" → Projects 섹션 앵커 이동, "연락하기" → Contact 섹션 앵커 이동 |
| 배경 효과 | 그라디언트 또는 파티클 배경 (성능 고려, CSS 기반 우선) |
| 스크롤 유도 | 하단 화살표 아이콘 + bounce 애니메이션 |

---

### 3-2. About (소개)

| 기능 | 설명 |
|------|------|
| 프로필 이미지 | 원형 크롭 이미지, hover 시 확대 효과 |
| 자기소개 텍스트 | 2~3문단 분량의 개발 철학 및 경력 요약 |
| 주요 강점 카드 | 아이콘 + 키워드 형태의 강점 3~4개 카드 (예: 성능 최적화, 협업, UI/UX 감각) |
| 이력서 다운로드 버튼 | PDF 파일 직접 다운로드 링크 |

---

### 3-3. Skills (기술 스택)

| 기능 | 설명 |
|------|------|
| 기술 카테고리 분류 | Frontend / Backend / Tools & Infra 탭 또는 그룹 구분 |
| 기술 아이콘 그리드 | 기술명 + 로고 아이콘 카드 형태 표시 |
| 숙련도 표시 | 태그 색상 또는 레벨 뱃지(Familiar / Proficient / Expert)로 구분 |
| hover 툴팁 | 기술명 + 사용 경험 한 줄 요약 |

---

### 3-4. Projects (프로젝트)

| 기능 | 설명 |
|------|------|
| 프로젝트 카드 | 썸네일 이미지, 프로젝트명, 한 줄 설명, 기술 태그 표시 |
| 상세 모달 | 카드 클릭 시 상세 설명, 주요 기능, 성과 지표 팝업 표시 |
| 외부 링크 | GitHub 저장소 링크, 라이브 데모 링크 (아이콘 버튼) |
| 필터 탭 | 전체 / 개인 프로젝트 / 팀 프로젝트 필터링 |
| 카드 수 | 최소 3개 이상 표시, 반응형 그리드(1~3열) |

---

### 3-5. Experience (경력 및 학력)

| 기능 | 설명 |
|------|------|
| 타임라인 레이아웃 | 세로 타임라인, 좌우 교차 배치 (데스크탑 기준) |
| 경력 항목 | 회사명, 직책, 재직 기간, 주요 업무 bullet 목록 |
| 학력 항목 | 학교명, 전공, 졸업 연도 |
| 탭 전환 | 경력 / 학력 탭으로 분리 표시 |

---

### 3-6. Contact (연락처)

| 기능 | 설명 |
|------|------|
| 문의 폼 | 이름, 이메일, 제목, 메시지 입력 필드 |
| 폼 유효성 검사 | 필수 항목 미입력 / 이메일 형식 오류 시 인라인 에러 메시지 표시 |
| 이메일 전송 | EmailJS 또는 Resend API를 통한 실제 이메일 수신 |
| 전송 상태 피드백 | 전송 중(로딩 스피너) / 성공 / 실패 상태 UI 표시 |
| 소셜 링크 | GitHub, LinkedIn, 이메일 아이콘 링크 |

---

## 4. 공통 UI/UX 기능

### 4-1. 네비게이션 바

| 기능 | 설명 |
|------|------|
| 상단 고정(sticky) | 스크롤 시 상단 고정, 배경 blur 처리 |
| 섹션 앵커 링크 | 각 메뉴 클릭 시 해당 섹션으로 부드럽게 스크롤 |
| 활성 섹션 표시 | 현재 뷰포트에 보이는 섹션 메뉴 항목 강조 (Intersection Observer) |
| 모바일 햄버거 메뉴 | 모바일에서 드로어 형태로 전환 |

### 4-2. 스크롤 진행률 표시바

- 페이지 최상단에 수평 progress bar 표시
- 스크롤 위치에 따라 실시간 너비 업데이트

### 4-3. 다크 / 라이트 모드

- 토글 버튼으로 수동 전환
- 시스템 설정(`prefers-color-scheme`) 기본값 적용
- 선택값 `localStorage`에 저장하여 재방문 시 유지

### 4-4. 스크롤 애니메이션

- 섹션 진입 시 fade-in + slide-up 효과
- Intersection Observer API 기반 (Framer Motion 활용)
- `prefers-reduced-motion` 미디어 쿼리 대응 (애니메이션 비활성화)

### 4-5. 맨 위로 가기 버튼 (FAB)

- 일정 스크롤 이후 우하단에 표시
- 클릭 시 페이지 최상단으로 부드럽게 스크롤

### 4-6. 반응형 레이아웃

| 브레이크포인트 | 기준 |
|----------------|------|
| Mobile | ~ 767px |
| Tablet | 768px ~ 1023px |
| Desktop | 1024px ~ |

---

## 5. 기술 스택

| 분류 | 기술 |
|------|------|
| 프레임워크 | Next.js 16 (App Router) |
| 언어 | TypeScript |
| 스타일링 | Tailwind CSS v4 |
| 애니메이션 | Framer Motion |
| 아이콘 | Lucide React |
| 폼 관리 | React Hook Form |
| 이메일 전송 | EmailJS 또는 Resend API |
| 배포 | Vercel |

---

## 6. 비기능 요구사항

| 항목 | 기준 |
|------|------|
| 성능 | Lighthouse Performance 점수 90점 이상 |
| SEO | OG 태그, Twitter Card 메타태그 적용 |
| 접근성 | WCAG 2.1 AA 수준 준수 (alt 텍스트, 키보드 내비게이션, 색상 대비) |
| 이미지 최적화 | Next.js `<Image>` 컴포넌트 사용, WebP 포맷 우선 |
| 폰트 최적화 | `next/font`로 폰트 로딩 최적화 |
| 보안 | 이메일 API 키 환경변수(`.env.local`) 관리, 클라이언트 노출 금지 |

---

## 7. 파일 구조 (예정)

```
src/
├── app/
│   ├── layout.tsx          # 루트 레이아웃, 메타데이터
│   ├── page.tsx            # 메인 페이지 (섹션 조합)
│   └── globals.css
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx
│   │   └── ScrollProgressBar.tsx
│   ├── sections/
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Skills.tsx
│   │   ├── Projects.tsx
│   │   ├── Experience.tsx
│   │   └── Contact.tsx
│   └── ui/
│       ├── ProjectModal.tsx
│       ├── ThemeToggle.tsx
│       └── ScrollToTop.tsx
├── data/
│   ├── projects.ts         # 프로젝트 데이터
│   ├── skills.ts           # 기술 스택 데이터
│   └── experience.ts       # 경력/학력 데이터
└── hooks/
    ├── useActiveSection.ts # 활성 섹션 감지
    └── useTheme.ts         # 다크모드 관리
```

---

## 8. 환경 변수

```env
# .env.local
NEXT_PUBLIC_EMAILJS_SERVICE_ID=
NEXT_PUBLIC_EMAILJS_TEMPLATE_ID=
NEXT_PUBLIC_EMAILJS_PUBLIC_KEY=
```

---

## 9. 개발 명령어

```bash
# 개발 서버 실행
npm run dev

# 프로덕션 빌드
npm run build

# 빌드 결과 로컬 실행
npm run start

# 린트 검사
npm run lint
```
