export const profile = {
  name: "성진혁",
  role: "Product Engineer · Backend Developer",
  tagline: "Java · Spring · TypeScript · React",
  headline: "화면과 백엔드를 함께 구현하고, 성능 · 정합성 문제를 측정해 개선합니다",
  lead: "웹 · 모바일 화면과 백엔드 API를 함께 개발합니다. 동시성 충돌 · 데이터 정합성 · 조회 지연 문제는 같은 조건에서 재현하고 측정해 해결합니다.",
  snapshot: [
    {
      label: "하나금융그룹 × 금융감독원",
      value: "청년 금융인재 결선 진출",
      href: "/projects/finmate",
    },
    {
      label: "외부 오픈소스 기여",
      value: "머지된 PR 90+건",
      href: "https://github.com/sjh9714",
    },
    {
      label: "동시성 · 정합성 검증",
      value: "oversell 0건 · 10,000행 → 100행",
      href: "/projects/concert-booking",
    },
  ],
  proofChips: [
    { text: "또래 비교 p50 68.3ms → 3.5ms", href: "/projects/finmate" },
    { text: "동시 예매 oversell 0건", href: "/projects/concert-booking" },
    { text: "목록 조회 10,000행 → 100행", href: "/projects/realtime-chat" },
  ],
  email: "jinhyuk9714@gmail.com",
  github: "https://github.com/sjh9714",
  blog: "https://sjh9714.tistory.com",
  siteUrl: "https://sjh9714.vercel.app",
} as const;
