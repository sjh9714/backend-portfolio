import type { Project } from "../types";

export const realtimeChat: Project = {
  slug: "realtime-chat",
  name: "Realtime Chat",
  accent: "teal",
  domain: "다중 서버 실시간 채팅 · 메시지 정합성 · 조회 최적화",
  period: "2026.02 ~ 2026.04",
  role: "설계 · 구현 · 측정 전체 (개인 프로젝트)",
  service: {
    what: [
      "1:1과 그룹 대화를 지원하는 다중 서버 채팅 서비스입니다.",
      "다중 서버 환경에서는 화면에 표시된 메시지가 실제 DB에 저장됐는지, 단절 후 누락 구간을 복구할 수 있는지가 핵심 과제입니다.",
      "DB 커밋이 끝난 뒤에만 브로드캐스트하고, 재연결 시 마지막 수신 ID 이후 구간을 보충 조회하도록 구현했습니다.",
    ],
    flow: ["로그인", "방 목록", "1:1 · 그룹 방", "대화", "전달 상태 확인"],
    demo: {
      screens: [
        {
          width: 1280,
          height: 720,
          base: "/screens/chat-conversation",
          alt: "Relay 1:1 실시간 대화 화면. 좌측 다크 대화방 목록과 우측 실시간 메시지 타임라인, 전달 완료 상태가 표시된다",
          caption: "1:1 대화: DB 커밋 완료 뒤 붙는 전달 완료 표시와 실시간 동기화",
        },
        {
          width: 1280,
          height: 720,
          base: "/screens/chat-rooms",
          alt: "Relay 그룹 채팅 화면. 다수 참여자 대화방과 초대 링크 관리, 서버 2대 간 실시간 메시지 전파 화면이 보인다",
          caption: "그룹 대화: 서버 2대 Fan-out 전달과 초대 링크 · 구성원 관리",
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
    problemHeadline: "다중 서버 채팅의 메시지 정합성 · 재연결 복구 · 목록 조회 개선",
    problemSummary: [
      "서버 2대로 운영되는 채팅에서는 **DB 저장이 끝난 메시지만 전달하고, 단절 뒤 놓친 구간을 누락 없이 채우는 것**이 중요합니다. 2대 Docker 스택에서 저장 실패 · 교차 노드 fan-out · 5초 단절 · 방 목록 조회 4가지를 3회씩 반복 측정해 해결했습니다.",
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
        title: "JOIN FETCH 중복 조회를 방 수 비례로",
        detail: "방 50개 · 200명 기준 **10,000행 → 100행**, 반복 조회는 Redis 캐시로 0문 처리",
      },
    ],
    showcase: [
      {
        id: "conversation",
        tab: "1:1 대화",
        title: "'전송 접수'와 '저장 완료(PERSISTED)'를 화면에서 구분",
        description:
          "보낸 사람에게 **접수(ACCEPTED)와 서버 저장 완료(PERSISTED)를 분리해 표시**합니다. DB 커밋에 성공한 메시지만 브로드캐스트해 유령 메시지 노출을 원천 차단했습니다.",
        screen: {
          width: 1280,
          height: 720,
          base: "/screens/chat-conversation",
          alt: "Relay 1:1 실시간 대화 화면. 좌측 다크 대화방 목록과 우측 실시간 메시지 타임라인이 표시된다",
          caption: "1:1 대화: DB 커밋 기반 전달 완료 표시와 대화방 목록",
        },
      },
      {
        id: "rooms",
        tab: "그룹 채팅",
        title: "다중 서버 그룹 대화 · 초대 링크 · DTO 목록 조회",
        description:
          "서버 2대에 나뉜 참여자에게 그룹 대화를 실시간 전파하고, **필요한 6개 컬럼만 DTO 프로젝션으로 읽어** 방 목록 읽기량을 10,000행에서 100행으로 줄였습니다.",
        screen: {
          width: 1280,
          height: 720,
          base: "/screens/chat-rooms",
          alt: "Relay 그룹 채팅 화면. 참여자 간 그룹 대화와 방 관리 UI가 표시된다",
          caption: "그룹 채팅: 다중 서버 Fan-out 전달과 초대 링크 · 방 관리",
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
        src: "/diagrams/domain/realtime-chat-lifecycle.svg",
        alt: "Realtime Chat 저장 후 전달 시퀀스(Kafka 파티션, 단일 컨슈머 DB 커밋, Redis Pub/Sub 전파)와 5초 단절 재연결 커서 복구",
        width: 1445,
        height: 531,
        caption: "메시지 생명주기와 재연결 복구: DB 커밋 후 브로드캐스트 및 lastMessageId 커서 빈 구간 복구",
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
