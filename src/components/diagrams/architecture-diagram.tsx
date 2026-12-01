"use client";

import { useState } from "react";
import { ACCENT_THEMES } from "@/components/accent";
import type { ProjectAccent } from "@/content/types";

interface ArchZone {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
}

interface ArchNodeSpec {
  id: string;
  x: number;
  y: number;
  w: number;
  h: number;
  kicker: string;
  title: string;
  lines: string[];
  badge?: string;
  highlight?: boolean;
  /** 노드를 직접 클릭했을 때 선택할 흐름 id */
  flowId: string;
}

interface ArchEdgeSpec {
  id: string;
  d: string;
  label?: { x: number; y: number; text: string; w: number };
}

interface ArchFlowSpec {
  id: string;
  label: string;
  code: string;
  desc: string;
  metric: string;
  nodes: string[];
  edges: string[];
}

interface ArchConfig {
  accentHex: string;
  accentSoft: string;
  viewBox: string;
  zones: ArchZone[];
  nodes: ArchNodeSpec[];
  edges: ArchEdgeSpec[];
  flows: ArchFlowSpec[];
}

const ARCH_CONFIGS: Record<string, ArchConfig> = {
  finmate: {
    accentHex: "#059669",
    accentSoft: "#ECFDF5",
    viewBox: "0 0 920 340",
    zones: [
      { x: 16, y: 16, w: 206, h: 308, label: "CLIENT" },
      { x: 274, y: 16, w: 236, h: 308, label: "APPLICATION" },
      { x: 562, y: 16, w: 342, h: 308, label: "STORAGE & EXTERNAL" },
    ],
    nodes: [
      {
        id: "client",
        x: 32,
        y: 111,
        w: 174,
        h: 114,
        kicker: "finmate-app",
        title: "모바일 웹앱",
        lines: ["React 19 · 커스텀 SVG", "5개 탭 · 순수 셀렉터"],
        flowId: "all",
      },
      {
        id: "api",
        x: 290,
        y: 96,
        w: 204,
        h: 144,
        kicker: "finmate-api",
        title: "Spring Boot 3.5",
        lines: ["· JWT 인증 · 쿠키", "· 원장 기반 미션 판정", "· 또래 비교 · 일기 상태기계"],
        highlight: true,
        flowId: "all",
      },
      {
        id: "ledger",
        x: 582,
        y: 56,
        w: 302,
        h: 72,
        kicker: "PostgreSQL 16 · 원장",
        title: "ledger_entry (887,002행)",
        lines: [],
        badge: "34,490행/초",
        flowId: "ledger",
      },
      {
        id: "peer",
        x: 582,
        y: 144,
        w: 302,
        h: 74,
        kicker: "사전 집계 · 1.67MB",
        title: "persona_month (재생성 351ms)",
        lines: [],
        badge: "68.3 → 3.5ms",
        highlight: true,
        flowId: "peer",
      },
      {
        id: "diary",
        x: 582,
        y: 232,
        w: 302,
        h: 72,
        kicker: "Async External API",
        title: "fal.ai FLUX 그림일기 (6종)",
        lines: [],
        badge: "동시 20 → 1장",
        flowId: "diary",
      },
    ],
    edges: [
      {
        id: "app-api",
        d: "M 206 168 C 242 168, 250 168, 290 168",
        label: { x: 248, y: 153, text: "HTTPS", w: 54 },
      },
      { id: "api-ledger", d: "M 494 140 C 534 140, 540 92, 582 92" },
      { id: "api-peer", d: "M 494 168 C 536 168, 544 181, 582 181" },
      { id: "api-fal", d: "M 494 196 C 536 196, 540 268, 582 268" },
      { id: "rollup", d: "M 733 128 L 733 144" },
    ],
    flows: [
      {
        id: "all",
        label: "전체 구조",
        code: "FULL ARCHITECTURE",
        desc: "앱 데이터 계약을 기준으로 원장 조회 · 사전 집계 또래 비교 · 비동기 그림일기를 분리했습니다.",
        metric: "PostgreSQL 16 · fal.ai",
        nodes: ["client", "api", "ledger", "peer", "diary"],
        edges: ["app-api", "api-ledger", "api-peer", "api-fal", "rollup"],
      },
      {
        id: "ledger",
        label: "원장 · 미션 조회",
        code: "GET /api/v1/me/overview",
        desc: "거래 원장(ledger_entry)에서 예산 · 소비 상위 · 일/주/월 미션 달성 여부를 매번 직접 판정합니다.",
        metric: "887,002행 JDBC 배치 적재",
        nodes: ["client", "api", "ledger"],
        edges: ["app-api", "api-ledger"],
      },
      {
        id: "peer",
        label: "또래 비교 (사전 집계)",
        code: "GET /api/v1/me/peers",
        desc: "원장 432,000행 직접 집계 대신 사람 × 월 사전 집계(1.67MB)를 읽어 소득대 4개 평균을 반환합니다.",
        metric: "p50 68.3ms → 3.5ms",
        nodes: ["client", "api", "ledger", "peer"],
        edges: ["app-api", "api-peer", "rollup"],
      },
      {
        id: "diary",
        label: "AI 그림일기 (비동기)",
        code: "POST /api/v1/diary",
        desc: "DB 행 잠금 대신 상태 값 선점 + (persona_id, entry_date) 유니크로 fal.ai 중복 호출을 차단합니다.",
        metric: "동시 20요청 → 1장 생성",
        nodes: ["client", "api", "diary"],
        edges: ["app-api", "api-fal"],
      },
    ],
  },

  eta: {
    accentHex: "#2563EB",
    accentSoft: "#EFF6FF",
    viewBox: "0 0 920 340",
    zones: [
      { x: 16, y: 16, w: 206, h: 308, label: "CLIENT" },
      { x: 274, y: 16, w: 236, h: 308, label: "BACKEND ENGINE" },
      { x: 562, y: 16, w: 342, h: 308, label: "EXTERNAL APIs & PROFILE" },
    ],
    nodes: [
      {
        id: "client",
        x: 32,
        y: 111,
        w: 174,
        h: 114,
        kicker: "React 19",
        title: "모바일 지도 웹앱",
        lines: ["Kakao Maps SDK", "일반 vs 개인 ETA 비교"],
        flowId: "all",
      },
      {
        id: "engine",
        x: 290,
        y: 96,
        w: 204,
        h: 144,
        kicker: "FastAPI · HTTPX",
        title: "경로 · 접근성 엔진",
        lines: ["· asyncio.gather 병렬화", "· 중복 역 · 정류장 제거", "· 타임아웃 UNKNOWN 격리"],
        highlight: true,
        flowId: "all",
      },
      {
        id: "route",
        x: 582,
        y: 56,
        w: 302,
        h: 72,
        kicker: "Route & Place",
        title: "TMAP 경로 · Kakao 장소",
        lines: [],
        badge: "후보 3경로",
        flowId: "fanout",
      },
      {
        id: "access",
        x: 582,
        y: 144,
        w: 302,
        h: 74,
        kicker: "서울 공공데이터 3종",
        title: "버스 · 지하철 · 엘리베이터",
        lines: [],
        badge: "60회 → 20회",
        highlight: true,
        flowId: "fanout",
      },
      {
        id: "profile",
        x: 582,
        y: 232,
        w: 302,
        h: 72,
        kicker: "Privacy Boundary",
        title: "개인 보행속도 프로필",
        lines: [],
        badge: "원본 GPS 미저장",
        flowId: "replan",
      },
    ],
    edges: [
      {
        id: "app-eng",
        d: "M 206 168 C 242 168, 250 168, 290 168",
        label: { x: 248, y: 153, text: "REST", w: 48 },
      },
      { id: "eng-route", d: "M 494 140 C 534 140, 540 92, 582 92" },
      { id: "eng-access", d: "M 494 168 C 536 168, 544 181, 582 181" },
      { id: "eng-prof", d: "M 494 196 C 536 196, 540 268, 582 268" },
    ],
    flows: [
      {
        id: "all",
        label: "전체 구조",
        code: "FULL ARCHITECTURE",
        desc: "외부 API 5종을 provider 어댑터로 묶고, 개인 보행속도 보정과 접근성 병렬 조회를 수행합니다.",
        metric: "FastAPI · 외부 API 5종",
        nodes: ["client", "engine", "route", "access", "profile"],
        edges: ["app-eng", "eng-route", "eng-access", "eng-prof"],
      },
      {
        id: "fanout",
        label: "병렬 접근성 조회 (60→20)",
        code: "asyncio.gather + dedup",
        desc: "경로 후보 간 겹치는 역 · 정류장 중복 조회를 제거하고 독립 호출을 병렬 실행해 대기를 1단계로 줄였습니다.",
        metric: "3,097ms → 52ms (50ms 주입)",
        nodes: ["client", "engine", "route", "access"],
        edges: ["app-eng", "eng-route", "eng-access"],
      },
      {
        id: "unknown",
        label: "타임아웃 UNKNOWN 격리",
        code: "Provider Timeout Contract",
        desc: "공공 API가 지연 · 무응답해도 전체 경로 응답을 막지 않고 해당 항목만 확인 안 됨(UNKNOWN)으로 분리합니다.",
        metric: "낙관적 기본값 배제",
        nodes: ["client", "engine", "access"],
        edges: ["app-eng", "eng-access"],
      },
      {
        id: "replan",
        label: "이탈 재탐색 · 속도 학습",
        code: "routeRevision + Speed Update",
        desc: "대중교통 놓침 · 이탈 시 현재 위치에서 즉시 재탐색하고, 완료 시 평균 속도만 반영하며 원본 좌표는 미저장합니다.",
        metric: "개인 속도 0.8m/s 보정",
        nodes: ["client", "engine", "profile"],
        edges: ["app-eng", "eng-prof"],
      },
    ],
  },

  "concert-booking": {
    accentHex: "#4F46E5",
    accentSoft: "#EEF2FF",
    viewBox: "0 0 920 340",
    zones: [
      { x: 16, y: 16, w: 206, h: 308, label: "CLIENT & QUEUE" },
      { x: 274, y: 16, w: 236, h: 308, label: "BOOKING API" },
      { x: 562, y: 16, w: 342, h: 308, label: "STORAGE & EVENT" },
    ],
    nodes: [
      {
        id: "queue",
        x: 32,
        y: 111,
        w: 174,
        h: 114,
        kicker: "React · Redis",
        title: "예매 웹앱 · 대기열",
        lines: ["SSE 실시간 순번", "5분 유효 입장 토큰"],
        flowId: "lock",
      },
      {
        id: "api",
        x: 290,
        y: 96,
        w: 204,
        h: 144,
        kicker: "Spring Boot 3.4",
        title: "좌석 예약 · 결제 API",
        lines: ["· 락 전략 3종 교체", "· 좌석 행 단위 잠금", "· Idempotency-Key"],
        highlight: true,
        flowId: "all",
      },
      {
        id: "seat",
        x: 582,
        y: 56,
        w: 302,
        h: 72,
        kicker: "PostgreSQL 16",
        title: "좌석 행 잠금 · 멱등 키 저장",
        lines: [],
        badge: "oversell 0건",
        highlight: true,
        flowId: "lock",
      },
      {
        id: "outbox",
        x: 582,
        y: 144,
        w: 302,
        h: 74,
        kicker: "Single Transaction",
        title: "Transactional Outbox",
        lines: [],
        badge: "유실 0건",
        flowId: "cancel",
      },
      {
        id: "kafka",
        x: 582,
        y: 232,
        w: 302,
        h: 72,
        kicker: "Apache Kafka",
        title: "취소 컨슈머 · 소유권 검사",
        lines: [],
        badge: "오해제 50 → 0",
        flowId: "cancel",
      },
    ],
    edges: [
      {
        id: "q-api",
        d: "M 206 168 C 242 168, 250 168, 290 168",
        label: { x: 248, y: 153, text: "Token", w: 50 },
      },
      { id: "api-seat", d: "M 494 140 C 534 140, 540 92, 582 92" },
      { id: "api-outbox", d: "M 494 168 C 536 168, 544 181, 582 181" },
      { id: "outbox-kafka", d: "M 733 218 L 733 232" },
    ],
    flows: [
      {
        id: "all",
        label: "전체 구조",
        code: "FULL ARCHITECTURE",
        desc: "SSE 대기열 통과 후 좌석 행 잠금 · 멱등 키로 예약을 확정하고, 취소 이벤트는 Outbox와 소유권 검사로 보호합니다.",
        metric: "3회 반복 전 시나리오 통과",
        nodes: ["queue", "api", "seat", "outbox", "kafka"],
        edges: ["q-api", "api-seat", "api-outbox", "outbox-kafka"],
      },
      {
        id: "lock",
        label: "좌석 행 잠금 (1,476→346ms)",
        code: "Seat Row Lock (No Counter)",
        desc: "공유 잔여석 카운터 갱신을 없애고 각 좌석 행만 잠가 서로 다른 좌석 50건 성공 및 p95 346ms를 달성했습니다.",
        metric: "50/50 성공 · p95 346ms",
        nodes: ["queue", "api", "seat"],
        edges: ["q-api", "api-seat"],
      },
      {
        id: "retry",
        label: "멱등 키 재시도",
        code: "Idempotency-Key",
        desc: "응답 유실 뒤 같은 키로 재전송된 예매 · 결제 100건에 저장된 처음 결과를 그대로 반환해 중복 0건을 검증했습니다.",
        metric: "재시도 100건 중복 0건",
        nodes: ["queue", "api", "seat"],
        edges: ["q-api", "api-seat"],
      },
      {
        id: "cancel",
        label: "Outbox · 취소 소유권",
        code: "Outbox + Seat Ownership",
        desc: "Kafka 20초 중단 중 취소 50건을 Outbox로 보존하고, 좌석 예약 ID 대조로 옛 취소 이벤트 오해제를 0개로 막았습니다.",
        metric: "오해제 50개 → 0개",
        nodes: ["api", "outbox", "kafka"],
        edges: ["api-outbox", "outbox-kafka"],
      },
    ],
  },

  "realtime-chat": {
    accentHex: "#0D9488",
    accentSoft: "#F0FDFA",
    viewBox: "0 0 920 384",
    zones: [
      { x: 16, y: 16, w: 206, h: 352, label: "MULTI-NODE WS" },
      { x: 274, y: 16, w: 236, h: 352, label: "ORDER & PERSIST" },
      { x: 562, y: 16, w: 342, h: 352, label: "STORAGE & FAN-OUT" },
    ],
    nodes: [
      {
        id: "app1",
        x: 32,
        y: 62,
        w: 174,
        h: 112,
        kicker: "Node 1 · STOMP",
        title: "채팅 서버 app-1",
        lines: ["WebSocket 접속", "재연결 보충 조회"],
        flowId: "fanout",
      },
      {
        id: "app2",
        x: 32,
        y: 202,
        w: 174,
        h: 112,
        kicker: "Node 2 · STOMP",
        title: "채팅 서버 app-2",
        lines: ["WebSocket 접속", "Redis 구독 전파"],
        flowId: "fanout",
      },
      {
        id: "kafka",
        x: 290,
        y: 62,
        w: 204,
        h: 112,
        kicker: "Apache Kafka KRaft",
        title: "방 ID 파티션 직렬화",
        lines: ["같은 방 순서 보장"],
        flowId: "persist",
      },
      {
        id: "consumer",
        x: 290,
        y: 202,
        w: 204,
        h: 112,
        kicker: "Single Consumer",
        title: "단일 저장 컨슈머",
        lines: ["DB 커밋 뒤에만 발행", "실패 시 ACK 보류"],
        highlight: true,
        flowId: "persist",
      },
      {
        id: "pg",
        x: 582,
        y: 62,
        w: 302,
        h: 112,
        kicker: "PostgreSQL 16",
        title: "메시지 저장 · 목록 DTO",
        lines: ["목록 10,000행 → 100행"],
        badge: "48.3 → 13.5ms",
        flowId: "list",
      },
      {
        id: "redis",
        x: 582,
        y: 202,
        w: 302,
        h: 112,
        kicker: "Redis 7",
        title: "Pub/Sub 전파 · 캐시 무효화",
        lines: ["50명 2대 서버 4,900건 도착"],
        badge: "누락 · 중복 0",
        highlight: true,
        flowId: "fanout",
      },
    ],
    edges: [
      { id: "a1-k", d: "M 206 118 L 290 118" },
      { id: "k-c", d: "M 392 174 L 392 202" },
      { id: "c-pg", d: "M 494 236 C 534 236, 540 118, 582 118" },
      { id: "c-r", d: "M 494 260 L 582 260" },
      { id: "r-a2", d: "M 733 314 C 733 354, 119 354, 119 314" },
    ],
    flows: [
      {
        id: "all",
        label: "전체 구조",
        code: "FULL ARCHITECTURE",
        desc: "방 ID 파티션으로 순서를 잡고 단일 컨슈머가 DB 커밋 완료 뒤 Redis Pub/Sub으로 모든 서버에 전파합니다.",
        metric: "서버 2대 · Kafka · Redis",
        nodes: ["app1", "app2", "kafka", "consumer", "pg", "redis"],
        edges: ["a1-k", "k-c", "c-pg", "c-r", "r-a2"],
      },
      {
        id: "persist",
        label: "저장 후 전달 (유령 0)",
        code: "Commit Before Broadcast",
        desc: "저장에 실패한 50건이 화면에 보이던 문제를 단일 컨슈머 직렬화로 바꿔 3회 연속 유령 메시지 0건을 검증했습니다.",
        metric: "저장 실패 노출 50 → 0건",
        nodes: ["app1", "kafka", "consumer", "pg"],
        edges: ["a1-k", "k-c", "c-pg"],
      },
      {
        id: "fanout",
        label: "2대 서버 Fan-out",
        code: "Redis Pub/Sub Broadcast",
        desc: "app-1에 들어온 메시지를 저장 후 Redis로 전파해 app-2 접속자까지 4,900건 누락 · 중복 · 순서 오류 0건으로 전달합니다.",
        metric: "4,900 / 4,900 도착",
        nodes: ["app1", "app2", "kafka", "consumer", "redis"],
        edges: ["a1-k", "k-c", "c-r", "r-a2"],
      },
      {
        id: "list",
        label: "목록 조회 · 재연결 보충",
        code: "DTO Projection + Cursor Catch-up",
        desc: "목록 읽기를 10,000행 → 100행으로 줄이고, 5초 단절 10명이 놓친 398~400건을 마지막 수신 ID 이후 조회로 복구합니다.",
        metric: "48.3 → 13.5ms · 누락 0",
        nodes: ["app1", "pg", "redis"],
        edges: ["c-pg"],
      },
    ],
  },
};

