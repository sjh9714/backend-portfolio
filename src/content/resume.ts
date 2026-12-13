export interface ResumeSkill {
  area: string;
  description: string;
  stack: string;
}

export interface ResumeTimelineItem {
  period: string;
  title: string;
  detail: string;
  href?: string;
  linkLabel?: string;
}

export interface ResumeProjectSummary {
  slug: string;
  name: string;
  period: string;
  role: string;
  summary: string;
  metric: string;
}

export const resume = {
  title: "성진혁 이력서",
  intro: [
    "웹 · 모바일 화면과 백엔드 API를 함께 개발하며, 동시성 · 정합성 · 조회 성능 문제를 재현하고 측정해 해결합니다.",
    "개선 전후와 대안을 같은 조건에서 실측 비교하고, 측정하지 못한 한계는 문서에 그대로 기록합니다.",
  ],
  skills: [
    {
      area: "Backend API",
      description:
        "원장 · 예매 · 실시간 채팅 도메인의 트랜잭션 경계, 멱등성 키, 상태 기계 기반 비동기 파이프라인을 설계하고 구현합니다.",
      stack: "Java 21 · Spring Boot 3 · JPA · QueryDSL · Python 3.12 · FastAPI",
    },
    {
      area: "Data · Concurrency",
      description:
        "실행 계획과 대안 실측으로 쿼리 병목(사전 집계 · DTO 프로젝션)을 풀고, 비관적 · 낙관적 · 분산 락과 Outbox로 정합성을 지킵니다.",
      stack: "PostgreSQL 16 · Redis 7 (Redisson · Pub/Sub) · Apache Kafka · Flyway",
    },
    {
      area: "Product Frontend",
      description:
        "API 데이터 계약을 기준으로 모바일 · 웹 UI를 직접 구현하고, 커스텀 SVG 시각화와 WebSocket · SSE 실시간 상태를 연동합니다.",
      stack: "React 19 · TypeScript · Tailwind CSS · Zustand · Kakao Maps SDK",
    },
    {
      area: "Verification",
      description:
        "Testcontainers 통합 테스트, k6 부하 재현, Playwright E2E로 경합 · 장애 복구 · 접근성을 반복 검증합니다.",
      stack: "Testcontainers · k6 · Playwright · Docker Compose · GitHub Actions",
    },
  ] satisfies ResumeSkill[],
  openSource: [
    {
      period: "2026.05 ~ 현재",
      title: "외부 오픈소스 기여 · PR 90+건 머지",
      detail:
        "spec-kit · nvm · Black 등 생태계 프로젝트의 버그 수정, 테스트 보강, CLI · 문서 개선 PR을 꾸준히 기여하고 있습니다.",
      href: "https://github.com/sjh9714",
      linkLabel: "GitHub ↗",
    },
    {
      period: "2026 ~ 현재",
      title: "공개 개발자 도구 3종 개발 · 배포",
      detail:
        "dsh-win32 · krea2-wildcards · mergewarden 등 실사용 문제를 푸는 CLI · 자동화 도구를 직접 제작해 공개 유지보수합니다.",
    },
  ] satisfies ResumeTimelineItem[],
  activities: [
    {
      period: "2026.11",
      title: "11th NE(O)RDINARY HACKATHON",
      detail: "Pocus 웹 프론트엔드 · 카메라 기반 집중 판정 및 서버 연동 구현",
    },
    {
      period: "2026.11",
      title: "MEDILUX × 잇타 × UMC 하프 해커톤",
      detail: "MOTIF 백엔드 · 규칙 기반 스쿼트 자세 분석 로직 개발",
    },
    {
      period: "2026.09 ~ 현재",
      title: "UMC 가톨릭대학교 11기",
      detail: "Product Engineering · Web 파트 · 스터디장",
    },
    {
      period: "2026.07 ~ 08",
      title: "하나금융그룹 × SK텔레콤 Tech4Good 2026",
      detail: "교통약자 배리어프리 길찾기 My ETA 백엔드 · 외부 API 통합",
    },
    {
      period: "2026.04 ~ 08",
      title: "하나금융그룹 × 금융감독원 청년 금융인재 양성 프로젝트",
      detail: "AI · 데이터 교육 수료 및 20대 금융 온보딩 앱 FinMate 개발 · 결선 진출",
    },
  ] satisfies ResumeTimelineItem[],
  projects: [
    {
      slug: "finmate",
      name: "FinMate",
      period: "2026.04 ~ 08",
      role: "웹앱 · 백엔드 단독",
      summary: "20대 청년 금융 온보딩 소셜 핀테크 · 887,002행 원장 적재 및 상태 선점 AI 그림일기",
      metric: "또래 비교 p50 68.3ms → 3.5ms (1.67MB 사전 집계)",
    },
    {
      slug: "eta",
      name: "My ETA",
      period: "2026.07 ~ 08",
      role: "풀스택 · 외부 API 5종",
      summary: "교통약자 개인 보행속도 보정 길찾기 · 미확인 시설 UNKNOWN 명시 계약",
      metric: "외부 호출 60회 → 20회 · 모의 대기 3,097ms → 52ms",
    },
    {
      slug: "concert-booking",
      name: "Concert Booking",
      period: "2026.02 ~ 04",
      role: "개인 프로젝트",
      summary: "SSE 대기열 · 락 3종 실측 · 멱등 키 · Outbox로 동시성 시나리오 4종 재현 검증",
      metric: "잔여석 경합 제거 p95 1,476ms → 346ms · 중복 0건",
    },
    {
      slug: "realtime-chat",
      name: "Realtime Chat",
      period: "2026.02 ~ 04",
      role: "개인 프로젝트",
      summary: "서버 2대 Kafka · Redis Pub/Sub 저장 후 전달 및 재연결 구간 보충",
      metric: "목록 10,000행 → 100행 · 4,900건 누락 · 중복 0건",
    },
  ] satisfies ResumeProjectSummary[],
  education: [
    {
      school: "가톨릭대학교 성심교정",
      major: "컴퓨터정보공학부",
      period: "2021.03 ~ 2028.03 (졸업 예정)",
    },
  ],
  pdfPath: "/resume-sung-jinhyuk.pdf",
} as const;
