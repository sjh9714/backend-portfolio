import type { Project } from "../types";

export const eta: Project = {
  slug: "eta",
  name: "My ETA",
  accent: "blue",
  award: "하나금융그룹 × SK텔레콤 Tech4Good 해커톤",
  domain: "교통약자 배리어프리 길찾기 · 개인화 ETA",
  period: "2026.07",
  role: "FastAPI 백엔드 · 외부 API 5종 통합 · React 모바일 웹",
  team: "7명 (개발 4 · 기획 · 리서치 3) · 24시간 해커톤 + 후속 보강",
  service: {
    what: [
      "노약자 · 휠체어 이용자 · 임산부 등 이동 제약이 있는 사용자를 위한 길찾기 서비스입니다.",
      "일반 지도는 표준 보행속도로 도착 시간을 계산하기 때문에 교통약자의 실제 이동 시간과 차이가 생깁니다.",
      "이동 유형과 보조기구를 프로필로 받고 안내 중 수집한 실제 속도로 ETA를 보정하며, 이탈이나 환승 놓침 시 현재 위치에서 재탐색합니다.",
    ],
    flow: ["로그인", "이동 프로필", "목적지 검색", "경로 · ETA", "안내", "재탐색", "도착"],
    demo: {
      screens: [
        {
          width: 390,
          height: 844,
          base: "/screens/eta-map",
          alt: "모바일 지도 화면. 승강기 필수, 계단 회피, 저상버스, 경사로 필터와 서울역 1번 승강기에서 시청역까지의 배리어프리 경로 및 수동 휠체어 0.80m/s 프로필이 표시된다",
          caption: "실시간 지도: 승강기·계단 회피 필터와 개인 보행속도(0.80m/s) 연동 경로 안내",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/eta-routes",
          alt: "모바일 경로 비교 화면. 최적 배리어프리 45분(일반 35분, +10분 보정)과 승강기 전체 정상 여부, 저상버스 대안과 미확인 구간 안내가 나란히 표시된다",
          caption: "경로 비교: 일반 ETA와 개인화 보정 ETA(+10분), 역별 승강기 정상 여부 표시",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/eta-profile",
          alt: "보조기구 설정 화면. 수동 휠체어가 선택되어 있고 휠체어나 유모차 선택 시 계단 회피와 엘리베이터 필수 옵션이 자동 적용된다는 안내가 보인다",
          caption: "이동 프로필: 보조기구 선택과 안전 옵션 자동 연동",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/eta-preferences",
          alt: "접근성 선호 조건 화면. 계단 경로 회피, 지하철 엘리베이터 필수, 저상 버스 필수 탑승, 급경사 구간 회피와 정보 미확인 UNKNOWN 안내가 표시된다",
          caption: "접근성 조건: 필수 회피 설정과 미확인 시설(UNKNOWN) 명시 안내",
        },
        {
          width: 390,
          height: 844,
          base: "/screens/eta-arrival",
          alt: "목적지 도착 완료 화면. 완주 요약 카드 아래 유효 보행속도 표본으로 개인 속도가 정밀 보정된 리포트가 표시된다",
          caption: "도착 · 속도 학습: 안내 완료 후 유효 보행속도만 프로필에 반영",
        },
      ],
      stack: "React 19 · TypeScript · Vite · Tailwind · 카카오 지도 SDK",
      run: "backend: ROUTE_PROVIDER=mock uvicorn · frontend: vite",
      url: "localhost:5180",
      provenBy: [
        "카카오 지도 · 장소 검색은 실제 SDK를 호출합니다. 화면의 서울역 검색 결과는 실제 응답입니다.",
        "경로 · ETA 값은 저장소가 제공하는 목 프로바이더(ROUTE_PROVIDER=mock)의 합성 데이터입니다.",
      ],
    },
  },
  story: {
    tagline:
      "표준 보행속도 대신 **내 이동 프로필과 실제 속도**로 도착 시간을 다시 계산하고, 접근성 근거를 함께 보여 주는 배리어프리 길찾기",
    highlights: [
      { label: "접근성 외부 호출 축소", value: "60회 → 20회" },
      { label: "모의 50ms 주입 대기 단축", value: "3,097ms → 52ms" },
    ],
    problemHeadline: "교통약자 개인 보행속도 보정과 접근성 정보 병렬 조회",
    problemSummary: [
      "기존 지도 앱은 표준 보행속도 기준으로 소요 시간을 계산합니다. My ETA는 **이동 프로필과 안내 중 수집한 개인 보행속도**로 도착 시간을 보정하고, 공공 API에서 확인되지 않은 시설은 **확인 안 됨(UNKNOWN)** 상태로 구분해 응답합니다.",
    ],
    insights: [
      {
        tag: "문제 01",
        stat: "11분 → 18분",
        title: "표준 속도와 실제 이동 속도의 차이",
        detail: "도보 시간 오차가 누적되면 **지하철 · 저상버스 환승 가능 여부 판단**이 어긋남",
      },
      {
        tag: "문제 02",
        stat: "UNKNOWN",
        title: "미확인 시설 정보의 명시적 분리",
        detail: "공공 API 누락 · 지연 시 기본값으로 채우지 않고 **확인 안 됨 상태 계약**으로 응답",
      },
      {
        tag: "구현",
        stat: "자동 보정",
        title: "이탈 재탐색과 개인 보행속도 반영",
        detail: "**원본 좌표는 영구 저장하지 않고** 안내 완료 시 유효 보행속도 집계만 반영",
      },
    ],
    showcase: [
      {
        id: "map",
        tab: "실시간 지도",
        title: "승강기 필터 · 개인 보행속도 연동 지도 안내",
        description:
          "상단 **승강기 필수 · 계단 회피 · 저상버스 필터**와 하단 **개인 보행속도(0.80m/s)**를 지도에 바로 연결하고, 경로 이탈 시 현재 위치에서 경로와 ETA를 즉시 다시 계산합니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/eta-map",
          alt: "모바일 지도 화면. 승강기 필수 필터와 서울역 1번 승강기에서 시청역까지의 배리어프리 경로, 하단 수동 휠체어 0.80m/s 프로필이 표시된다",
          caption: "실시간 지도: 승강기·계단 회피 필터와 개인 보행속도 연동 경로 안내",
        },
      },
      {
        id: "routes",
        tab: "개인화 경로",
        title: "일반 소요시간과 '내 속도 보정 시간'을 나란히 비교",
        description:
          "**일반 35분과 내 속도로 보정한 45분(+10분 보정)**을 나란히 보여 주고, 승강기 정상 여부와 미확인(UNKNOWN) 구간까지 경로 카드에 함께 표시합니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/eta-routes",
          alt: "모바일 경로 비교 화면. 최적 배리어프리 45분(일반 35분, +10분 보정)과 승강기 전체 정상 여부, 저상버스 대안이 표시된다",
          caption: "경로 비교: 일반 ETA vs 개인화 ETA 및 역별 승강기 상태 안내",
        },
      },
      {
        id: "profile",
        tab: "이동 프로필",
        title: "보조기구 선택에 따라 필수 안전 조건 자동 연동",
        description:
          "수동 · 전동 휠체어, 유모차, 지팡이 등 **사용자의 보조기구를 선택하면 계단 회피와 엘리베이터 필수 옵션이 자동 활성화**되어 초기 설정 부담을 줄입니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/eta-profile",
          alt: "보조기구 설정 화면. 수동 휠체어가 선택되어 있고 휠체어나 유모차 선택 시 계단 회피와 엘리베이터 필수 옵션이 자동 적용된다는 안내가 보인다",
          caption: "이동 프로필: 보조기구 선택과 지능형 안전 모드 자동 연동",
        },
      },
      {
        id: "preferences",
        tab: "접근성 조건",
        title: "계단 · 엘리베이터 · 저상버스 조건과 UNKNOWN 고지",
        description:
          "계단 회피 · 엘리베이터 필수 · 저상버스 · 급경사 회피를 세밀하게 선택하고, **확인되지 않은 인프라는 UNKNOWN 상태로 명시**해 오안내 위험을 미리 알립니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/eta-preferences",
          alt: "접근성 선호 조건 화면. 계단 경로 회피, 지하철 엘리베이터 필수, 저상 버스 필수 탑승, 급경사 구간 회피와 정보 미확인 UNKNOWN 안내가 표시된다",
          caption: "접근성 조건: 필수 회피 설정과 미확인 시설(UNKNOWN) 안전 고지",
        },
      },
      {
        id: "arrival",
        tab: "도착 · 속도 보정",
        title: "원본 좌표는 저장하지 않고 유효 보행속도만 학습",
        description:
          "목적지에 도착하면 **원본 GPS 동선 좌표는 영구 저장하지 않고**, 이번 이동에서 관측된 유효 보행속도 집계만 프로필에 반영해 다음 ETA 정확도를 높입니다.",
        screen: {
          width: 390,
          height: 844,
          base: "/screens/eta-arrival",
          alt: "목적지 도착 완료 화면. 완주 요약 카드 아래 유효 보행속도 표본으로 개인 속도가 정밀 보정된 리포트가 표시된다",
          caption: "도착 리포트: 이동 완료 요약과 개인 보행속도 정밀 보정",
        },
      },
    ],
    architecture: [
      {
        step: "01",
        title: "모바일 지도 웹앱",
        subtitle: "React 19 · TypeScript · Kakao Maps SDK",
        items: [
          "이동 유형 · 보조기구 · 필수 접근성 조건 프로필 등록",
          "**대중교통 놓침 · 이탈 시** 현재 위치 기준 즉시 재탐색 UI",
        ],
      },
      {
        step: "02",
        title: "외부 API 5종 어댑터 & 병렬화",
        subtitle: "FastAPI · HTTPX · asyncio.gather",
        items: [
          "Kakao · TMAP · 서울 버스 · 지하철 · 엘리베이터 API 통합",
          "중복 역 · 정류장 제거(**60회 → 20회**) 및 타임아웃 시 **UNKNOWN 분리**",
        ],
      },
      {
        step: "03",
        title: "개인화 ETA & 프라이버시 경계",
        subtitle: "보행속도 보정 · 비영구 좌표 처리",
        items: [
          "안내 세션 위치 갱신 및 routeRevision 단위 재탐색",
          "**원본 GPS 좌표는 미저장**, 완료 시 평균 보행속도만 프로필 반영",
        ],
      },
    ],
    domainDiagrams: [
      {
        src: "/diagrams/domain/eta-contract.svg",
        alt: "My ETA 경로 탐색 시퀀스: 중복 역 제거, Singleflight 캐시, 서울 공공데이터 3종 병렬 조회, UNKNOWN 분리, GPS 비저장 경계",
        width: 1205,
        height: 589,
        caption: "도메인 · API 계약: 중복 제거 병렬 조회, UNKNOWN 분리 규칙, 원본 GPS 미저장 프라이버시 경계",
      },
    ],
  },
  summary: [
    "경로에 접근성 정보를 붙일 때 구간마다 외부를 차례로 묻던 것을 같이 물어 **대기 3,097ms → 52ms**, **외부 호출 60회 → 20회**",
    "표준 보행속도로 낸 ETA가 교통약자에게 항상 틀리던 것을 이동 유형 · 보조기구 프로필과 안내 중 모은 실제 속도로 보정",
    "확인 못 한 시설 정보를 '있음'으로 채우던 것을 **확인 안 됨(UNKNOWN)**으로 그대로 응답하도록 상태 정의",
    "경로 이탈과 대중교통 놓침을 감지해 현재 위치를 새 출발점으로 경로와 ETA 재계산",
  ],
  features: [
    "TMAP 경로 · 서울 버스 · 지하철 실시간 도착 · 엘리베이터 · 장소 검색 등 **외부 API 5종을 provider 어댑터 계층으로 통합**",
    "이동 프로필 조회 · 수정과 목적지 검색, 대중교통 · 도보 · 택시 유형별 경로 탐색과 상세 조회",
    "안내 세션 시작 · 위치 갱신 · 재탐색 · 완료 (**완료 시 실제 속도를 프로필에 반영하고 원본 좌표는 영구 저장하지 않음**)",
  ],
  stack: [
    "Python 3.12",
    "FastAPI",
    "Pydantic",
    "HTTPX",
    "React 19 · TypeScript",
    "TMAP API",
    "서울 공공데이터",
    "Kakao Local",
    "pytest",
  ],
  photo: {
    base: "/images/card-eta",
    alt: "My ETA 두 화면. 왼쪽은 일반 소요와 개인화 소요를 나란히 보여주는 경로 카드, 오른쪽은 학습된 보행속도가 표시된 현위치 지도",
    credit: "제품 화면 직접 캡처",
  },
  links: { github: "https://github.com/tech4good-2026/eta" },
  claimBoundary: [
    "협업 범위: Tech4Good 24시간 해커톤 팀 프로젝트(7인)에서 FastAPI 백엔드와 외부 API 5종 통합, 이후 React 모바일 웹 리뉴얼을 담당했으며, 서비스 품질 보장 범위는 서울시입니다.",
    "측정 기준: 접근성 병렬화 수치는 외부 호출 1건당 50ms를 주입해 호출 구조를 비교한 값이며 운영 API 응답 분포가 아닙니다.",
  ],
};
