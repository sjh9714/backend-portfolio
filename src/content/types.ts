/**
 * 콘텐츠 그래프 타입.
 *
 * 프로젝트 소개(배경 · 제품 쇼케이스 · 전체 구조)를 메인으로 세우고,
 * 그 아래에 문제 해결(원인 · 과정 · 결과 · 인터랙티브 비교 도식)을 배치한다.
 *
 * 수치 정직성 원칙은 타입으로 강제한다:
 * - Metric은 evidence("measured" | "verified")와 source 링크 없이는 존재할 수 없다.
 */

/** measured = k6 · 벤치마크 등으로 수치를 직접 측정 / verified = 테스트 · 시나리오로 동작 검증 */
export type Evidence = "measured" | "verified";

export type ProjectAccent = "emerald" | "blue" | "indigo" | "teal" | "slate";

export interface MetricSource {
  label: string;
  href: string;
}

export interface Metric {
  label: string;
  before?: string;
  after: string;
  delta?: string;
  evidence: Evidence;
  source: MetricSource;
  condition?: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  domain: string;
  projectSlug: string;
  figure: { src: string; alt: string; caption: string };
  cause: string[];
  approach: string[];
  result: string[];
  metrics: Metric[];
}

export interface DemoScreen {
  base: string;
  alt: string;
  caption: string;
  width: number;
  height: number;
}

export interface Demo {
  screens: DemoScreen[];
  stack: string;
  run: string;
  url: string;
  provenBy?: string[];
}

export interface Service {
  what: string[];
  flow: string[];
  demo?: Demo;
  noDemo?: string;
}

export interface StoryInsight {
  tag: string;
  stat?: string;
  title: string;
  detail: string;
}

export interface ShowcaseItem {
  id: string;
  tab: string;
  title: string;
  description: string;
  screen: DemoScreen;
}

export interface ArchitectureBlock {
  step: string;
  title: string;
  subtitle: string;
  items: string[];
}

export interface DomainDiagram {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption: string;
}

export interface ProductStory {
  /** 홈 풀폭 쇼케이스와 상세 헤더에 쓰이는 한 줄 가치 제안 */
  tagline: string;
  /** 홈 쇼케이스용 핵심 지표 · 성과 하이라이트 (2개) */
  highlights: { label: string; value: string }[];
  /** 01. 왜 만들었나 — 배경 · 문제 정의 헤드라인 */
  problemHeadline: string;
  /** 01. 배경 요약 문단 (습니다체) */
  problemSummary: string[];
  /** 발표자료 · 기획 배경을 시각적으로 재구성한 인사이트 카드 */
  insights: StoryInsight[];
  /** 02. 어떤 제품인가 — 인터랙티브 탭 화면 쇼케이스 (화면이 있는 프로젝트) */
  showcase?: ShowcaseItem[];
  /** 03. 전체 구조 — 제품 · 시스템 아키텍처 블록 */
  architecture: ArchitectureBlock[];
  /** 03. 도메인 · 상태 설계 시각 다이어그램 (@2x WebP) */
  domainDiagrams?: DomainDiagram[];
}

export interface Project {
  slug: string;
  name: string;
  hidden?: boolean;
  accent: ProjectAccent;
  award?: string;
  domain: string;
  period: string;
  role: string;
  team?: string;
  service: Service;
  story: ProductStory;
  summary: string[];
  features: string[];
  stack: string[];
  photo: { base: string; alt: string; credit: string };
  links: { github: string; extra?: { label: string; href: string }[] };
  claimBoundary: string[];
}
