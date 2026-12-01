import Link from "next/link";
import { profile } from "@/content/profile";

export function SiteHeader() {
  return (
    <header className="no-print sticky top-0 z-50 border-b border-[var(--color-line)] bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-sm font-bold tracking-tight text-[var(--color-fg)]"
        >
          <span>{profile.name}</span>
          <span className="hidden text-xs font-normal text-[var(--color-muted)] sm:inline">
            Portfolio
          </span>
        </Link>

        <nav aria-label="주 메뉴" className="flex items-center gap-5 text-sm font-medium sm:gap-6">
          <Link
            href="/#work"
            className="text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)]"
          >
            프로젝트
          </Link>
          <Link
            href="/resume"
            className="text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)]"
          >
            이력서
          </Link>
          <a
            href={profile.blog}
            target="_blank"
            rel="noreferrer"
            className="hidden text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)] sm:inline"
          >
            Tistory ↗
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--color-line)] px-3.5 py-1.5 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)]"
          >
            GitHub ↗
          </a>
        </nav>
      </div>
    </header>
  );
}
