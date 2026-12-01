# 사실 대장 — concert-booking

출처: `sjh9714/concert-booking`
- `docs/PERF_RESULT.md`
- `docs/evidence/SCENARIO_D_E_F_FORMAL_2026-05-22.md`

확인일: 2026-12-01 · 상태: ✅ **2026-11-30 컨테이너 자원 제한 3회 반복 재측정 완료 (커밋 `17867c5`)**

> 2026-11-30에 `concert-booking` 최신 브랜치(커밋 `76b45c0` 측정, `17867c5` 공개)에서 컨테이너 자원 제한 · 워밍업 1회 · 본측정 3회 조건으로 4개 시나리오를 전부 다시 쟀다. 아래 2월 · 5월 기록은 예전 기록으로만 남기고 화면 카피는 하단 「2026-11-30 재측정 결과」만 사용한다.

---

## 측정 환경 (원문 §1)

Apple M4 · RAM 16GB · macOS · Docker Desktop 로컬 컨테이너
PostgreSQL 16 · Redis 7 · Kafka 7.6.0 · Spring Boot 3.4.1 · JDK 21.0.8 · Redisson 3.40.2 · k6 v1.5.0
HikariCP pool size 10 (기본) · Tomcat max threads 200 (기본)

**PostgreSQL·Redis·Kafka·애플리케이션이 모두 같은 머신에서 실행됨** (원문 §9)

---

## A. 동일 좌석 경합 — measured

조건: 100 VU, 동일 좌석 1개, per-vu-iterations 1회

| 메트릭 | 비관적 | 낙관적 | Redis 분산 |
|---|---:|---:|---:|
| 성공 | 1 | 1 | 1 |
| 실패 | 99 | 99 | 99 |
| oversell | 0건 | 0건 | 0건 |
| p50 | 68ms | 70ms | 70ms |
| p95 | 215ms | 106ms | 145ms |

원문 단서: **샘플 100건이라 p99는 주장하지 않음**

## B. 분산 좌석 예약 — measured ★ 서사의 클라이맥스

조건: 50 VU, 좌석 50개, 각 VU가 **서로 다른** 좌석 1개 예매

| 메트릭 | 비관적 | 낙관적 | Redis 분산 |
|---|---:|---:|---:|
| 성공률 | 100% (50/50) | **40% (20/50)** | 100% (50/50) |
| p95 | 95ms | 215ms | 126ms |

**원인 (원문 §7 인용):**
> "Scenario B에서 각 사용자는 다른 좌석을 예매합니다. 그래도 모든 예매는 같은
> `ConcertSchedule.availableSeats`를 감소시킵니다. 낙관적 락은 이 공유 row의 version 충돌을
> 커밋 시점에 감지합니다."

**반드시 함께 실어야 하는 단서 (원문 §7 인용):**
> "retry 횟수를 크게 늘리면 성공률은 올라갈 수 있습니다. 대신 p95 응답 시간과 DB 부하도 같이
> 증가합니다. 이 결과는 낙관적 락이 무조건 부적합하다는 뜻이 아니라, **공유 카운터 row가 있는
> 모델에서는 충돌 비용이 쉽게 드러난다**는 뜻입니다."

> ⚠️ **현재 사이트 카피의 결함**: "낙관적 락 성공률이 40%로 무너졌다"고만 쓰고 retry 한도 단서를
> 누락했다. 40%는 낙관적 락의 본질이 아니라 **구현의 retry 한도에 달린 값**이다. 재작성 시 필수 포함.

## C. 혼합 부하 — measured

조건: 200 VU, ramping-vus 45초, 조회 70% + 예매 30%

**좌석 쏠림도 시나리오의 일부다.** 예매는 80% 확률로 인기 좌석(상위 20%)을 고른다 —
`k6/scenario-c.js`에서 `seatIds.slice(0, floor(length * 0.2))`를 hot으로 두고
`Math.random() < 0.8`일 때 거기서 뽑는다. 즉 이 수치는 고르게 흩어진 부하가 아니라
**일부러 한곳으로 몰아 놓은** 부하에서 나온 값이다.