export function ArchitectureDiagram({
  slug,
  accent,
}: {
  slug: string;
  accent: ProjectAccent;
}) {
  const config = ARCH_CONFIGS[slug] ?? ARCH_CONFIGS["finmate"]!;
  const theme = ACCENT_THEMES[accent];
  const [flowId, setFlowId] = useState(config.flows[0]?.id ?? "all");
  const activeFlow = config.flows.find((f) => f.id === flowId) ?? config.flows[0]!;
  const markerId = `arch-arr-${slug}`;

  return (
    <div className="space-y-4">
      {/* 흐름 선택 버튼 */}
      {config.flows.length > 1 && (
        <div
          role="tablist"
          aria-label="시스템 흐름 경로 선택"
          className="flex flex-wrap gap-2"
        >
          {config.flows.map((flow) => {
            const selected = flow.id === activeFlow.id;
            return (
              <button
                key={flow.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setFlowId(flow.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  selected
                    ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                    : "border border-[var(--color-line-strong)] bg-white text-[var(--color-secondary)] hover:border-[var(--color-fg)] hover:text-[var(--color-fg)]"
                }`}
              >
                {flow.label}
              </button>
            );
          })}
        </div>
      )}

      {/* 도트 캔버스 + 곡선 SVG 커넥터 */}
      <div className="overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white">
        <div
          className="overflow-x-auto p-4 sm:p-6"
          style={{
            backgroundColor: "#fafbfc",
            backgroundImage: "radial-gradient(#d8dee6 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <svg
            viewBox={config.viewBox}
            role="img"
            aria-label={`${slug} 시스템 아키텍처 다이어그램`}
            className="block h-auto w-full min-w-[760px]"
          >
            <defs>
              <marker
                id={markerId}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M0 1 L9 5 L0 9 z" fill={config.accentHex} />
              </marker>
              <marker
                id={`${markerId}-dim`}
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M0 1 L9 5 L0 9 z" fill="#cbd5e1" />
              </marker>
            </defs>

            {/* 레이어 영역 존 */}
            {config.zones.map((z) => (
              <g key={z.label}>
                <rect
                  x={z.x}
                  y={z.y}
                  width={z.w}
                  height={z.h}
                  rx="16"
                  fill="#ffffff"
                  fillOpacity="0.62"
                  stroke="#e5e8eb"
                  strokeDasharray="4 4"
                />
                <text
                  x={z.x + 16}
                  y={z.y + 22}
                  fill="#57606a"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="ui-monospace,Menlo,monospace"
                >
                  {z.label}
                </text>
              </g>
            ))}

            {/* 곡선 연결선 */}
            {config.edges.map((edge) => {
              const isActive = activeFlow.edges.includes(edge.id);
              const animate = isActive && activeFlow.id !== "all";
              return (
                <g key={edge.id}>
                  <path
                    d={edge.d}
                    fill="none"
                    stroke={isActive ? config.accentHex : "#cbd5e1"}
                    strokeWidth={isActive ? 2.4 : 1.6}
                    opacity={isActive ? 1 : 0.25}
                    className={animate ? "arch-edge-anim" : undefined}
                    markerEnd={`url(#${isActive ? markerId : `${markerId}-dim`})`}
                  />
                  {edge.label && (
                    <g opacity={isActive ? 1 : 0.3}>
                      <rect
                        x={edge.label.x - edge.label.w / 2}
                        y={edge.label.y - 10}
                        width={edge.label.w}
                        height="19"
                        rx="6"
                        fill="#ffffff"
                        stroke="#e5e8eb"
                      />
                      <text
                        x={edge.label.x}
                        y={edge.label.y + 3}
                        textAnchor="middle"
                        fill="#4e5968"
                        fontSize="10"
                        fontWeight="700"
                        fontFamily="ui-monospace,Menlo,monospace"
                      >
                        {edge.label.text}
                      </text>
                    </g>
                  )}
                </g>
              );
            })}

            {/* 노드 */}
            {config.nodes.map((node) => {
              const isActive = activeFlow.nodes.includes(node.id);
              return (
                <g
                  key={node.id}
                  onClick={() => setFlowId(node.flowId)}
                  className="cursor-pointer transition-opacity duration-200"
                  opacity={isActive ? 1 : 0.28}
                >
                  <rect
                    x={node.x}
                    y={node.y}
                    width={node.w}
                    height={node.h}
                    rx="14"
                    fill={node.highlight ? config.accentSoft : "#ffffff"}
                    stroke={
                      node.highlight && isActive
                        ? config.accentHex
                        : isActive
                          ? "#191f28"
                          : "#d1d6db"
                    }
                    strokeWidth={node.highlight ? 1.8 : 1.4}
                  />
                  <text
                    x={node.x + 16}
                    y={node.y + 24}
                    fill={node.highlight ? config.accentHex : "#57606a"}
                    fontSize="11"
                    fontWeight="700"
                    fontFamily="ui-monospace,Menlo,monospace"
                  >
                    {node.kicker}
                  </text>
                  {node.badge && (
                    <text
                      x={node.x + node.w - 16}
                      y={node.y + 24}
                      textAnchor="end"
                      fill={config.accentHex}
                      fontSize="11"
                      fontWeight="700"
                      fontFamily="ui-monospace,Menlo,monospace"
                    >
                      {node.badge}
                    </text>
                  )}
                  <text
                    x={node.x + 16}
                    y={node.y + 47}
                    fill="#191f28"
                    fontSize="15"
                    fontWeight="800"
                  >
                    {node.title}
                  </text>
                  {node.lines.map((line, idx) => (
                    <text
                      key={line}
                      x={node.x + 16}
                      y={node.y + 68 + idx * 19}
                      fill="#4e5968"
                      fontSize="12"
                    >
                      {line}
                    </text>
                  ))}
                </g>
              );
            })}
          </svg>
        </div>

        {/* 하단 인스펙터 바 */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--color-line)] bg-white px-5 py-4 sm:px-6">
          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
            >
              {activeFlow.code}
            </span>
            <p className="text-sm font-medium text-[var(--color-fg)]">{activeFlow.desc}</p>
          </div>
          <span className={`font-mono text-xs font-bold ${theme.text}`}>{activeFlow.metric}</span>
        </div>
      </div>
    </div>
  );
}
