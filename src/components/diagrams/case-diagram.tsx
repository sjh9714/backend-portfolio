"use client";

import { useState } from "react";
import { ACCENT_THEMES } from "@/components/accent";
import type { ProjectAccent } from "@/content/types";

interface CaseDiagramProps {
  id: string;
  accent: ProjectAccent;
  caption: string;
}

/**
 * 정적 박스+화살표 SVG를 대체하는 웹 네이티브 인터랙티브 비교 · 구조 컴포넌트.
 * 실제 비례 바 차트와 전/후 전환 토글로 엔지니어링 판단 근거를 직관적으로 보여 준다.
 */
export function CaseDiagram({ id, accent, caption }: CaseDiagramProps) {
  return (
    <figure
      data-case-diagram={id}
      className="overflow-hidden rounded-xl border border-[var(--color-line)] bg-[var(--color-surface)]"
    >
      <div className="p-5 sm:p-7">
        {id === "peer-rollup" && <PeerRollupDiagram accent={accent} />}
        {id === "provider-fanout" && <ProviderFanoutDiagram accent={accent} />}
        {id === "seat-contention" && <SeatContentionDiagram accent={accent} />}
        {id === "shared-counter" && <SharedCounterDiagram accent={accent} />}
        {id === "n-plus-one" && <RoomListDiagram accent={accent} />}
        {id === "persist-order" && <PersistOrderDiagram accent={accent} />}
      </div>
      <figcaption className="border-t border-[var(--color-line)] bg-white px-5 py-3 text-xs text-[var(--color-muted)] sm:px-7">
        {caption}
      </figcaption>
    </figure>
  );
}

/* ── 1. FinMate: 4개 대안 비교 비례 바 차트 ────────────────────────────────── */
const PEER_OPTIONS = [
  {
    id: "raw",
    name: "원장 직접 집계 · DISTINCT",
    p50: 68.3,
    p95: 87.2,
    storage: "추가 0MB",
    status: "기준",
    adopted: false,
    steps: ["ledger_entry 432,000행", "매 요청 기간 스캔 · DISTINCT 정렬", "소득대 4개 평균 산출"],
    note: "지출자 1,800명 + 무거래자 200명(0원) 동일 모집단을 매 요청 원장에서 직접 계산해 지연이 가장 큼.",
  },
  {
    id: "rewrite",
    name: "사람별 선집계 후 그룹 평균",
    p50: 37.0,
    p95: 46.2,
    storage: "추가 0MB",
    status: "쿼리 재작성",
    adopted: false,
    steps: ["ledger_entry 432,000행", "사람별 1차 집계(DISTINCT 제거)", "소득대 4개 평균 산출"],
    note: "정렬 비용은 줄였지만 원장 432,000행을 매 조회마다 훑는 구조는 그대로 남음.",
  },
  {
    id: "index",
    name: "재작성 쿼리 + 커버링 인덱스",
    p50: 9.8,
    p95: 10.0,
    storage: "+25.5MB",
    status: "미채택",
    adopted: false,
    steps: ["커버링 인덱스 25.5MB", "인덱스 전용 스캔", "소득대 4개 평균 산출"],
    note: "응답은 9.8ms까지 줄었지만 인덱스만 25.5MB를 차지해 사전 집계 대비 저장 효율이 크게 떨어짐.",
  },
  {
    id: "rollup",
    name: "사람 × 월 사전 집계 (persona_month)",
    p50: 3.5,
    p95: 4.7,
    storage: "+1.67MB",
    status: "채택",
    adopted: true,
    steps: ["persona_month 1.67MB", "월 조건 조회(전체 재생성 351ms)", "소득대 4개 평균 산출"],
    note: "커버링 인덱스보다 저장 공간은 약 15분의 1(1.67MB)이면서 p50 3.5ms · p95 4.7ms로 가장 빠름. 160회 실패 0 · 평균 일치 검증.",
  },
] as const;

function PeerRollupDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [selected, setSelected] = useState<string>("rollup");
  const current = PEER_OPTIONS.find((o) => o.id === selected) ?? PEER_OPTIONS[3];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
          2026-10-02 동일 모집단 4대안 비교 · 2,000명 · 432,000행 · 각 40회
        </p>
        <span className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}>
          p50 68.3ms → 3.5ms
        </span>
      </div>

      {/* 비례 바 차트 목록 */}
      <div role="tablist" aria-label="또래 비교 조회 대안 선택" className="space-y-2.5">
        {PEER_OPTIONS.map((opt) => {
          const isSelected = opt.id === current.id;
          const pct = Math.max(6, Math.round((opt.p50 / 68.3) * 100));
          return (
            <button
              key={opt.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelected(opt.id)}
              className={`w-full rounded-lg border p-4 text-left transition-colors ${
                isSelected
                  ? "border-emerald-600 bg-white shadow-xs"
                  : "border-[var(--color-line)] bg-white/70 hover:border-[var(--color-line-strong)] hover:bg-white"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-[var(--color-fg)]">{opt.name}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                      opt.adopted
                        ? "bg-emerald-700 text-white"
                        : "bg-[var(--color-surface-alt)] text-[var(--color-secondary)]"
                    }`}
                  >
                    {opt.status}
                  </span>
                </div>
                <div className="flex items-center gap-3 font-mono text-xs">
                  <span className="text-[var(--color-muted)]">{opt.storage}</span>
                  <span className="font-bold text-[var(--color-fg)]">p50 {opt.p50.toFixed(1)}ms</span>
                  <span className="hidden text-[var(--color-muted)] sm:inline">
                    p95 {opt.p95.toFixed(1)}ms
                  </span>
                </div>
              </div>
              <div className="mt-3 h-2.5 w-full overflow-hidden rounded-full bg-[var(--color-surface-alt)]">
                <div
                  className={`h-full rounded-full transition-all duration-300 ${
                    opt.adopted ? theme.barBg : "bg-[#94A3B8]"
                  }`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* 선택된 대안 상세 경로 */}
      <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {current.steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
                  →
                </span>
              )}
              <span
                className={`rounded-lg border px-3 py-1.5 font-mono text-xs font-medium ${
                  current.adopted
                    ? "border-emerald-200 bg-emerald-50 text-emerald-900"
                    : "border-[var(--color-line)] bg-[var(--color-surface)] text-[var(--color-fg)]"
                }`}
              >
                {step}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-secondary)]">{current.note}</p>
      </div>
    </div>
  );
}