> 사이트가 "예매의 80%를 인기 좌석 상위 20%에 몰았다"고 쓰는 근거가 이것이다.
> 2026-08-08에 코드로 확인했다. 그 전까지 이 문서에 없어 근거 없는 숫자였다.

| 메트릭 | 비관적 | 낙관적 | Redis 분산 |
|---|---:|---:|---:|
| 총 RPS | 969 | 993 | **1,005** |
| 쓰기 p95 | 37ms | 10ms | **6ms** |

**Redis가 빠른 이유 (원문 §7):** DB 트랜잭션 전에 Redis stock을 먼저 감소시켜, 소진된 좌석 요청은
DB 커넥션을 잡지 않고 실패한다.
**대가:** Redis stock은 최종 기준 데이터가 아니며 `availableSeats`·`Seat.status`와 어긋날 수 있어
manual reconciliation utility가 필요하다.

## D/E/F 시나리오 검증 — verified

3전략 × 3회 반복 (2026-05-22)

| 시나리오 | 범위 | 체크 |
|---|---|---:|
| D 결제/만료 race | 3전략 × 3회 | 216/216 |
| E 멱등 replay/conflict | 3전략 × 3회 | 234/234 |
| F 대기열 token abuse | 3전략 × 3회 | 144/144 |
| **합계** | | **594/594** |

관측된 도메인 카운터: `duplicatePaymentCount: 0`, `unexpected: 0`, `redisStock: 50` (전 run)

✅ 현재 사이트의 "594/594" 표기는 정확하다.

---

## 원문이 명시한 한계 (§9) — claimBoundary에 반영 필수

- 로컬 Docker 기준, 운영 환경 수치 아님
- A/B/C는 **단일 실행** 결과. 평균·표준편차·신뢰구간 계산 안 함
- JVM warmup 없음
- A/B는 샘플이 작아 p99 주장 안 함
- HikariCP·Tomcat 기본 설정
- 결제는 mock 즉시 성공. 외부 PG latency·승인 실패·webhook 흐름 미포함

---

## 판정

| 현재 사이트 주장 | 판정 |
|---|---|
| 동일 좌석 100명 oversell 0건 | ✅ 정확 |
| 분산 예약 성공률 100% vs 40% | ⚠️ 수치는 정확하나 **retry 단서 누락** |
| 혼합 부하 총 RPS 1,005 | ✅ 정확 |
| race·멱등·토큰 체크 594/594 | ✅ 정확 |
| p95 낙관 106 / Redis 145 / 비관 215 | ✅ 정확 (시나리오 A) |

---

## 서비스 개요 · 구현 기능 (2026-08-06 추가)

가이드 p.9 프로젝트 템플릿의 "서비스: 프로젝트에 대한 개요"와 "단순히 구현" 항목이
사이트에 통째로 빠져 있어 보강한다. 아래는 전부 **코드에서 확인한 것**이다.

### 무슨 서비스인가

README 첫 줄: "락 전략 3종(비관적·낙관적·Redis 분산)을 같은 조건에서 실측 비교하고,
결제/만료 race·멱등성·이벤트 유실 복구까지 검증한 좌석 예약 백엔드".

`web/src/pages/` 실제 화면 9개:
AuthPage · CatalogPage · ConcertPage · QueuePage · SeatsPage · ReservationPage ·
ReservationsPage · NotFoundPage (+ QueuePage.test)

사용자 흐름 — `web/e2e/booking.spec.ts` "user can reserve and complete a demo payment" 기준:
가입 → 콘서트 목록 → 예매하기 → 좌석 선택으로 입장(대기열) → 좌석 선택 → 이 좌석으로 예매 → 데모 결제

### 구현 기능 (컨트롤러 실측)

