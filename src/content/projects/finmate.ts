import type { Project } from "../types";

export const finmate: Project = {
  slug: "finmate",
  name: "FinMate",
  accent: "emerald",
  award: "하나금융그룹 × 금융감독원 청년 금융인재 결선 진출",
  domain: "청년 금융 온보딩 · 소셜 핀테크",
  period: "2026.04 ~ 2026.08",
  role: "웹앱 · 백엔드 API 단독 개발",
  team: "4명 (기획 2 · 개발 1(본인) · 데이터 1) · 팀 가가제작소",
  service: {
    what: [
      "20대가 금융을 미루지 않고 오늘 작은 행동 하나로 시작하게 만드는 모바일 서비스입니다.",
      "20대는 금융관리의 필요성은 알지만 무엇부터 해야 할지 몰라서, 어렵고 귀찮아서 시작을 미룹니다. 필요한 건 더 많은 정보가 아니라 마찰 없는 첫 걸음입니다.",
      "그래서 또래의 금융 행동을 구경하게 해 동기를 만들고, 지금 할 수 있는 작은 미션으로 연결하고, 하루가 끝나면 그날의 소비를 그림 한 장으로 남깁니다.",
    ],
    flow: ["피드", "분석", "마이", "미션", "기록"],
    demo: {
      screens: [
        {
          width: 390,
          height: 844,
          base: "/screens/finmate-my",
          alt: "모바일 홈 화면. 오늘의 예산을 물잔 모양 게이지로 31퍼센트까지 채워 보여주고 아래에 소비 상위 항목이 이어진다",
          caption: "마이: 예산 물잔 · 저축 링 · 투자 라인과 일간 · 주간 · 월간 원장 지표 (시연용 목 데이터)",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/finmate-feed",
          alt: "또래 그룹 목록과 오늘의 금융 스토리 카드 그리드가 보이는 화면",
          caption: "피드: 비슷한 또래 그룹 탐색과 오늘의 금융 스토리 카드 (시연용 목 데이터)",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/finmate-missions",
          alt: "예산 챌린지와 오늘의 금융 미션, 포인트 현황을 보여 주는 모바일 미션 화면",
          caption: "미션: 거래 원장에서 직접 판정하는 예산 챌린지 (시연용 목 데이터)",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/finmate-diary",
          alt: "날짜별 AI 그림일기 카드가 3열 갤러리로 놓인 모바일 다이어리 화면",
          caption: "기록: 하루 소비를 6종 화풍으로 남기는 AI 그림일기 (시연용 목 데이터)",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/finmate-insights",
          alt: "최근 3개월 습관 기준 6개월 투영 그래프와 또래 비교 선을 겹쳐 보여 주는 모바일 분석 화면",
          caption: "분석: 최근 3개월 기반 6개월 투영과 또래 기준선 비교 (시연용 목 데이터)",
        },
      ],
      stack: "React 19 · TypeScript strict · Tailwind v4 · Motion v12 · 커스텀 SVG 차트",
      run: "cd finmate-app && npm install && npm run dev",
      url: "localhost:5173 (모바일 390×844 · 화면 finmate-app · 서버 finmate-api)",
      provenBy: [
        "차트 라이브러리 없이 SVG와 Motion으로 물잔 수위와 지표를 직접 구현했습니다.",
        "화면의 모든 수치와 일 · 주 · 월 예산 챌린지 판정을 거래 원장에서 직접 계산합니다.",
      ],
    },
  },
  story: {
    tagline:
      "금융이 막막한 20대가 **또래 구경 → 오늘의 작은 미션 → AI 그림일기**로 첫 금융 습관을 시작하는 소셜 핀테크",
    highlights: [
      { label: "또래 비교 사전 집계", value: "p50 68.3ms → 3.5ms" },
      { label: "결선 진출 · 단독 개발", value: "웹앱 5탭 · 백엔드 API" },
    ],
    problemHeadline: "필요성은 알지만, 오늘 시작하지 못하는 20대의 실행 장벽을 풀었습니다",
    problemSummary: [
      "20대 청년 97명 설문에서 금융관리 필요성 인식은 **78%**로 높았지만, 대부분 **무엇부터 할지 모른다**는 막막함과 귀찮음 때문에 실행을 미뤘습니다. 108명 홈 화면 컨셉 테스트로 검증한 **또래 구경(동기 자극)**과 **작은 미션(장벽 해소)**을 중심에 두고 모바일 웹앱과 원장 API를 직접 구현했습니다.",
    ],
    insights: [
      {
        tag: "설문 인사이트 · 97명",
        stat: "78%",
        title: "필요성은 알지만 실행이 멈춤",
        detail: "금융관리 필요성 인식은 높지만 **무엇부터 할지 막막함**과 귀찮음이 첫 행동을 막음",
      },
      {
        tag: "컨셉 테스트 · 108명",
        stat: "동기 자극",
        title: "또래 구경으로 심리적 저항 완화",
        detail: "비슷한 소득 · 소비 그룹의 사례를 **부담 없는 스토리 카드**로 보여 주어 시작 동기 유발",
      },
      {
        tag: "제품 루프",
        stat: "장벽 해소",
        title: "오늘 끝내는 미션과 AI 그림일기",
        detail: "**거래 원장 자동 판정 미션**과 하루 한 장 그림일기로 매일 돌아오는 습관 형성",
      },
    ],
    showcase: [
      {
        id: "my",
        tab: "마이",
        title: "예산 · 저축 · 투자를 한눈에 넘기는 2축 지표 캐러셀",
        description:
          "차트 라이브러리 없이 **커스텀 SVG와 Motion으로 물잔 · 링 · 라인 차트를 직접 구현**했습니다. 위로 밀면 일간 · 주간 · 월간 뷰가 거래 원장에서 즉시 재계산됩니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/finmate-my",
          alt: "모바일 홈 화면. 오늘의 예산을 물잔 모양 게이지로 31퍼센트까지 채워 보여주고 아래에 소비 상위 항목이 이어진다",
          caption: "마이: 물잔 게이지와 일간 · 주간 · 월간 원장 지표 (시연용 목 데이터)",
        },
      },
      {
        id: "feed",
        tab: "피드",
        title: "소득 · 소비 · 지역이 비슷한 또래의 금융 스토리",
        description:
          "실제 금액을 드러내지 않고 **구간('월 70만원대')으로만 비교**하며, 익명성 보호를 위해 **20명 미만 그룹은 만들지 않습니다**. 비슷한 또래의 금융 사례를 카드로 탐색합니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/finmate-feed",
          alt: "또래 그룹 목록과 오늘의 금융 스토리 카드 그리드가 보이는 화면",
          caption: "피드: 또래 그룹 탐색과 오늘의 금융 스토리 (시연용 목 데이터)",
        },
      },
      {
        id: "missions",
        tab: "미션",
        title: "원장에서 직접 판정하는 예산 챌린지와 포인트 원장",
        description:
          "진행률을 별도로 덮어쓰지 않고 **매번 거래 원장에서 일 · 주 · 월 달성 여부를 판정**합니다. 포인트도 잔액 갱신이 아니라 **원장 행으로 쌓아 중복 지급을 차단**했습니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/finmate-missions",
          alt: "예산 챌린지와 오늘의 금융 미션, 포인트 현황을 보여 주는 모바일 미션 화면",
          caption: "미션: 원장 파생 챌린지 판정과 포인트 리워드 (시연용 목 데이터)",
        },
      },
      {
        id: "diary",
        tab: "기록",
        title: "하루의 소비를 6종 화풍으로 남기는 AI 그림일기",
        description:
          "그날 거래를 소비 · 저축 · 투자로 합산해 주인공을 뽑고, **fal.ai(FLUX) 상태 기계(PENDING → SUBMITTED → READY/FAILED)**로 하루 한 장 멱등 생성합니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/finmate-diary",
          alt: "날짜별 AI 그림일기 카드가 3열 갤러리로 놓인 모바일 다이어리 화면",
          caption: "기록: 3열 그림일기 갤러리와 자동 기록 카드 (시연용 목 데이터)",
        },
      },
      {
        id: "insights",
        tab: "분석",
        title: "근거를 함께 보여 주는 6개월 습관 투영 그래프",
        description:
          "근거 없는 예측 대신 **최근 3개월 실적을 그대로 연장해 6개월 흐름을 계산**하고, 그 위에 비슷한 또래 기준선을 겹쳐 현재 습관의 차이를 확인합니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/finmate-insights",
          alt: "최근 3개월 습관 기준 6개월 투영 그래프와 또래 비교 선을 겹쳐 보여 주는 모바일 분석 화면",
          caption: "분석: 최근 3개월 기반 6개월 투영과 또래 비교선 (시연용 목 데이터)",
        },
      },
    ],
    architecture: [
      {
        step: "01",
        title: "모바일 웹앱 (finmate-app)",
        subtitle: "React 19 · 순수 셀렉터 · 커스텀 SVG",
        items: [
          "14개 데이터 계약 모듈로 **전 화면 수치를 거래 원장에서 파생**",
          "**차트 라이브러리 0개**, 물잔 · 링 · 투영선 모두 커스텀 SVG 구현",
        ],
      },
      {
        step: "02",
        title: "금융 원장 API (finmate-api)",
        subtitle: "Java 21 · Spring Boot 3.5 · PostgreSQL 16",
        items: [
          "합성 데이터 2,000명 · **887,002행 JDBC 배치 적재**(34,490행/초)",
          "**persona_month 사전 집계(1.67MB)**로 또래 비교 응답 단축",
        ],
      },
      {
        step: "03",
        title: "비동기 그림일기 파이프라인",
        subtitle: "fal.ai (FLUX) · 상태 선점 멱등성",
        items: [
          "(persona_id, entry_date) 유니크 제약으로 **동시 20요청에도 1장 생성**",
          "외부 생성 3~6초 동안 **상태 값 선점**으로 중복 호출 차단 · 5분 초과 회수",
        ],
      },
    ],
    domainDiagrams: [
      {
        src: "/diagrams/domain/finmate-erd.webp",
        alt: "FinMate 도메인 모델: finmate_user와 persona 1:1 분리 및 ledger_entry, persona_month, point_ledger, diary_entry 1:N 관계",
        width: 2080,
        height: 1388,
        caption: "도메인 스키마: 로그인 계정과 2,000명 모집단을 분리하고 거래 원장을 유일한 진실로 두는 구조",
      },
      {
        src: "/diagrams/domain/finmate-diary-state.webp",
        alt: "FinMate AI 그림일기 비동기 상태 기계: PENDING, SUBMITTED, READY, FAILED 전이와 submitted_at 기준 자동 회수",
        width: 2080,
        height: 974,
        caption: "비동기 상태 기계: 외부 fal.ai 호출 동안 DB 행 잠금 대신 상태 값 선점과 무응답 회수",
      },
    ],
  },
  summary: [
    "또래 비교가 매 요청 432,000행 원장을 세던 것을 사람 × 월 사전 집계로 바꿔 **p50 68.3ms → 3.5ms** · p95 87.2ms → 4.7ms",
    "동일한 모집단(지출자 1,800명 + 무거래자 200명)으로 대안 네 가지를 비교해 커버링 인덱스(25.5MB · 9.8ms) 대신 **사전 집계(1.67MB · 3.5ms)** 선택",
    "외부 이미지 생성 API가 3~6초 걸리는 동안 행 잠금이 풀리던 것을 상태 값으로 선점하게 바꿔 두 인스턴스의 중복 생성 차단",
    "합성 데이터셋 2,000명 887,002행을 JDBC 배치로 적재(34,490행/초)하고 원장 · 프로필 정합성을 통합 테스트로 고정",
  ],
  features: [
    "하루의 거래에서 주인공(소비 · 저축 · 투자)을 뽑아 **AI 그림일기 한 장으로 기록** (하루 한 장 멱등성, 3회 재시도, 무응답 작업 회수)",
    "예산 챌린지 판정을 매번 원장에서 세고 **포인트를 원장으로 쌓아 이중 지급 차단** (금액 구간 노출 · 20명 미만 그룹 생성 금지)",
    "전 화면 수치를 **거래 원장 순수 셀렉터로 통일**하고 차트 라이브러리 없이 SVG로 직접 구현 (차트 의존성 0개)",
  ],
  stack: [
    "React 19",
    "TypeScript strict",
    "Vite",
    "Tailwind CSS v4",
    "Motion v12",
    "Java 21 · Spring Boot 3.5",
    "PostgreSQL 16",
    "Flyway · Testcontainers",
    "fal.ai (FLUX)",
  ],
  photo: {
    base: "/images/card-finmate",
    alt: "FinMate 두 화면. 왼쪽은 물잔 게이지가 오늘의 예산 31%를 보여주는 마이 탭, 오른쪽은 또래 그룹과 오늘의 스토리가 놓인 피드",
    credit: "제품 화면 직접 캡처",
  },
  links: {
    github: "https://github.com/gaga-studio/finmate-api",
    extra: [{ label: "웹앱 저장소 (finmate-app)", href: "https://github.com/gaga-studio/finmate-app" }],
  },
  claimBoundary: [
    "협업 범위: 기획 · 리서치 · 합성 데이터셋(finmate-data)은 팀원 협업 영역이며, 프론트엔드(finmate-app)와 백엔드(finmate-api) 구현 전체를 단독 담당했습니다.",
    "측정 · 화면 기준: 또래 비교 수치는 2026-10-02 로컬 Testcontainers PostgreSQL 16.15 단일 클라이언트(432,000행) JDBC 관측이며, 위 화면은 시연용 목 데이터 기준입니다.",
  ],
};
