import type { CaseStudy } from "./types";

const CONCERT_SHA = "17867c570201b11bc40b94d90d973935debda60d";
const CONCERT_HOT_SEAT_EVIDENCE = `https://github.com/sjh9714/concert-booking/blob/${CONCERT_SHA}/docs/evidence/2026-11-30-hot-seat/summary.json`;
const CONCERT_COUNTER_EVIDENCE = `https://github.com/sjh9714/concert-booking/blob/${CONCERT_SHA}/docs/evidence/2026-11-30-counter-row/summary.json`;
const CONCERT_RETRY_EVIDENCE = `https://github.com/sjh9714/concert-booking/blob/${CONCERT_SHA}/docs/evidence/2026-11-30-retry/summary.json`;
const CONCERT_CANCEL_EVIDENCE = `https://github.com/sjh9714/concert-booking/blob/${CONCERT_SHA}/docs/evidence/2026-11-30-cancel-replay/summary.json`;

const CHAT_ROOMLIST_EVIDENCE =
  "https://github.com/sjh9714/realtime-chat/blob/957f594d8326969ca4691b9a4193f21b3025692e/docs/evidence/2026-12-01-room-list/summary.json";
const CHAT_ROOMLIST_TEST =
  "https://github.com/sjh9714/realtime-chat/blob/957f594d8326969ca4691b9a4193f21b3025692e/src/test/java/com/realtime/chat/ChatRoomListQueryCountIntegrationTest.java";
const CHAT_SCHEMA =
  "https://github.com/sjh9714/realtime-chat/blob/6d69705e8e621e222d458efa64473ddeb5a445a0/src/main/resources/db/migration/V1__create_initial_schema.sql";
const CHAT_REST_EVIDENCE =
  "https://github.com/sjh9714/realtime-chat/blob/2eb243985978dc73c02a25b0a408cb177f9c7fd0/docs/evidence/REST_ROOMLIST_REPEAT3_2026-08-06.md";

const FINMATE_SHA = "7a7ef49db77a86532a3017e30427ed888f9e71a5";
const FINMATE_PERF = `https://github.com/gaga-studio/finmate-api/blob/${FINMATE_SHA}/docs/PERF_RESULT.md`;
const FINMATE_SAMPLES = `https://github.com/gaga-studio/finmate-api/blob/${FINMATE_SHA}/docs/evidence/2026-10-02/peer-comparison/samples.csv`;

const ETA_PERF =
  "https://github.com/tech4good-2026/eta/blob/050674f665a44d8647502e2f257363864acc33d6/docs/PERF_RESULT.md";
const ETA_ACCESSIBILITY =
  "https://github.com/tech4good-2026/eta/blob/050674f665a44d8647502e2f257363864acc33d6/backend/app/providers/accessibility.py";

const CHAT_SHA = "f68fe5ddd03fa12910f8de6be32a6d5144f0cc0d";
const CHAT_E2E = `https://github.com/sjh9714/realtime-chat/blob/${CHAT_SHA}/web/e2e/chat-flow.spec.ts`;
const CHAT_1201_SHA = "957f594d8326969ca4691b9a4193f21b3025692e";
const CHAT_PERSIST_EVIDENCE = `https://github.com/sjh9714/realtime-chat/blob/${CHAT_1201_SHA}/docs/evidence/2026-12-01-persist-order/summary.json`;
const CHAT_FANOUT_EVIDENCE = `https://github.com/sjh9714/realtime-chat/blob/${CHAT_1201_SHA}/docs/evidence/2026-12-01-fanout/summary.json`;
const CHAT_RECONNECT_EVIDENCE = `https://github.com/sjh9714/realtime-chat/blob/${CHAT_1201_SHA}/docs/evidence/2026-12-01-reconnect/summary.json`;

