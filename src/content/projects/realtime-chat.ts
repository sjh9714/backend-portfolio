import type { Project } from "../types";

export const realtimeChat: Project = {
  slug: "realtime-chat",
  name: "Realtime Chat",
  accent: "teal",
  domain: "다중 서버 실시간 채팅 · 메시지 정합성 · 조회 최적화",
  period: "2026.02 ~ 2026.12",
  role: "설계 · 구현 · 측정 전체 (개인 프로젝트)",
  service: {
    what: [
      "1:1과 그룹 대화를 오가는 채팅 서비스입니다. 서버는 한 대가 아니라 여러 대로 뜹니다.",
      "채팅에서 어려운 지점은 메시지를 빨리 띄우는 게 아니라, 화면에 보인 메시지가 실제로 저장됐다고 보장하는 것입니다.",
      "그래서 DB 커밋이 끝난 뒤에만 브로드캐스트하고, 끊겼다 돌아온 사용자가 놓친 구간을 따라잡을 수 있게 했습니다.",
    ],
    flow: ["로그인", "방 목록", "1:1 · 그룹 방", "대화", "전달 상태 확인"],
    demo: {
      screens: [
        {
          width: 1280,
          height: 800,
          base: "/screens/chat-conversation",
          alt: "일곱 참여자가 있는 그룹 대화 화면. 초대 링크 복사 단추와 BOT 배지 안내봇, 전달 완료 표시가 보인다",
          caption: "그룹 대화: DB 커밋 완료 뒤 붙는 전달 완료 표시와 초대 링크 · 안내봇",
        },
        {
          width: 1280,
          height: 800,
          base: "/screens/chat-rooms",
          alt: "왼쪽 대화 목록에서 1:1과 그룹 대화가 마지막 메시지와 날짜로 정렬된 화면",
          caption: "대화 목록: 마지막 메시지 · 시각 정렬 및 서버 2대 데모 스택",
        },
      ],
      stack: "React 19 · TypeScript · zustand · STOMP · Playwright e2e",
      run: "docker compose -f docker-compose.demo.yml up",
      url: "localhost:14173",
      provenBy: [
        "브라우저 창을 두 개 열면 서로 다른 사용자로 접속해 2대 서버를 거쳐 메시지가 실시간 도달합니다.",
        "DB 저장 실패와 Redis 발행 실패를 주입하는 교차 노드 e2e로 정확히 한 번 전달과 재접속 보충을 검증합니다.",
      ],
    },
  },
  story: {
    tagline:
      "서버 2대가 **Kafka와 Redis를 거쳐 저장 · 전달**할 때 생기는 유령 메시지 · 누락 · 재연결 공백 · 목록 과다 읽기를 재현하고 해결한 실시간 채팅",
    highlights: [
      { label: "채팅방 목록 조회", value: "10,000행 → 100행" },
      { label: "다중 서버 · 저장 후 전달", value: "4,900건 누락 · 중복 0건" },
    ],
    problemHeadline: "화면에 떴다가 새로고침하면 사라지는 메시지는, 처음부터 안 보이는 것보다 나쁩니다",
    problemSummary: [
      "서버가 두 대로 늘어난 채팅에서는 빠르게 브로드캐스트하는 것보다 **화면에 보인 메시지가 DB에 실제로 저장돼 있고, 끊겼다 돌아와도 중간이 비지 않음을 보장**하는 일이 핵심입니다. 서버 2대 Docker 스택에서 저장 실패 · 교차 노드 fan-out · 5초 단절 · 방 목록 조회 4가지를 3회씩 반복 측정해 해결했습니다.",
    ],
    insights: [
      {
        tag: "정합성 01 · 저장 후 전달",
        stat: "50건 → 0건",
        title: "DB에 없는 유령 메시지 차단",
        detail: "전달과 저장 컨슈머를 합쳐 **DB 커밋 성공 뒤에만 message ID와 함께 브로드캐스트**",
      },
      {
        tag: "정합성 02 · 2대 서버 & 재연결",
        stat: "4,900 / 4,900",
        title: "교차 노드 전달과 단절 구간 보충",
        detail: "50명 · 2대 서버 **4,900건 0오류**, 5초 단절 10명이 놓친 **398~400건도 자동 복구**",
      },
      {
        tag: "성능 · 목록 조회",
        stat: "48.3ms → 13.5ms",
        title: "방 × 인원 곱셈 읽기를 방 수 비례로",
        detail: "방 50개 · 200명 기준 **10,000행 → 100행**, 반복 조회는 Redis 캐시로 0문 처리",
      },
    ],
    showcase: [
      {
        id: "conversation",
        tab: "그룹 대화",
        title: "'전송됨'과 '전달 완료(DB 저장)'를 화면에서 구분",
        description:
          "보낸 사람에게 **접수(ACCEPTED)와 서버 저장 완료(PERSISTED)를 분리해 표시**합니다. 7일 유효 초대 링크 복사, 방장 권한 이전 · 내보내기, BOT 배지 안내봇까지 같은 파이프라인으로 동작합니다.",
        screen: {
          width: 1280,
          height: 800,
          base: "/screens/chat-conversation",
          alt: "일곱 참여자가 있는 그룹 대화 화면. 초대 링크 복사 단추와 BOT 배지 안내봇, 전달 완료 표시가 보인다",
          caption: "그룹 대화: 전달 완료 상태 · 초대 링크 · 안내봇 타임라인",
        },
      },
      {
        id: "rooms",
        tab: "대화 목록",
        title: "방이 늘어도 읽는 양이 폭발하지 않는 목록 조회",
        description:
          "1:1과 그룹 방을 마지막 메시지 · 시각 순으로 정렬해 보여 줍니다. **필요한 6개 컬럼만 DTO 프로젝션으로 읽고**, 그룹 방에서 불필요한 닉네임 전체 조회를 제거했습니다.",
        screen: {
          width: 1280,
          height: 800,
          base: "/screens/chat-rooms",
          alt: "왼쪽 대화 목록에서 1:1과 그룹 대화가 마지막 메시지와 날짜로 정렬된 화면",
          caption: "대화 목록: DTO 프로젝션 + Redis 선택 무효화 기반 목록",
        },
      },
    ],
    architecture: [
      {
        step: "01",
        title: "다중 WebSocket 서버 (2대)",
        subtitle: "Spring Boot · STOMP · Zustand",
        items: [
          "사용자가 app-1 · app-2에 분산 접속, 서버 간 직접 주소 의존 없음",
          "재연결 시 **구독 복구 → 마지막 수신 ID 이후 보충 조회 → ID 중복 제거**",
        ],
      },
      {
        step: "02",
        title: "순서 보장 & 단일 저장 컨슈머",
        subtitle: "Apache Kafka (KRaft) · PostgreSQL 16",
        items: [
          "방 ID 파티션 키로 같은 방 메시지 순서를 직렬화",
          "**단일 컨슈머가 DB 커밋 뒤 발급된 message ID와 함께 발행**",
        ],
      },
      {
        step: "03",
        title: "교차 노드 Fan-out & 캐시",
        subtitle: "Redis 7 Pub/Sub · 선택 무효화",
        items: [
          "저장 완료 이벤트를 **Redis Pub/Sub으로 모든 서버에 브로드캐스트**",
          "메시지 수신 · 읽음 시 영향받는 사용자 키만 커밋 이후 선택 무효화",
        ],
      },
    ],
    domainDiagrams: [
      {
        src: "/diagrams/domain/realtime-chat-lifecycle.webp",
        alt: "Realtime Chat 저장 후 전달 생명주기(ACCEPTED, KAFKA, DB COMMIT, PERSISTED)와 5초 단절 재연결 3단계 복구",
        width: 2080,
        height: 1370,
        caption: "메시지 생명주기와 재연결 복구: DB 커밋 후 브로드캐스트 및 lastReceivedId 3단계 빈 구간 복구",
      },
    ],
  },
  summary: [
    "채팅방 목록이 방마다 멤버 전원을 읽던 조회를 필요한 값만 읽게 바꿔 방 50개 · 방마다 200명 기준 **10,000행 → 100행, 48.3ms → 13.5ms**",
    "저장에 실패한 메시지 50건이 화면에 보이던 문제를 저장 후 전달로 바꿔 **0건**으로 줄이고, 서버 2대 · 50명 기준 **4,900건 모두 누락 · 중복 · 순서 어긋남 0건**",
    "5초씩 끊겼다 붙은 10명이 1,200건 중 놓친 **398~400건을 마지막 수신 ID 이후 보충 조회로 모두 채워 누락 0건**",
    "현재 커밋에서 200 VU 조회 부하를 3회 반복 재측정해 **RPS 1,806~1,940 · p95 129~133ms · 39.8만 요청 중 HTTP 실패 0건** 확인",
  ],
  features: [
    "JWT 인증(가입 · 로그인)과 사용자 검색, 1:1 · 그룹 방 생성과 참여",
    "**커서 기반 메시지 조회와 읽음 처리**, 재접속 시 마지막 수신 ID 기준 놓친 구간 보충 조회",
    "Redis 패턴 구독이 수신 채널명을 목적지로 쓰던 것을 **payload 기준으로 고쳐 타 방 유출 차단** 및 단위 테스트 고정",
  ],
  stack: [
    "Java 21",
    "Spring Boot 3.4.3",
    "WebSocket · STOMP",
    "Apache Kafka 3.9",
    "Redis 7 Pub/Sub",
    "PostgreSQL 16",
    "React 19 · Zustand",
    "Testcontainers · k6",
  ],
  photo: {
    base: "/images/card-chat",
    alt: "Relay 그룹 대화 화면. 어두운 테마의 대화 목록과 타임라인, 안내봇의 공지와 전달 완료 배지",
    credit: "제품 화면 직접 캡처",
  },
  links: { github: "https://github.com/sjh9714/realtime-chat" },
  claimBoundary: [
    "측정 기준: 저장 후 전달 · 다중 서버 · 재연결 · 목록 조회는 2026-12-01 서버 2대 Docker 자원 제한 스택에서 3회 반복 측정한 로컬 값입니다.",
    "비교 범위: 2026-08-06 조회 부하(200 VU) 수치와는 실행 조건이 달라 서로 비교할 수 없습니다.",
  ],
};
