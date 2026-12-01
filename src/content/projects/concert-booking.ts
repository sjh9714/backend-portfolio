import type { Project } from "../types";

export const concertBooking: Project = {
  slug: "concert-booking",
  name: "Concert Booking",
  accent: "indigo",
  domain: "공연 좌석 예매 · 동시성 제어 · 멱등성 · Outbox",
  period: "2026.02 ~ 2026.11",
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
          height: 800,
          base: "/screens/concert-catalog",
          alt: "야간 공연장 일러스트 배너 아래 예매 중인 공연 6건이 포스터 카드 격자로 놓여 있는 공연 목록 화면",
          caption: "공연 목록: NOL 티켓 비율을 실측해 설계하고 키보드 이동 · 정지 버튼을 보강",
        },
        {
          width: 1280,
          height: 800,
          base: "/screens/concert-seats",
          alt: "무대 아래 VIP · R 구역 좌석표에서 VIP 1열 1번이 선택돼 하단에 금액이 표시된 화면",
          caption: "좌석 선택: 무대 기준 구역별 배치와 5분 선점 상태 표시",
        },
        {
          width: 1280,
          height: 800,
          base: "/screens/concert-queue",
          alt: "공연 포스터 아래 현재 내 순서와 5분 유효 입장 토큰 안내가 표시된 대기열 화면",
          caption: "대기열: SSE 실시간 순번 전달과 5분 유효 입장 토큰",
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
    problemHeadline: "예매 시스템의 진짜 장애는 에러 로그 없이 조용히 성공해 버립니다",
    problemSummary: [
      "인기 공연 오픈 순간에는 같은 좌석이 두 번 팔리거나, 서로 다른 좌석인데도 공유 카운터 충돌로 실패하거나, 두 번 도착한 취소 이벤트가 남의 좌석을 풀어 버립니다. 실제 동작하는 예매 서비스 위에서 이 **4가지 사고를 컨테이너 자원 제한 환경에서 3회씩 반복 측정**하고 구조로 차단했습니다.",
    ],
    insights: [
      {
        tag: "사고 01 · 동일 좌석",
        stat: "oversell 0건",
        title: "좌석 1개에 100명 동시 요청",
        detail: "**비관적 · 낙관적 · Redis 분산 락 3종**을 전략 패턴으로 교체해 같은 조건에서 3회 비교",
      },
      {
        tag: "사고 02 · 숨은 병목",
        stat: "50 / 50 성공",
        title: "서로 다른 좌석인데 카운터 한 줄 충돌",
        detail: "잔여석 카운터 갱신을 없애고 좌석 행만 잠가 **42~44건 성공을 50건 성공**으로 회복",
      },
      {
        tag: "사고 03 · 재시도 & 재전달",
        stat: "50개 → 0개",
        title: "멱등 키 · 좌석 소유권 검사 · Outbox",
        detail: "재시도 100건 중복 0건, **옛 취소 이벤트 오해제 50개 → 0개** 및 브로커 중단 복구 검증",
      },
    ],
    showcase: [
      {
        id: "catalog",
        tab: "공연 목록",
        title: "접근성까지 보강한 공연 탐색 · 배너 캐러셀",
        description:
          "실제 티켓팅 서비스(NOL 티켓) 비율과 전환 리듬을 실측해 설계하고, **키보드 탐색 · 자동 전환 정지 버튼 · 모션 축소 대응**을 더해 관객이 공연과 회차를 탐색합니다.",
        screen: {
          width: 1280,
          height: 800,
          base: "/screens/concert-catalog",
          alt: "야간 공연장 일러스트 배너 아래 예매 중인 공연 6건이 포스터 카드 격자로 놓여 있는 공연 목록 화면",
          caption: "공연 목록: 공연 배너와 예매 중 회차 카드 격자",
        },
      },
      {
        id: "queue",
        tab: "SSE 대기열",
        title: "실시간 순번 안내와 5분 유효 입장 토큰",
        description:
          "**대기열 순번을 SSE로 실시간 전달**하고, 입장 시 **5분간 유효한 토큰**을 발급해 좌석 선택 단계로 진입합니다. 페이지를 벗어나도 순번이 유지됩니다.",
        screen: {
          width: 1280,
          height: 800,
          base: "/screens/concert-queue",
          alt: "공연 포스터 아래 현재 내 순서와 5분 유효 입장 토큰 안내가 표시된 대기열 화면",
          caption: "대기열: SSE 순번 안내와 5분 유효 입장 토큰",
        },
      },
      {
        id: "seats",
        tab: "좌석 선택",
        title: "무대 기준 구역별 좌석표와 5분 선점 · 결제",
        description:
          "VIP · R 구역별 잔여 좌석 상태를 표시하고 선택한 좌석을 **5분간 선점**합니다. **두 브라우저가 같은 좌석을 동시에 눌러도 한 쪽만 성공**하고 나머지는 즉시 복구됩니다.",
        screen: {
          width: 1280,
          height: 800,
          base: "/screens/concert-seats",
          alt: "무대 아래 VIP · R 구역 좌석표에서 VIP 1열 1번이 선택돼 하단에 금액이 표시된 화면",
          caption: "좌석 선택: 구역별 배치와 실시간 선택 상태",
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
        src: "/diagrams/domain/concert-booking-lifecycle.webp",
        alt: "Concert Booking 예약 상태 머신(PENDING, CONFIRMED, ADMITTED, CANCELLED)과 seat, idempotency_key, outbox_event 3개 테이블 정합성 경계",
        width: 2080,
        height: 1234,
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