| 컨트롤러 | 엔드포인트 |
|---|---|
| AuthController | `POST /signup`, `POST /login` |
| UserController | `GET /me` |
| ConcertController | `GET /`, `GET /{id}`, `GET /{id}/schedules`, `GET /{id}/schedules/{scheduleId}/seats` |
| QueueController | `POST /enter`, `GET /position`, **`GET /events` (SSE, TEXT_EVENT_STREAM)**, `GET /token` |
| ReservationController | `POST /`, `GET /{id}`, `GET /my`, `DELETE /{id}` |
| PaymentController | `POST /`, `GET /{id}` |
| AdminController | `POST /reset`, `POST /dlt/replay`, `POST /schedules/{id}/stock/initialize`, `POST /schedules/{id}/stock/reconcile` |
| DemoAuthController | `POST /demo` — 데모 계정 원클릭 로그인 |

주의: 대기열 진행 상황은 폴링이 아니라 **SSE**로 내려준다 (`produces = TEXT_EVENT_STREAM_VALUE`).

### 데모 UI

- `web/` — React + TypeScript + Vite, nginx 도커 이미지, `docker-compose.yml`에 `web` 서비스로 물려 있음 (`:4173`)
- origin/main에 반영됨 (`git ls-tree origin/main` 확인)
- `VITE_DEMO_MODE=true`(demo 오버레이)면 "데모 계정으로 바로 시작" 버튼 노출
- Playwright e2e — `web/e2e/booking.spec.ts`:
  - catalog is accessible and opens a concert
  - correctness explanation opens as a keyboard-dismissible drawer
  - user can reserve and complete a demo payment
  - one fixed demo account opens the product without typing credentials
  - **two browsers competing for one seat yield one winner and a recoverable loser**
  - lost queue-token response is replayed and duplicate reservation keys return one reservation

마지막 두 개는 좌석 경합·멱등성 케이스 스터디를 화면 레벨에서 재현한 것이다.
가이드 p.18이 "테스트 결과를 근거로 제시하는 것은 아주 좋은 방향"이라 한 자리에 해당한다.

---

## 2026-11-30 재측정 결과 (컨테이너 자원 제한 · 3회 반복)

출처: `sjh9714/concert-booking` 커밋 `17867c570201b11bc40b94d90d973935debda60d` (측정 코드 `76b45c0`)
- `docs/evidence/2026-11-30-hot-seat/summary.json`
- `docs/evidence/2026-11-30-counter-row/summary.json`
- `docs/evidence/2026-11-30-retry/summary.json`
- `docs/evidence/2026-11-30-cancel-replay/summary.json`

### 측정 환경
- Apple M4 · RAM 16GB · macOS · Docker Desktop 로컬 컨테이너
- 자원 제한: 앱 CPU 2개 · 2GB, PostgreSQL CPU 2개 · 2GB, Kafka CPU 2개 · 2GB, Redis CPU 1개 · 512MB
- 반복: 워밍업 1회 뒤 본측정 3회. 지연 시간은 예약 요청(`reserve_duration`) 3회 중앙값과 범위
- 부하: k6를 같은 장비에서 실행. 결제는 mock 즉시 성공 구조

### 1. 같은 좌석 100명 동시 예매 (`2026-11-30-hot-seat`)

조건: 100 VU · 동일 좌석 1개 · 3회 반복

| 방식 | 성공 | 실패 | 중복 판매 (oversell) | 예약 요청 p95 중앙값 (3회 범위) |
|---|---:|---:|---:|---:|
| 비관적 락 | 1건 | 99건 | 0건 | 582ms (519~632ms, 582.05ms) |
| 낙관적 락 | 1건 | 99건 | 0건 | 577ms (517~672ms, 577.05ms) |
| Redis 분산 락 | 1건 | 99건 | 0건 | 764ms (732~889ms, 764.25ms) |