/* ── 2. My ETA: 순차 vs 병렬 + 중복 제거 워터폴 토글 ───────────────────────── */
function ProviderFanoutDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [mode, setMode] = useState<"before" | "after">("after");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            경로 후보 3개 · 지하철 구간 4개 · 모의 50ms/호출 주입 구조 비교
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--color-fg)]">
            변경 전후 호출 구조 전환
          </p>
        </div>
        <div
          role="tablist"
          aria-label="접근성 조회 변경 전후 비교"
          className="inline-flex rounded-full border border-[var(--color-line)] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "before"}
            onClick={() => setMode("before")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "before"
                ? "bg-[var(--color-fg)] text-white"
                : "text-[var(--color-secondary)] hover:text-[var(--color-fg)]"
            }`}
          >
            변경 전 · 순차 (3,097ms)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "after"}
            onClick={() => setMode("after")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              mode === "after"
                ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                : "text-[var(--color-secondary)] hover:text-[var(--color-fg)]"
            }`}
          >
            변경 후 · 병렬 (52ms)
          </button>
        </div>
      </div>

      {/* 핵심 지표 3칸 */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">총 외부 호출</p>
          <p className="mt-1 font-mono text-xl font-bold text-[var(--color-fg)]">
            {mode === "before" ? "60회" : "20회"}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">주입 대기 합계</p>
          <p className={`mt-1 font-mono text-xl font-bold ${mode === "after" ? theme.text : "text-[var(--color-fg)]"}`}>
            {mode === "before" ? "3,097ms" : "52ms"}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">지연 · 무응답 처리</p>
          <p className="mt-1 font-mono text-sm font-bold text-[var(--color-fg)]">
            {mode === "before" ? "전체 응답 대기" : "UNKNOWN 격리"}
          </p>
        </div>
      </div>

      {/* 워터폴 시각화 */}
      <div className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
        {mode === "before" ? (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-[var(--color-secondary)]">
              경로 후보 3개 × 4구간 × 5호출이 일렬로 대기 (같은 역을 후보마다 반복 조회)
            </p>
            {[
              { label: "후보 1 (구간 1~4)", offset: 0, width: 33, calls: "20회 · ~1,031ms" },
              { label: "후보 2 (겹치는 역 재조회)", offset: 33, width: 33, calls: "20회 · ~1,031ms" },
              { label: "후보 3 (겹치는 역 재조회)", offset: 66, width: 34, calls: "20회 · ~1,035ms" },
            ].map((row) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--color-fg)]">{row.label}</span>
                  <span className="font-mono text-[var(--color-muted)]">{row.calls}</span>
                </div>
                <div className="relative h-3 w-full rounded-full bg-[var(--color-surface-alt)]">
                  <div
                    className="absolute top-0 h-full rounded-full bg-[#94A3B8]"
                    style={{ left: `${row.offset}%`, width: `${row.width}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            <p className="text-xs font-semibold text-blue-800">
              중복 역 · 정류장 제거(60 → 20회) + asyncio.gather 동시 실행으로 1단계 완료
            </p>
            {[
              { label: "엘리베이터 · 승강기 (고유 역 1회만)", calls: "병렬 1단계 · 52ms" },
              { label: "저상버스 · 실시간 도착 (고유 정류장)", calls: "병렬 1단계 · 52ms" },
              { label: "무응답 외부 API (타임아웃 초과 시)", calls: "해당 항목만 UNKNOWN" },
            ].map((row, idx) => (
              <div key={row.label} className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="font-medium text-[var(--color-fg)]">{row.label}</span>
                  <span className="font-mono text-blue-700">{row.calls}</span>
                </div>
                <div className="h-3 w-full rounded-full bg-[var(--color-surface-alt)]">
                  <div
                    className={`h-full rounded-full ${idx === 2 ? "bg-amber-500" : theme.barBg}`}
                    style={{ width: idx === 2 ? "14%" : "9%" }}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

/* ── 3. Concert Booking: 락 3종 비교 + 멱등/취소 불변식 ────────────────────── */
const LOCK_STRATEGIES = [
  {
    id: "optimistic",
    name: "낙관적 락 (@Version)",
    p50Range: "517~672ms",
    p95: 577,
    steps: ["좌석 버전 읽기", "UPDATE WHERE version = v", "충돌 시 최대 3회 재시도"],
    summary: "충돌을 커밋 시점 버전 검사로 감지해 3회 연속 성공 1건 · oversell 0건. Redis 왕복이 없어 p95가 가장 낮음(577ms).",
  },
  {
    id: "pessimistic",
    name: "비관적 락 (SELECT FOR UPDATE)",
    p50Range: "519~632ms",
    p95: 582,
    steps: ["좌석 행 배타 잠금", "1건 예약 확정 · 나머지 거절", "트랜잭션 커밋 후 잠금 해제"],
    summary: "DB 행 잠금으로 진입을 직렬화해 3회 연속 성공 1건 · oversell 0건. 낙관적 락과 거의 같은 지연(582ms).",
  },
  {
    id: "distributed",
    name: "Redis 분산 락 (Redisson)",
    p50Range: "732~889ms",
    p95: 764,
    steps: ["Redis 좌석 키 선점", "DB 예약 트랜잭션 실행", "잠금 해제"],
    summary: "DB 도달 전에 Redis에서 차단해 3회 연속 성공 1건 · oversell 0건. Redis 왕복 비용만큼 p95가 높음(764ms).",
  },
] as const;

function SeatContentionDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [selected, setSelected] = useState<string>("optimistic");
  const active = LOCK_STRATEGIES.find((s) => s.id === selected) ?? LOCK_STRATEGIES[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            동일 좌석 1개 · 100 VU 동시 요청 · 컨테이너 자원 제한 3회 반복
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--color-fg)]">
            락 전략 3종 차단 지점 및 p95 비교
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}>
          3전략 모두 oversell 0건
        </span>
      </div>

      <div role="tablist" aria-label="락 전략 선택" className="grid gap-2.5 sm:grid-cols-3">
        {LOCK_STRATEGIES.map((s) => {
          const isSelected = s.id === active.id;
          const pct = Math.round((s.p95 / 764) * 100);
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setSelected(s.id)}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                isSelected
                  ? "border-indigo-600 bg-white shadow-xs"
                  : "border-[var(--color-line)] bg-white/70 hover:bg-white"
              }`}
            >
              <p className="text-xs font-semibold text-[var(--color-secondary)]">{s.name}</p>
              <p className="mt-1.5 font-mono text-xl font-bold text-[var(--color-fg)]">{s.p95}ms</p>
              <p className="font-mono text-[11px] text-[var(--color-muted)]">3회 범위 {s.p50Range}</p>
              <div className="mt-3 h-2 w-full rounded-full bg-[var(--color-surface-alt)]">
                <div
                  className={`h-full rounded-full ${isSelected ? theme.barBg : "bg-[#94A3B8]"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-center gap-2">
          {active.steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
                  →
                </span>
              )}
              <span className="rounded-lg border border-indigo-200 bg-indigo-50 px-3 py-1.5 font-mono text-xs font-medium text-indigo-900">
                {step}
              </span>
            </div>
          ))}
        </div>
        <p className="mt-3 text-sm leading-relaxed text-[var(--color-secondary)]">{active.summary}</p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {[
          { label: "동일 좌석 100 VU", value: "성공 1 · 실패 99 · oversell 0" },
          { label: "멱등 키 재시도 100건", value: "동일 결과 100 · 중복 0" },
          { label: "취소 이벤트 재전달 50개", value: "남의 좌석 오해제 50 → 0" },
        ].map((item) => (
          <div key={item.label} className="rounded-xl border border-[var(--color-line)] bg-white px-4 py-3">
            <p className="text-[11px] font-medium text-[var(--color-muted)]">{item.label}</p>
            <p className="mt-1 font-mono text-xs font-semibold text-[var(--color-fg)]">{item.value}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ── 4. Concert Booking: 잔여석 카운터 경합 제거 ──────────────────────────── */
const COUNTER_MODES = [
  { name: "낙관적 락 + 잔여석 카운터", success: "42~44 / 50건", p95: 1476, adopted: false },
  { name: "분산 락 + 회차 행 + 카운터", success: "50 / 50건", p95: 634, adopted: false },
  { name: "회차 행 잠금 + 카운터", success: "50 / 50건", p95: 427, adopted: false },
  { name: "좌석 행만 잠금 (카운터 갱신 제거)", success: "50 / 50건", p95: 346, adopted: true },
] as const;

function SharedCounterDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [view, setView] = useState<"before" | "after">("after");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            서로 다른 좌석 50개 · 50 VU 동시 예매 · 3회 반복
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--color-fg)]">
            공유 잔여석 카운터 병목 제거 전후 비교
          </p>
        </div>

        <div
          role="tablist"
          aria-label="잔여석 카운터 변경 전후 비교"
          className="inline-flex rounded-full border border-[var(--color-line)] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={view === "before"}
            onClick={() => setView("before")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              view === "before"
                ? "bg-[var(--color-fg)] text-white"
                : "text-[var(--color-secondary)]"
            }`}
          >
            변경 전 · 카운터 1줄 경합
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={view === "after"}
            onClick={() => setView("after")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              view === "after"
                ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                : "text-[var(--color-secondary)]"
            }`}
          >
            변경 후 · 좌석 행만 잠금
          </button>
        </div>
      </div>

      {/* 구조 차이 카드 */}
      <div className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
        {view === "before" ? (
          <div className="grid items-center gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[var(--color-surface)] p-3.5">
              <p className="font-mono text-xs font-semibold text-[var(--color-fg)]">
                좌석 A1 · A2 · … · A50
              </p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">서로 다른 좌석 50개 요청</p>
            </div>
            <div className="rounded-xl border border-rose-200 bg-rose-50 p-3.5">
              <p className="font-mono text-xs font-bold text-rose-800">
                schedule.remaining_count (1행)
              </p>
              <p className="mt-1 text-xs text-rose-700">50개 트랜잭션이 한 줄에 수렴 · 버전 충돌</p>
            </div>
            <div className="rounded-xl bg-[var(--color-surface)] p-3.5">
              <p className="font-mono text-sm font-bold text-rose-700">42~44건 성공 · 1,476ms</p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">6~8건 실패 · 재시도 지연 급증</p>
            </div>
          </div>
        ) : (
          <div className="grid items-center gap-4 sm:grid-cols-3">
            <div className="rounded-xl bg-[var(--color-surface)] p-3.5">
              <p className="font-mono text-xs font-semibold text-[var(--color-fg)]">
                좌석 A1 · A2 · … · A50
              </p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">서로 다른 좌석 50개 요청</p>
            </div>
            <div className="rounded-xl border border-indigo-200 bg-indigo-50 p-3.5">
              <p className="font-mono text-xs font-bold text-indigo-800">
                각 좌석 행만 개별 잠금
              </p>
              <p className="mt-1 text-xs text-indigo-700">회차 행은 공유 읽기만 · 카운터 갱신 제거</p>
            </div>
            <div className="rounded-xl bg-[var(--color-surface)] p-3.5">
              <p className="font-mono text-sm font-bold text-indigo-700">50건 성공 · 346ms</p>
              <p className="mt-1 text-xs text-[var(--color-muted)]">실패 0건 · 경합 원인 자체 제거</p>
            </div>
          </div>
        )}
      </div>

      {/* 4방식 p95 비례 바 */}
      <div className="space-y-2.5 rounded-2xl border border-[var(--color-line)] bg-white p-5">
        {COUNTER_MODES.map((m) => {
          const pct = Math.max(10, Math.round((m.p95 / 1476) * 100));
          return (
            <div key={m.name} className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className={m.adopted ? "font-bold text-indigo-800" : "text-[var(--color-secondary)]"}>
                  {m.name}
                </span>
                <span className="font-mono font-semibold text-[var(--color-fg)]">
                  {m.success} · p95 {m.p95.toLocaleString()}ms
                </span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-[var(--color-surface-alt)]">
                <div
                  className={`h-full rounded-full ${m.adopted ? theme.barBg : "bg-[#94A3B8]"}`}
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ── 5. Realtime Chat: 채팅방 목록 조회 10,000행 → 100행 ──────────────────── */
function RoomListDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [phase, setPhase] = useState<"before" | "after">("after");

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            방 50개 · 방마다 200명 · 2026-12-01 같은 컨테이너 3회 비교
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--color-fg)]">
            JOIN FETCH 중복 조회 vs 필요한 값만 분리 조회
          </p>
        </div>

        <div
          role="tablist"
          aria-label="채팅방 목록 조회 변경 전후"
          className="inline-flex rounded-full border border-[var(--color-line)] bg-white p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={phase === "before"}
            onClick={() => setPhase("before")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              phase === "before" ? "bg-[var(--color-fg)] text-white" : "text-[var(--color-secondary)]"
            }`}
          >
            2월 코드 (10,000행)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={phase === "after"}
            onClick={() => setPhase("after")}
            className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              phase === "after" ? `${theme.tabActiveBg} ${theme.tabActiveText}` : "text-[var(--color-secondary)]"
            }`}
          >
            현재 코드 (100행)
          </button>
        </div>
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">DB 반환 행 수</p>
          <p className={`mt-1 font-mono text-xl font-bold ${phase === "after" ? theme.text : "text-[var(--color-fg)]"}`}>
            {phase === "before" ? "10,000행" : "100행"}
          </p>
          <p className="mt-1 text-[11px] text-[var(--color-muted)]">
            {phase === "before" ? "방 50 × 멤버 200명" : "방 50 + 최근 메시지 50"}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">첫 조회 중앙값</p>
          <p className={`mt-1 font-mono text-xl font-bold ${phase === "after" ? theme.text : "text-[var(--color-fg)]"}`}>
            {phase === "before" ? "48.3ms" : "13.5ms"}
          </p>
          <p className="mt-1 text-[11px] text-[var(--color-muted)]">
            {phase === "before" ? "SQL 1문 (JOIN FETCH)" : "SQL 2문 (방 개수 무관)"}
          </p>
        </div>
        <div className="rounded-2xl border border-[var(--color-line)] bg-white p-4">
          <p className="text-xs text-[var(--color-muted)]">두 번째 조회</p>
          <p className="mt-1 font-mono text-xl font-bold text-[var(--color-fg)]">
            {phase === "before" ? "1문 · 49.4ms" : "DB 0문 · 8.1ms"}
          </p>
          <p className="mt-1 text-[11px] text-[var(--color-muted)]">
            {phase === "before" ? "매번 DB 재조회" : "Redis Cache Aside (선택 무효화)"}
          </p>
        </div>
      </div>

      {/* 행 수 비례 바 */}
      <div className="space-y-3 rounded-2xl border border-[var(--color-line)] bg-white p-5">
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="text-[var(--color-secondary)]">2월 코드 (JOIN FETCH 멤버 전원)</span>
            <span className="font-mono font-semibold text-[var(--color-fg)]">10,000행 · 48.3ms</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[var(--color-surface-alt)]">
            <div className="h-full w-full rounded-full bg-[#94A3B8]" />
          </div>
        </div>
        <div className="space-y-1">
          <div className="flex justify-between text-xs">
            <span className="font-bold text-teal-800">현재 코드 (DTO 프로젝션 + roomIds IN 배치)</span>
            <span className="font-mono font-semibold text-teal-800">100행 · 13.5ms</span>
          </div>
          <div className="h-2.5 w-full rounded-full bg-[var(--color-surface-alt)]">
            <div className={`h-full rounded-full ${theme.barBg}`} style={{ width: "3%" }} />
          </div>
        </div>
      </div>
    </div>
  );
}

/* ── 6. Realtime Chat: 저장 후 전달 · 다중 서버 · 재연결 3시나리오 ────────── */
const CHAT_SCENARIOS = [
  {
    id: "persist",
    tab: "1. 저장 후 전달",
    badge: "유령 메시지 50 → 0건",
    steps: ["Kafka 방 파티션 수신", "단일 컨슈머 PostgreSQL 커밋", "DB ID 포함 Redis 발행", "구독자 화면 전달 완료"],
    before: "수정 전: 저장 실패 50건이 받는 사람 9명 화면에 전부 노출(450건)",
    after: "수정 후: 3회 연속 0건, 커밋 성공한 메시지만 화면에 전달",
  },
  {
    id: "fanout",
    tab: "2. 다중 서버 전달",
    badge: "4,900 / 4,900건",
    steps: ["서버 2대(50명 분산 접속)", "Kafka 방 단위 순서 직렬화", "Redis Pub/Sub 전 노드 전파", "4,900건 도착 검증"],
    before: "교차 노드 fan-out · 순서 뒤바뀜 · 중복 전달 위험",
    after: "3회 반복 모두 기대 4,900건 도착 · 누락 0 · 중복 0 · 순서 어긋남 0",
  },
  {
    id: "reconnect",
    tab: "3. 재연결 보충",
    badge: "누락 398~400 → 0건",
    steps: ["5초 단절 후 재접속", "실시간 구독 먼저 복구", "마지막 수신 ID 이후 조회", "중복 10건 ID로 제거"],
    before: "실시간만 수신 시 1,200건 중 398~400건 누락",
    after: "보충 조회 병합 후 3회 연속 누락 0건",
  },
] as const;

function PersistOrderDiagram({ accent }: { accent: ProjectAccent }) {
  const theme = ACCENT_THEMES[accent];
  const [tab, setTab] = useState<string>("persist");
  const current = CHAT_SCENARIOS.find((s) => s.id === tab) ?? CHAT_SCENARIOS[0];

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="font-mono text-xs font-semibold text-[var(--color-muted)]">
            2026-12-01 서버 2대 · 자원 제한 Docker 스택 3회 반복 검증
          </p>
          <p className="mt-1 text-sm font-bold text-[var(--color-fg)]">
            메시지 생명주기 3가지 시나리오
          </p>
        </div>
        <span className={`rounded-full px-3 py-1 font-mono text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}>
          {current.badge}
        </span>
      </div>

      <div role="tablist" aria-label="채팅 시나리오 선택" className="flex flex-wrap gap-2">
        {CHAT_SCENARIOS.map((s) => {
          const isSelected = s.id === current.id;
          return (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={isSelected}
              onClick={() => setTab(s.id)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                isSelected
                  ? `${theme.tabActiveBg} ${theme.tabActiveText}`
                  : "border border-[var(--color-line)] bg-white text-[var(--color-secondary)] hover:text-[var(--color-fg)]"
              }`}
            >
              {s.tab}
            </button>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[var(--color-line)] bg-white p-5">
        <div className="flex flex-wrap items-center gap-2">
          {current.steps.map((step, i) => (
            <div key={step} className="flex items-center gap-2">
              {i > 0 && (
                <span aria-hidden="true" className="text-xs text-[var(--color-muted)]">
                  →
                </span>
              )}
              <span className="rounded-lg border border-teal-200 bg-teal-50 px-3 py-1.5 font-mono text-xs font-medium text-teal-900">
                {step}
              </span>
            </div>
          ))}
        </div>

        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-[var(--color-surface)] p-3.5">
            <p className="text-[11px] font-semibold text-[var(--color-muted)]">문제 상태</p>
            <p className="mt-1 text-xs leading-relaxed text-[var(--color-secondary)]">{current.before}</p>
          </div>
          <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3.5">
            <p className="text-[11px] font-semibold text-teal-800">검증 결과</p>
            <p className="mt-1 text-xs font-medium leading-relaxed text-teal-950">{current.after}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
