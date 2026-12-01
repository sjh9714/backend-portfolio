import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ACCENT_THEMES } from "@/components/accent";
import { CaseStudySection } from "@/components/case-study";
import { ProjectJsonLd } from "@/components/json-ld";
import { ProductStorySection } from "@/components/product-story";
import { RichText } from "@/components/rich-text";
import { SiteHeader } from "@/components/site-header";
import { caseStudiesFor } from "@/content/case-studies";
import { getProject, projects } from "@/content/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const project = getProject((await params).slug);
  if (!project) return {};
  return {
    title: `${project.name} | 성진혁`,
    description: project.story.tagline.replace(/\*\*/g, ""),
    ...(project.hidden ? { robots: { index: false, follow: true } } : {}),
  };
}

export default async function ProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const project = getProject((await params).slug);
  if (!project) notFound();

  const studies = caseStudiesFor(project.slug);
  const theme = ACCENT_THEMES[project.accent];

  return (
    <div className="min-h-screen">
      <ProjectJsonLd project={project} />
      <SiteHeader />
      <main className="mx-auto max-w-5xl px-6 pb-24 pt-12 sm:pt-16">
        <Link
          href="/#work"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)]"
        >
          <span aria-hidden="true">←</span>
          <span>모든 프로젝트</span>
        </Link>

        {/* ── 프로젝트 헤더 ── */}
        <header className="mt-8">
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
            >
              {project.domain}
            </span>
            {project.award && (
              <span className="rounded-full border border-[var(--color-line)] bg-[var(--color-surface)] px-3 py-1 text-xs font-semibold text-[var(--color-secondary)]">
                {project.award}
              </span>
            )}
          </div>

          <h1 className="display-title mt-5 text-[var(--color-fg)]">{project.name}</h1>
          <p className="mt-4 max-w-[62ch] text-base leading-[1.8] text-[var(--color-secondary)] sm:text-lg">
            <RichText text={project.story.tagline} />
          </p>

          <dl className="mt-8 grid gap-4 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-5 text-sm sm:grid-cols-3">
            <div>
              <dt className="text-xs font-semibold text-[var(--color-muted)]">기간</dt>
              <dd className="mt-1 font-semibold text-[var(--color-fg)]">{project.period}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-muted)]">역할</dt>
              <dd className="mt-1 font-semibold text-[var(--color-fg)]">{project.role}</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold text-[var(--color-muted)]">참여 인력</dt>
              <dd className="mt-1 font-semibold text-[var(--color-fg)]">
                {project.team ?? "개인 프로젝트"}
              </dd>
            </div>
          </dl>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap gap-1.5">
              {project.stack.map((s) => (
                <span
                  key={s}
                  className="rounded-lg border border-[var(--color-line)] bg-white px-2.5 py-1 font-mono text-xs text-[var(--color-secondary)]"
                >
                  {s}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href={project.links.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--color-fg)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#2b3340]"
              >
                <span>GitHub 코드 보기</span>
                <span aria-hidden="true">↗</span>
              </a>
              {project.links.extra?.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--color-line-strong)] bg-white px-4 py-2 text-xs font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)]"
                >
                  <span>{link.label}</span>
                  <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          </div>
        </header>

        {/* ── 01~03. 프로젝트 소개 · 실제 제품 화면 · 전체 구조 ── */}
        <div className="mt-16">
          <ProductStorySection project={project} />
        </div>

        {/* ── 04. 과제 해결 ── */}
        {studies.length > 0 && (
          <section aria-label="문제 해결" className="mt-20 border-t border-[var(--color-line)] pt-14">
            <p className={`text-sm font-bold ${theme.text}`}>04 과제 해결</p>
            <h2 className="card-title mt-2 text-[var(--color-fg)]">핵심 문제와 검증</h2>

            <div className="mt-10 space-y-10">
              {studies.map((study, i) => (
                <CaseStudySection key={study.id} study={study} index={i} accent={project.accent} />
              ))}
            </div>
          </section>
        )}

        {/* ── 05. 구현 기능 (카드 그리드 격상 + 실행 블록 분리) ── */}
        <section aria-label="구현 기능" className="mt-20 border-t border-[var(--color-line)] pt-14">
          <p className={`text-sm font-bold ${theme.text}`}>05 구현 기능</p>
          <h2 className="card-title mt-2 text-[var(--color-fg)]">주요 기능과 실행</h2>

          <ul className="mt-8 grid gap-4 md:grid-cols-3">
            {project.features.map((line, idx) => (
              <li
                key={line.slice(0, 24)}
                className="flex flex-col justify-between rounded-2xl border border-[var(--color-line)] bg-white p-6 shadow-[0_2px_10px_rgba(25,31,40,0.03)]"
              >
                <div>
                  <span
                    className={`inline-block rounded-lg px-2.5 py-1 font-mono text-xs font-bold ${theme.badgeBg} ${theme.badgeText}`}
                  >
                    FEATURE {String(idx + 1).padStart(2, "0")}
                  </span>
                  <p className="mt-4 text-[15px] leading-[1.78] text-[var(--color-secondary)]">
                    <RichText text={line} />
                  </p>
                </div>
              </li>
            ))}
          </ul>

          {project.service.demo && (
            <div className="mt-8 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-bold text-[var(--color-fg)]">로컬 실행</p>
                  <code className="mt-2.5 block whitespace-pre-wrap break-words rounded-xl bg-[#191F28] px-4 py-3 font-mono text-xs text-[#F2F4F6]">
                    {project.service.demo.run}
                  </code>
                  <p className="mt-2 font-mono text-xs text-[var(--color-muted)]">
                    → {project.service.demo.url}
                  </p>
                </div>

                {project.service.demo.provenBy && (
                  <div>
                    <p className="text-xs font-bold text-[var(--color-fg)]">동작 검증</p>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-[var(--color-secondary)]">
                      {project.service.demo.provenBy.map((line) => (
                        <li key={line.slice(0, 24)} className="flex gap-2">
                          <span aria-hidden="true" className={`font-bold ${theme.text}`}>
                            ·
                          </span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          )}
        </section>

        {/* ── 측정 · 협업 기준 (컴팩트 각주) ── */}
        <footer
          aria-label="주장 범위"
          className="mt-16 border-t border-[var(--color-line)] pt-6 text-xs leading-[1.75] text-[var(--color-muted)]"
        >
          <p className="font-semibold text-[var(--color-secondary)]">측정 · 협업 기준</p>
          <ul className="mt-2 space-y-1">
            {project.claimBoundary.map((line) => (
              <li key={line.slice(0, 24)}>· {line}</li>
            ))}
          </ul>
        </footer>

        <div className="mt-14">
          <Link
            href="/#work"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)]"
          >
            <span aria-hidden="true">←</span>
            <span>모든 프로젝트로 돌아가기</span>
          </Link>
        </div>
      </main>
    </div>
  );
}