export const caseStudies: CaseStudy[] = [
  {
    id: "seat-contention",
    projectSlug: "concert-booking",
    domain: "좌석 예약 · 동시성 제어",
    title: "동시 예매 중복 판매를 막는 락 3종 비교 (3회 연속 oversell 0건)",
    figure: {
      src: "/diagrams/cs-seat-contention.svg",
      alt: "동일 좌석 경합 시 비관적 락 · 낙관적 락 · Redis 분산 락의 차단 지점과 3회 반복 측정 p95 중앙값 비교",
      caption: "전략별 차단 지점: 락 대기 / 커밋 시점 버전 검사 / Redis 분산 잠금",
    },
    cause: [
      "좌석 조회와 예약 기록이 원자적으로 묶이지 않으면 두 요청이 같은 '잔여 있음'을 읽고 **둘 다 예약을 기록**",
      "이 실패는 예외를 남기지 않고 정상 응답으로 끝나 **로그만으로 탐지 불가**",
      "통념만으로는 이 도메인에서 **비관적 · 낙관적 · 분산 락 중 어느 쪽이 유리한지** 근거 부족",
    ],
    approach: [
      "비관적 · 낙관적 · Redis 분산 락을 **전략 패턴으로 구현**하고 설정 플래그로 교체",
      "앱 · DB · Kafka를 각 CPU 2개 · 2GB로 제한한 Docker 스택에서 **100 VU 동일 좌석 시나리오를 3회 반복**",
      "매 실행 전 좌석 · Redis 재고 · 대기열을 초기화하고 종료 후 예약 건수와 실제 좌석 상태 대조",
    ],
    result: [
      "세 전략 모두 **3회 연속 성공 1건 · 실패 99건 · oversell 0건**으로 중복 판매 차단 확인",
      "예약 요청 p95 중앙값은 **낙관 577ms · 비관 582ms · 분산 764ms**로 Redis 왕복이 붙는 분산 락이 가장 느림",
      "같은 조건에서 **멱등 키 재시도 100건 중복 0건**, 옛 취소 이벤트 **오해제 좌석 50개 → 0개**까지 함께 검증",
    ],
    metrics: [
      {
        label: "동일 좌석 100 VU oversell",
        after: "0건",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_HOT_SEAT_EVIDENCE },
        condition: "컨테이너 자원 제한 · 3전략 모두 3회 연속 성공 1건 · 실패 99건",
      },
      {
        label: "예약 요청 p95 중앙값 (낙관 / 비관 / 분산)",
        after: "577 / 582 / 764ms",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_HOT_SEAT_EVIDENCE },
        condition: "100 VU · 동일 좌석 1개 · 3회 범위 517~672 / 519~632 / 732~889ms",
      },
      {
        label: "같은 멱등 키 재시도 100건 중복",
        after: "0건",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_RETRY_EVIDENCE },
        condition: "사용자 50명 예매 · 결제 100건 재시도 모두 처음과 같은 결과 반환",
      },
      {
        label: "옛 취소 이벤트 재처리 오해제 좌석",
        before: "50개",
        after: "0개",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_CANCEL_EVIDENCE },
        condition: "좌석 소유권 검사 적용 · Kafka 20초 중단 중 취소 50건도 Outbox로 반환",
      },
    ],
  },

  {
    id: "shared-counter",
    projectSlug: "concert-booking",
    domain: "좌석 예약 · 잔여석 카운터 경합 제거",
    title: "잔여석 카운터 경합을 좌석 잠금으로 제거 (1,476ms → 346ms)",
    figure: {
      src: "/diagrams/cs-shared-counter.svg",
      alt: "공유 잔여석 카운터 단일 행 경합 구조와 좌석 행만 잠그는 구조의 3회 반복 측정 비교",
      caption: "변경 전후 비교: 공유 잔여석 카운터 1줄의 경합을 좌석 단위 잠금으로 제거",
    },
    cause: [
      "좌석이 서로 달라 충돌이 없어야 하는데 낙관적 락은 **50건 중 42~44건만 성공**하고 p95도 **1,476ms**까지 상승",
      "원인은 좌석 행이 아니라 모든 예약이 함께 줄이는 **잔여석 카운터 단일 행**",
      "서로 다른 좌석을 사도 카운터 한 줄을 같이 고치게 되어 버전 충돌과 재시도가 몰림",
    ],
    approach: [
      "50 VU가 서로 다른 좌석 50개를 예매하는 시나리오에서 **카운터 갱신 3종과 좌석 단위 잠금을 3회 비교**",
      "낙관적 락이 재시도 한도를 소진하면 **500 오류를 내던 버그를 409 충돌 응답으로 수정**",
      "예약 트랜잭션에서 **공유 잔여석 카운터 갱신을 제거**하고 각 좌석 행만 잠그도록 구조 변경",
    ],
    result: [
      "서로 다른 좌석 50건 예약이 **42~44건 성공에서 50건 성공으로 회복**해 경합 원인 제거 확인",
      "예약 요청 p95 중앙값이 **낙관 1,476ms → 비관 427ms → 좌석 단위 잠금 346ms**까지 단축",
      "낙관적 락의 실패율과 지연은 retry 한도와 공유 카운터 모델에 달린 비용임을 3회 반복으로 확인",
    ],
    metrics: [
      {
        label: "서로 다른 좌석 50건 성공 (낙관 → 좌석 잠금)",
        before: "42~44건",
        after: "50건",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_COUNTER_EVIDENCE },
        condition: "50 VU · 서로 다른 좌석 50개 · 컨테이너 자원 제한 · 3회 반복",
      },
      {
        label: "예약 요청 p95 중앙값 (낙관 → 좌석 잠금)",
        before: "1,476ms",
        after: "346ms",
        evidence: "measured",
        source: { label: "2026-11-30 재측정 · 3회 반복", href: CONCERT_COUNTER_EVIDENCE },
        condition: "3회 범위 낙관 1,245~1,675ms → 좌석 잠금 224~412ms (비관 427ms · 분산 634ms)",
      },
    ],
  },

  {
    id: "n-plus-one",
    projectSlug: "realtime-chat",
    domain: "채팅방 목록 조회 · 쿼리와 인덱스",
    title: "채팅방 목록의 멤버 전원 읽기를 줄여 10,000행 → 100행",
    figure: {
      src: "/diagrams/cs-room-list.svg",
      alt: "방 수와 인원 수의 곱으로 읽던 2월 코드와 방 수에만 비례해 읽는 현재 코드 비교",
      caption: "변경 전후 비교: 방 수 × 인원 수로 늘던 읽기를 방 수에만 비례하게 축소",
    },
    cause: [
      "목록에 필요한 값은 방 이름 · 인원 수 · 읽지 않은 수 정도인데 초기 코드는 **방과 멤버 전원을 JOIN FETCH로 한꺼번에 조회**",
      "SQL은 1회였지만 읽는 양이 방 수 × 인원 수로 늘어 **방 50개 · 200명 기준 한 번 조회에 10,000행**",
      "예전 문서에는 N+1 문제로 적었으나 실제 커밋을 PostgreSQL에서 다시 세어 보니 **쿼리 횟수가 아니라 반환 행 수 문제**",
    ],
    approach: [
      "목록에 필요한 6개 값만 **JPQL DTO 프로젝션**으로 읽고 최근 메시지는 **roomIds IN 배치 조회**로 분리(핵심 쿼리 4개 EXPLAIN ANALYZE 기반 인덱스 5개 설계)",
      "재측정 중 **1:1 방 상대 닉네임 조회가 그룹 방에서도 멤버 전원을 읽던 버그**를 찾아 1:1 방 전용으로 수정",
      "Redis Cache Aside(TTL 5분)에서 메시지 수신 · 읽음 시 **영향받는 사용자 키만 커밋 이후 선택 무효화**",
    ],
    result: [
      "방 50개 · 방마다 200명 기준 DB 반환 행 **10,000행 → 100행**, 첫 조회 응답 **48.3ms → 13.5ms** (3회 반복)",
      "SQL은 1회 → 2회로 늘었지만 **방이 10개든 50개든 2회로 고정**되며 통합 테스트로 회귀 방지",
      "같은 사용자의 **두 번째 조회는 Redis 캐시가 받아 DB 조회 0회**",
    ],
    metrics: [
      {
        label: "한 번 조회에 DB가 돌려준 행 (방 50개 · 200명)",
        before: "10,000행",
        after: "100행",
        evidence: "measured",
        source: { label: "2026-12-01 재측정 · 3회 반복", href: CHAT_ROOMLIST_EVIDENCE },
        condition: "2월 커밋(787781c)과 현재 커밋을 같은 컨테이너 조건에서 pg_stat_statements로 집계",
      },
      {
        label: "응답 시간 중앙값 (같은 조건 · 첫 조회)",
        before: "48.3ms",
        after: "13.5ms",
        evidence: "measured",
        source: { label: "2026-12-01 재측정 · 3회 반복", href: CHAT_ROOMLIST_EVIDENCE },
        condition: "사용자 10명의 중앙값 · 부하를 거는 쪽과 서버가 같은 노트북",
      },
      {
        label: "목록 조회 SQL 문 수 (방 10개 · 50개)",
        before: "1회",
        after: "2회",
        evidence: "verified",
        source: { label: "ChatRoomListQueryCountIntegrationTest", href: CHAT_ROOMLIST_TEST },
        condition: "방 개수와 무관하게 같은 수 · 1:1 방이 있으면 상대 닉네임 조회 1회 추가",
      },
      {
        label: "조회 부하 RPS / p95 (3회 반복)",
        after: "1,806~1,940 / 129~133ms",
        evidence: "measured",
        source: { label: "재측정 근거 · 3회 반복 (커밋 9663f58)", href: CHAT_REST_EVIDENCE },
        condition: "2026-08-06 재측정 · 위 행 수 측정과 다른 실행이라 비교 대상이 아님",
      },
      {
        label: "HTTP 실패 (3회 합계 398,256 요청)",
        after: "0건",
        evidence: "measured",
        source: { label: "재측정 근거 · 3회 반복 (커밋 9663f58)", href: CHAT_REST_EVIDENCE },
        condition: "checks 100% 통과 · threshold p(95)<500ms · 실패율<1% 충족",
      },
      {
        label: "설계한 인덱스",
        after: "5개",
        evidence: "verified",
        source: { label: "V1__create_initial_schema.sql", href: CHAT_SCHEMA },
        condition: "커버되는 단일 인덱스 3개는 근거를 적고 미추가",
      },
    ],
  },

  {
    id: "persist-order",
    projectSlug: "realtime-chat",
    domain: "실시간 채팅 · 메시지 생명주기",
    title: "저장 뒤 전달로 바꿔 유령 메시지 · 누락 · 중복 0건",
    figure: {
      src: "/diagrams/cs-persist-order.svg",
      alt: "저장 전 브로드캐스트하던 구조와 DB 커밋 완료 뒤 브로드캐스트하는 구조 비교",
      caption: "메시지 생명주기: 따로 처리하기 vs DB 저장 완료 후 내보내기",
    },
    cause: [
      "브로드캐스트 컨슈머와 저장 컨슈머가 같은 Kafka 이벤트를 각자 처리해 **완료 순서가 보장되지 않음**",
      "브로드캐스트가 먼저 끝나면 상대는 **DB에 아직 없는 메시지**를 화면에서 보게 됨",
      "직후 저장이 실패하면 새로고침 · 재접속에서 **화면에 떴던 메시지가 사라지는 사고** 발생",
    ],
    approach: [
      "두 컨슈머를 하나로 합쳐 **DB 커밋이 끝난 뒤에만 발급된 message id와 함께 브로드캐스트**",
      "**ACCEPTED('전송됨')와 PERSISTED('전달 완료') 상태를 분리**해 화면이 둘을 구분 표시",
      "Redis 발행 실패 시 Kafka ACK를 보류하고 재전달에서 기존 DB 행 기준 fan-out만 재시도",
    ],
    result: [
      "저장 실패 50건이 수정 전에는 다른 사람 화면에 모두 보였지만(전달 450건), **수정 후 3회 연속 0건**",
      "서버 2대 · 50명에게 100건을 보낸 3회 반복에서 **기대 4,900건 전부 도착 (누락 · 중복 · 순서 오류 0건)**",
      "5초씩 끊겼다 붙은 10명이 **1,200건 중 놓친 398~400건을 보충 조회로 모두 복구**, 장애 주입 교차 노드 e2e 통과",
    ],
    metrics: [
      {
        label: "저장 실패 50건 화면 노출 (전 → 후)",
        before: "50건 (전달 450건)",
        after: "0건",
        evidence: "measured",
        source: { label: "2026-12-01 재측정 · 3회 반복", href: CHAT_PERSIST_EVIDENCE },
        condition: "수정 전(ec3429c)과 현재 코드를 같은 컨테이너 제한 조건에서 비교",
      },
      {
        label: "다중 서버 전달 (50명 · 2대 · 3회)",
        after: "기대 4,900건 전부 도착",
        evidence: "measured",
        source: { label: "2026-12-01 재측정 · 3회 반복", href: CHAT_FANOUT_EVIDENCE },
        condition: "누락 0건 · 중복 0건 · 순서 어긋남 0건 · 컨테이너 자원 제한 로컬 반복",
      },
      {
        label: "재연결 보충 (5초 끊김 · 10명)",
        before: "1,200건 중 398~400건 누락",
        after: "0건",
        evidence: "measured",
        source: { label: "2026-12-01 재측정 · 3회 반복", href: CHAT_RECONNECT_EVIDENCE },
        condition: "마지막 수신 ID 이후 보충 조회 · 3회 연속 누락 0건",
      },
      {
        label: "장애 주입 교차 노드 e2e",
        after: "저장 1건 · 전달 정확히 한 번",
        evidence: "verified",
        source: { label: "chat-flow.spec.ts", href: CHAT_E2E },
        condition: "DB 저장 실패와 Redis 발행 실패 주입 · MessagePersistenceConsumer 단일 컨슈머 검증",
      },
    ],
  },

  {
    id: "peer-rollup",
    projectSlug: "finmate",
    domain: "청년 금융 · 인구 집계",
    title: "또래 비교 원장 집계를 사전 집계로 바꿔 p50 68.3ms → 3.5ms",
    figure: {
      src: "/diagrams/cs-peer-rollup.svg",
      alt: "432,000행 원장 직접 집계(p50 68.3ms)와 1.67MB 사람 × 월 사전 집계(p50 3.5ms) 비교",
      caption: "또래 비교 대안 비교: 요청마다 원장 직접 집계 vs 사람 × 월 사전 집계",
    },
    cause: [
      "또래 비교는 2,000명(지출자 1,800명 + 무거래자 200명)의 **6개월 원장 432,000행을 매 요청 소득대 4개별로 다시 집계**",
      "원장 직접 집계(DISTINCT)는 매 조회마다 정렬 · 집계 비용이 쌓여 **p50 68.3ms · p95 87.2ms**까지 지연",
      "과거 2026-08-07 측정에는 정렬 누락과 모집단 불일치가 있어 **동일한 평균 정의 아래 재비교 필요**",
    ],
    approach: [
      "결정적 시드 2,000명 · 432,000행에서 **무거래자 200명을 0원으로 포함한 동일 모집단**으로 대안 네 가지를 각 40회 비교",
      "사람별 선집계 쿼리 재작성(**p50 37.0ms**)과 커버링 인덱스(**25.5MB · p50 9.8ms**)를 같은 조건으로 측정해 저장 대비 효과 대조",
      "가장 작고 빠른 **사람 × 월 사전 집계(1.67MB · 전체 재생성 351ms)**를 채택하고 160회 응답의 인원수 · 원 단위 평균 일치 검증",
    ],
    result: [
      "또래 비교 JDBC 응답 **p50 68.3ms → 3.5ms · p95 87.2ms → 4.7ms** (실패 0/160 · 동일 모집단 검증)",
      "커버링 인덱스(25.5MB · p50 9.8ms)보다 **저장 공간은 약 15분의 1(1.67MB)**이면서 응답은 더 빠른 선택 근거 확보",
      "배치 적재 읽기 중심 전제와 실시간 거래 반영 시 트랜잭션 갱신 한계를 문서에 명시하고 원표본 CSV · 해시 보존",
    ],
    metrics: [
      {
        label: "또래 비교 p50 (원장 직접 → 사전 집계)",
        before: "68.3ms",
        after: "3.5ms",
        evidence: "measured",
        source: { label: "PERF_RESULT.md (2026-10-02)", href: FINMATE_PERF },
        condition: "Testcontainers PostgreSQL 16.15 · 2,000명 432,000행 · 각 40회 · 단일 클라이언트",
      },
      {
        label: "또래 비교 p95 (원장 직접 → 사전 집계)",
        before: "87.2ms",
        after: "4.7ms",
        evidence: "measured",
        source: { label: "원표본 samples.csv (160회)", href: FINMATE_SAMPLES },
        condition: "정렬 nearest-rank · 4개 대안 인원수 · 평균 일치 · 실패 0/160",
      },
      {
        label: "커버링 인덱스 대안 (미채택)",
        before: "25.5MB · 9.8ms",
        after: "1.67MB · 3.5ms",
        evidence: "measured",
        source: { label: "PERF_RESULT.md (2026-10-02)", href: FINMATE_PERF },
        condition: "재작성 쿼리 + 커버링 인덱스 대비 사전 집계 테이블 · 인덱스 합계 크기 비교",
      },
      {
        label: "사전 집계 전체 재생성",
        after: "351ms",
        evidence: "measured",
        source: { label: "PERF_RESULT.md (2026-10-02)", href: FINMATE_PERF },
        condition: "로컬 단일 관측 · 원장 432,000행 전체 재집계",
      },
    ],
  },

  {
    id: "provider-fanout",
    projectSlug: "eta",
    domain: "교통약자 경로 안내 · 외부 API 통합",
    title: "구간마다 차례로 묻던 외부 호출을 병렬화해 3,097ms → 52ms",
    figure: {
      src: "/diagrams/cs-provider-fanout.svg",
      alt: "구간별 순차 호출과 병렬화 · 중복 역 제거 후 호출 타임라인 비교",
      caption: "접근성 정보 조회: 차례로 기다리기 vs 중복 제거 후 병렬 호출",
    },
    cause: [
      "경로 하나에 접근성 정보를 붙이려면 구간마다 **엘리베이터 · 저상버스 · 실시간 도착을 외부에 조회**",
      "서로 독립적인 구간을 차례로 기다려 응답 시간이 호출들의 합이 됨 (**저장소 내 asyncio.gather 0건**)",
      "경로 후보가 여러 개면 **같은 역을 후보마다 다시 물어 호출이 배로 증가**",
    ],
    approach: [
      "구간별 호출과 구간 안 독립 호출(승 · 하차역 엘리베이터 · 실시간 도착)을 **asyncio.gather로 병렬화**",
      "같은 역 · 정류장이 여러 후보에 겹치면 **한 번만 묻고 결과를 공유**하도록 중복 제거",
      "provider마다 시간 한도를 두고 초과 시 전체 실패 대신 해당 항목만 **확인 안 됨(UNKNOWN)**으로 격리",
    ],
    result: [
      "대기가 구간 수와 무관해짐 (구간 1개 258ms, 4개 1,031ms이던 것이 **둘 다 52ms**)",
      "경로 후보 3개 기준 **외부 호출 60회 → 20회, 모의 대기 3,097ms → 52ms**",
      "응답하지 않는 외부를 넣어도 전체 응답이 붙들리지 않고 **확인 안 됨**으로 내려가는 동작을 테스트로 고정",
    ],
    metrics: [
      {
        label: "대기 (지하철 구간 4 · 경로 후보 3)",
        before: "3,097ms",
        after: "52ms",
        evidence: "measured",
        source: { label: "PERF_RESULT.md", href: ETA_PERF },
        condition: "외부 호출 1건당 50ms 주입 · 실제 API 응답 분포가 아니라 호출 구조 비교",
      },
      {
        label: "외부 호출 수 (경로 후보 3)",
        before: "60회",
        after: "20회",
        evidence: "measured",
        source: { label: "PERF_RESULT.md", href: ETA_PERF },
        condition: "같은 역 · 정류장을 후보마다 다시 묻지 않게 한 결과",
      },
      {
        label: "동시 실행 수단",
        before: "0건",
        after: "구간 · 역 단위 병렬 1단계",
        evidence: "verified",
        source: { label: "accessibility.py", href: ETA_ACCESSIBILITY },
      },
    ],
  },
];

export function caseStudiesFor(slug: string): CaseStudy[] {
  return caseStudies.filter((c) => c.projectSlug === slug);
}
