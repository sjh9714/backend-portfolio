import Link from "next/link";
import { profile } from "@/content/profile";

const DOCK_ITEMS = [
  {
    slug: "finmate",
    meta: "01 · 하나 금융인재",
    name: "FinMate",
    desc: "20대 첫 금융 온보딩 앱",
  },
  {
    slug: "eta",
    meta: "02 · Tech4Good",
    name: "My ETA",
    desc: "교통약자 배리어프리 길찾기",
  },
  {
    slug: "concert-booking",
    meta: "03 · 개인 프로젝트",
    name: "Concert Booking",
    desc: "공연 좌석 예매 · 대기열",
  },
  {
    slug: "realtime-chat",
    meta: "04 · 개인 프로젝트",
    name: "Realtime Chat",
    desc: "다중 서버 실시간 채팅",
  },
] as const;

export function Hero() {
  return (
    <section
      aria-label="소개"
      className="border-b border-[var(--color-line)] bg-white"
      style={{
        backgroundImage:
          "radial-gradient(circle at 50% 0%, rgba(37, 99, 235, 0.08), transparent 58%), radial-gradient(#e5e8eb 1px, transparent 1px)",
        backgroundSize: "100% 100%, 24px 24px",
      }}
    >
      <div className="mx-auto max-w-5xl px-6 pb-14 pt-16 text-center sm:pb-16 sm:pt-24">
        <h1 className="text-4xl font-bold tracking-tight text-[var(--color-fg)] sm:text-6xl">
          {profile.name}
        </h1>

        <p className="mt-3 text-sm font-semibold text-[var(--color-accent)] sm:text-base">
          {profile.role}
        </p>

        <p className="mx-auto mt-4 max-w-[46ch] text-base leading-[1.78] text-[var(--color-secondary)] sm:text-[17px]">
          화면부터 서버까지 직접 구현하고, 동시성 · 정합성 · 조회 성능 문제를 재현과 측정으로 해결합니다.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            href="/resume"
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-fg)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2b3340] sm:text-sm"
          >
            <span>이력서 · PDF</span>
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line-strong)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)] sm:text-sm"
          >
            <span>GitHub</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href={profile.blog}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line-strong)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)] sm:text-sm"
          >
            <span>Tistory</span>
            <span aria-hidden="true">↗</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--color-line-strong)] bg-white px-4 py-2.5 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)] sm:text-sm"
          >
            <span>이메일</span>
          </a>
        </div>

        {/* 4개 프로젝트 바로가기 독 */}
        <nav
          aria-label="프로젝트 바로가기"
          className="mt-12 grid grid-cols-2 gap-2.5 rounded-2xl border border-[var(--color-line)] bg-white/90 p-3 text-left shadow-[0_18px_44px_-26px_rgba(25,31,40,0.16)] backdrop-blur-sm sm:grid-cols-4"
        >
          {DOCK_ITEMS.map((item) => (
            <Link
              key={item.slug}
              href={`/projects/${item.slug}`}
              className="group rounded-xl p-3 transition-colors hover:bg-[var(--color-surface)]"
            >
              <span className="block font-mono text-[11px] font-semibold text-[var(--color-muted)]">
                {item.meta}
              </span>
              <span className="mt-1 block text-sm font-bold text-[var(--color-fg)] group-hover:text-[var(--color-accent)] sm:text-[15px]">
                {item.name}
              </span>
              <span className="mt-0.5 block text-xs text-[var(--color-secondary)]">
                {item.desc}
              </span>
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}
