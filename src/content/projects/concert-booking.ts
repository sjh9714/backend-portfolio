import type { Project } from "../types";

export const concertBooking: Project = {
  slug: "concert-booking",
  name: "Concert Booking",
  accent: "indigo",
  domain: "공연 좌석 예매 · 동시성 제어 · 멱등성 · Outbox",
  period: "2026.02 ~ 2026.04",
  role: "설계 · 구현 · 측정 전체 (개인 프로젝트)",
  service: {
    what: [
      "관객이 콘서트를 고르고, 대기열을 거쳐 좌석을 선택하고, 결제까지 마치는 예매 서비스입니다.",
      "예매는 같은 좌석에 사람이 몰리는 순간에만 어려워집니다. 그래서 좌석 하나를 두고 경합이 일어나는 구간에 검증을 집중했습니다.",
      "결제는 mock 즉시 성공 구조이며 실제 결제는 일어나지 않습니다.",
    ],
    flow: ["가입", "콘서트 목록", "대기열", "좌석 선택", "결제", "예매 내역"],
    demo: {
      screens: [
        {
          width: 1280,
          height: 720,
          base: "/screens/concert-seats",
          alt: "TICKETLINE 좌석 선택 화면. 무대 아래 VIP · R · S 구역 좌석 배치도와 5분 임시 선점 상태, 우측 선택 좌석 및 결제 금액이 표시된다",
          caption: "좌석 선택: 구역별 좌석 배치도와 행 단위 잠금 기반 5분 선점",
        },
        {
          width: 1280,
          height: 760,
          base: "/screens/concert-catalog",
          alt: "TICKETLINE 예매 확정 티켓 화면. 확정된 좌석 정보와 결제 내역, 입장용 QR 코드가 표시된다",
          caption: "예매 확정: Idempotency-Key로 중복 결제 없이 단일 확정된 티켓 화면",
        },
        {
          width: 1280,
          height: 760,
          base: "/screens/concert-queue",
          alt: "TICKETLINE 운영자 회차 관리 화면. 공연 회차 상태, 판매 현황, 재고 정합성 대조 및 Kafka DLT 재처리 도구가 표시된다",
          caption: "운영 관리: 회차별 재고 대조, 입장 처리, Kafka DLT 수동 재처리",
        },
      ],
      stack: "React · TypeScript · Vite · Playwright e2e",
      run: "docker compose -f docker-compose.yml -f docker-compose.demo.yml up",
      url: "localhost:4173",
      provenBy: [
        "두 브라우저가 한 좌석을 동시에 눌러도 한 쪽만 성공하고 진 쪽은 즉시 복구됩니다.",
        "대기열 토큰 응답이 유실돼 재요청해도 예매는 한 건만 생성됩니다.",
      ],
    },
  },
  story: {
    tagline:
      "공연 등록부터 **SSE 대기열 · 좌석 선택 · 결제 · 입장**까지 구현하고, 예매가 몰리는 순간의 동시성 문제 4가지를 같은 조건에서 재현 · 측정한 서비스",
    highlights: [
      { label: "잔여석 경합 제거", value: "p95 1,476ms → 346ms" },
      { label: "동시 100명 · 재시도 · 취소", value: "oversell · 오해제 0건" },
    ],
    problemHeadline: "동시 예매 시 발생하는 중복 판매 · 경합 · 오해제 4가지 문제",
    problemSummary: [
      "예매 트래픽이 몰리면 같은 좌석이 중복 판매되거나, 서로 다른 좌석 요청이 공유 카운터에서 충돌할 수 있습니다. 중복 전달된 취소 이벤트가 다른 사용자의 좌석을 해제하는 문제도 발생합니다. 실제 예매 API 위에서 이 **4가지 동시성 시나리오를 컨테이너 자원 제한 환경에서 3회씩 반복 측정**하고 잠금 전략과 멱등성, Outbox로 해결했습니다.",
    ],
    insights: [
      {
        tag: "시나리오 01 · 동일 좌석",
        stat: "oversell 0건",
        title: "좌석 1개에 100명 동시 요청",
        detail: "**비관적 · 낙관적 · Redis 분산 락 3종**을 전략 패턴으로 교체해 같은 조건에서 3회 비교",
      },
      {
        tag: "시나리오 02 · 카운터 경합",
        stat: "50 / 50 성공",
        title: "서로 다른 좌석인데 카운터 한 줄 충돌",
        detail: "잔여석 카운터 갱신을 없애고 좌석 행만 잠가 **42~44건 성공을 50건 성공**으로 회복",
      },
      {
        tag: "시나리오 03 · 재시도 · 취소",
        stat: "50개 → 0개",
        title: "멱등 키 · 좌석 소유권 검사 · Outbox",
        detail: "재시도 100건 중복 0건, **옛 취소 이벤트 오해제 50개 → 0개** 및 브로커 중단 복구 검증",
      },
    ],
    showcase: [
      {
        id: "seats",
        tab: "좌석 선택",
        title: "구역별 좌석표와 5분 임시 선점 · 동시성 제어",
        description:
          "VIP · R · S 구역별 잔여 좌석 상태를 표시하고 선택한 좌석을 **5분간 선점**합니다. **두 브라우저가 같은 좌석을 동시에 눌러도 한 쪽만 성공**하고 나머지는 즉시 복구됩니다.",
        screen: {
          width: 1280,
          height: 720,
          base: "/screens/concert-seats",
          alt: "TICKETLINE 좌석 선택 화면. 무대 아래 VIP · R · S 구역 좌석 배치도와 우측 선택 좌석 및 결제 금액이 표시된다",
          caption: "좌석 선택: 구역별 배치와 실시간 선택·선점 상태",
        },
      },
      {
        id: "catalog",
        tab: "예매 확정",
        title: "멱등 키 보호 아래 중복 결제 없는 티켓 확정",
        description:
          "결제 응답이 유실돼 같은 요청이 여러 번 들어와도 **Idempotency-Key로 최초 확정 결과를 그대로 반환**해 중복 결제를 막고 입장용 티켓을 발급합니다.",
        screen: {
          width: 1280,
          height: 760,
          base: "/screens/concert-catalog",
          alt: "TICKETLINE 예매 확정 티켓 화면. 확정된 좌석 정보와 결제 내역, 입장용 티켓이 표시된다",
          caption: "예매 확정: 멱등 결제 확정 티켓과 좌석 정보",
        },
      },
      {
        id: "queue",
        tab: "운영 · 복구",
        title: "운영자 회차 관리 · 재고 대조 · DLT 재처리",
        description:
          "운영자가 회차 등록, 조기 마감, 좌석별 1회 입장 확인과 **재고 정합성 대조 · Kafka DLT 수동 재처리**까지 한 화면에서 관리할 수 있게 구성했습니다.",
        screen: {
          width: 1280,
          height: 760,
          base: "/screens/concert-queue",
          alt: "TICKETLINE 운영자 회차 관리 화면. 공연 회차 현황과 재고 대조 및 DLT 재처리 기능이 표시된다",
          caption: "운영 관리: 회차별 재고 대조와 장애 복구 도구",
        },
      },
    ],
    architecture: [
      {
        step: "01",
        title: "입장 대기열 · SSE",
        subtitle: "Redis · 입장 토큰(5분 TTL)",
        items: [
          "트래픽 집중 시 대기열 진입 및 **SSE 실시간 순번 전달**",
          "입장 허용 사용자에게만 예매 API 접근 토큰 부여",
        ],
      },
      {
        step: "02",
        title: "좌석 예약 · 락 · 멱등 키",
        subtitle: "Spring Boot · PostgreSQL 16 · Redisson",
        items: [
          "공유 잔여석 카운터를 제거해 **좌석 행 단위 잠금**으로 경합 해소",
          "**Idempotency-Key 저장**으로 응답 유실 재시도 100건 동일 결과 반환",
        ],
      },
      {
        step: "03",
        title: "취소 이벤트 · Outbox",
        subtitle: "Apache Kafka · 좌석 소유권 검사 · DLT Replay",
        items: [
          "취소 커밋과 Outbox 기록을 묶어 **브로커 20초 중단에도 유실 0건**",
          "좌석이 현재 예약 ID를 기억해 **옛 취소 이벤트 오해제 차단**",
        ],
      },
    ],
    domainDiagrams: [
      {
        src: "/diagrams/domain/concert-booking-lifecycle.svg",
        alt: "Concert Booking 예약 시퀀스와 좌석 행 잠금, 멱등 키 재시도, Transactional Outbox 취소 소유권 검사 흐름",
        width: 1364,
        height: 737,
        caption: "예매 생명주기와 정합성 경계: 좌석 행 잠금 · 멱등 키 · Transactional Outbox · 소유권 검사",
      },
    ],
  },
  summary: [
    "같은 좌석 100명 동시 예매에서 비관적 · 낙관적 · Redis 분산 락 모두 **3회 연속 예약 1건 · 중복 판매 0건** (p95 577~764ms)",
    "서로 다른 좌석 50건이 잔여석 카운터 한 줄에서 경합해 42~44건만 성공하던 문제를 좌석 단위 잠금으로 바꿔 **50건 성공 · p95 1,476ms → 346ms**",
    "응답 유실 뒤 같은 멱등 키로 다시 보낸 예매 · 결제 100건이 모두 처음과 같은 결과를 받음 (**중복 예약 · 결제 0건**)",
    "두 번 도착한 취소 이벤트에 남의 좌석 50개가 풀리던 문제를 좌석 소유권 검사로 **0개**로 줄이고, Kafka 20초 중단 중 취소 50건도 Outbox로 모두 반환",
  ],
  features: [
    "JWT 인증(가입 · 로그인)과 내 정보 조회, 데모 계정 원클릭 로그인",
    "콘서트 목록 · 회차 · 좌석 배치 조회와 예매 내역 조회 · 취소, **대기열 순번은 SSE로 전달**",
    "**Transactional Outbox**로 커밋과 발행을 분리하고 재고 정합성 대조와 Kafka DLT 수동 replay 운영 엔드포인트 제공",
  ],
  stack: [
    "Java 21",
    "Spring Boot 3.4.1",
    "PostgreSQL 16",
    "Redis 7 · Redisson",
    "Apache Kafka",
    "JPA · Flyway",
    "React · TypeScript",
    "Testcontainers · k6",
  ],
  photo: {
    base: "/images/card-concert",
    alt: "TICKETLINE 공연 목록 화면. 야간 공연장 일러스트 배너 아래 예매 중인 공연들이 카드로 놓여 있다",
    credit: "제품 화면 직접 캡처",
  },
  links: { github: "https://github.com/sjh9714/concert-booking" },
  claimBoundary: [
    "측정 기준: Apple M4 로컬 Docker(앱 · PostgreSQL · Kafka 각 CPU 2개 · 2GB, Redis CPU 1개 · 512MB)에서 워밍업 1회 뒤 3회 반복 측정한 값입니다.",
    "시나리오 기준: 결제는 mock 즉시 성공 구조이며 운영 환경의 처리량이나 SLO 주장이 아닙니다.",
  ],
};
