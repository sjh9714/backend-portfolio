import Link from "next/link";
import { profile } from "@/content/profile";

export function Hero() {
  return (
    <section aria-label="소개" className="border-b border-[var(--color-line)] bg-white">
      <div className="mx-auto max-w-6xl px-6 pb-14 pt-16 sm:pb-16 sm:pt-24">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--color-muted)]">{profile.role}</p>

          <h1 className="mt-3 text-4xl font-bold tracking-tight text-[var(--color-fg)] sm:text-5xl">
            {profile.name}
          </h1>

          <p className="mt-5 text-base leading-[1.8] text-[var(--color-secondary)] sm:text-[17px]">
            화면부터 서버까지 직접 구현하고, 동시성 · 정합성 · 조회 성능 문제를 재현과 측정으로
            해결합니다.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3 text-sm">
            <Link
              href="/resume"
              className="inline-flex items-center gap-1.5 rounded-md bg-[var(--color-fg)] px-4 py-2 font-semibold text-white transition-colors hover:bg-[#2b3340]"
            >
              <span>이력서 · PDF</span>
            </Link>
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:decoration-[var(--color-fg)]"
            >
              GitHub ↗
            </a>
            <a
              href={profile.blog}
              target="_blank"
              rel="noreferrer"
              className="font-medium text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 transition-colors hover:decoration-[var(--color-fg)]"
            >
              Tistory ↗
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="font-mono text-xs text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)] sm:text-[13px]"
            >
              {profile.email}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