### 2. 서로 다른 좌석 50명 · 잔여석 카운터 경합 제거 (`2026-11-30-counter-row`)

조건: 50 VU · 서로 다른 좌석 50개 · 3회 반복

| 방식 | 성공 (3회) | 실패 | 예약 요청 p95 중앙값 (3회 범위) |
|---|---:|---:|---:|
| 낙관적 락 + 카운터 | 42~44건 (44 · 44 · 42) | 6~8건 | 1,476ms (1,245~1,675ms, 1,476.1ms) |
| 비관적 락 + 카운터 | 50건 | 0건 | 427ms (398~522ms, 427.2ms) |
| Redis 분산 락 + 카운터 | 50건 | 0건 | 634ms (509~845ms, 634.2ms) |
| 좌석 단위 잠금 (카운터 갱신 제거) | 50건 | 0건 | 346ms (224~412ms, 346.2ms) |

- 측정 중 낙관적 락이 재시도 한도를 소진하면 500 오류로 응답하던 버그를 발견해 409 충돌 응답으로 수정했다.

### 3. 응답 유실과 재시도 · 멱등 키 (`2026-11-30-retry`)

조건: 사용자 50명 · 예매 50건 · 결제 50건 (합계 100건) + 재시도 100건 · 3회 반복

- 같은 멱등 키 재시도 100건: 3회 연속 100건 모두 처음과 같은 결과 반환, 중복 예약 0건, 중복 결제 0건 (p95 중앙값 384ms, 328~484ms)
- 새 멱등 키 재시도 100건: 3회 연속 100건 모두 거절, 중복 예약 0건, 중복 결제 0건

### 4. 취소 이벤트 재처리 · 좌석 소유권 · Outbox (`2026-11-30-cancel-replay`)

조건: 좌석 50개 · 옛 취소 이벤트 50건 재전송 및 Kafka 20초 중단 중 취소 50건 · 3회 반복

- 수정 전(`89e28b1`): 두 번 도착한 취소 이벤트 50건에 남의 좌석 50개가 모두 잘못 풀림 (3회 연속 50개)
- 수정 후: 좌석 소유권 검사로 잘못 풀린 좌석 0개 (3회 연속 0개)
- Kafka 20초 중단 중 취소 50건: 중단 중 0건 방출, 재개 후 2.6~7.9초 안에 Outbox로 50건 모두 반환 (3회 연속)

---

## 싣지 않는 수치

**기계가 읽는 목록이다.** `scripts/lint-writing.mjs`의 「금지」 검사와 e2e가 화면 카피에서 2026-02 · 05 예전 수치가 다시 들어오는 것을 막는다.

- `106ms` — 2026-02 단일 실행 · 자원 무제한 예전 측정의 낙관적 락 p95. 2026-11-30 3회 재측정(577ms)으로 대체됐다
- `145ms` — 같은 예전 측정의 Redis 분산 락 p95. 2026-11-30 3회 재측정(764ms)으로 대체됐다
- `215ms` — 같은 예전 측정의 비관적/낙관적 락 p95. 2026-11-30 3회 재측정으로 대체됐다
- `106–215ms` — 같은 예전 측정의 p95 범위. 2026-11-30 3회 재측정(577~764ms)으로 대체됐다
- `95ms` — 같은 예전 측정의 분산 예약 비관적 락 p95. 2026-11-30 3회 재측정(427ms)으로 대체됐다
- `126ms` — 같은 예전 측정의 분산 예약 Redis p95. 2026-11-30 3회 재측정(634ms)으로 대체됐다
- `40%` — 같은 예전 단일 실행의 낙관적 락 성공률(20/50). 2026-11-30 3회 재측정(42~44건 / 50건)으로 대체됐다
- `594/594` — 2026-05-22 예전 측정 체크 수. 2026-11-30 재측정 4개 시나리오 결과로 대체됐다
- `594 / 594` — 같은 예전 측정 체크 수. 2026-11-30 재측정으로 대체됐다
