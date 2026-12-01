import Link from "next/link";
import { Hero } from "@/components/hero";
import { HomeJsonLd } from "@/components/json-ld";
import { OpenSourceSection } from "@/components/open-source-section";
import { SiteHeader } from "@/components/site-header";
import { FeaturedWork } from "@/components/work/featured-work";
import { profile } from "@/content/profile";

function SiteFooter() {
  return (
    <footer className="border-t border-[var(--color-line)] bg-white">
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-6 px-6 py-12 sm:flex-row sm:items-center">
        <div>
          <p className="text-base font-bold text-[var(--color-fg)]">{profile.name}</p>
          <p className="mt-1 text-sm text-[var(--color-muted)]">{profile.role}</p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 text-sm">
          <a
            href={`mailto:${profile.email}`}
            className="rounded-full bg-[var(--color-fg)] px-4 py-2 font-mono text-xs font-medium text-white transition-colors hover:bg-[#2b3340]"
          >
            {profile.email}
          </a>
          <Link
            href="/resume"
            className="rounded-full border border-[var(--color-line-strong)] px-4 py-2 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)]"
          >
            이력서 PDF
          </Link>
          <a
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--color-line-strong)] px-4 py-2 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)]"
          >
            GitHub ↗
          </a>
          <a
            href={profile.blog}
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-[var(--color-line-strong)] px-4 py-2 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)]"
          >
            Tistory ↗
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function Home() {
  return (
    <div className="min-h-screen">
      <HomeJsonLd />
      <SiteHeader />
      <main>
        <Hero />
        <FeaturedWork />
        <OpenSourceSection />
      </main>
      <SiteFooter />
    </div>
  );
}
