import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";
import { profile } from "@/content/profile";
import { resume } from "@/content/resume";

export const metadata: Metadata = {
  title: "이력서 | 성진혁",
  description:
    "Product Engineer · Backend Developer 성진혁의 이력서 (핵심 기술 역량 · 오픈소스 · 활동 타임라인 · 프로젝트 요약)",
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] print:bg-white">
      <div className="print:hidden">
        <SiteHeader />
      </div>

      <main className="resume mx-auto max-w-[820px] px-5 pb-20 pt-8 sm:px-6 sm:pt-12 print:max-w-none print:px-0 print:pb-0 print:pt-0">
        {/* 상단 액션 바 (웹 전용) */}
        <div className="mb-6 flex items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--color-secondary)] transition-colors hover:text-[var(--color-fg)]"
          >
            <span aria-hidden="true">←</span>
            <span>포트폴리오</span>
          </Link>

          <a
            href={resume.pdfPath}
            download
            className="inline-flex items-center gap-2 rounded-full bg-[var(--color-fg)] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#2b3340]"
          >
            <span>PDF 다운로드</span>
            <span aria-hidden="true">↓</span>
          </a>
        </div>

        {/* Read.cv 미니멀 타임라인 시트 */}
        <article className="rounded-xl border border-[var(--color-line)] bg-white px-7 py-10 sm:px-12 sm:py-12 print:rounded-none print:border-0 print:p-0">
          {/* ── 헤더 ── */}
          <header className="border-b border-[var(--color-line)] pb-7 print:pb-5">
            <h1 className="text-3xl font-bold tracking-tight text-[var(--color-fg)] sm:text-[34px] print:text-3xl">
              {profile.name}
            </h1>
            <p className="mt-1.5 text-[15px] font-semibold text-[var(--color-muted)]">
              {profile.role}
            </p>

            <div className="mt-4 flex flex-wrap items-center gap-2 font-mono text-xs font-semibold">
              <a
                href={`mailto:${profile.email}`}
                className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1.5 text-[var(--color-fg)] transition-colors hover:bg-[var(--color-line)] print:bg-transparent print:p-0"
              >
                {profile.email}
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1.5 text-[var(--color-fg)] transition-colors hover:bg-[var(--color-line)] print:bg-transparent print:p-0"
              >
                github.com/sjh9714 ↗
              </a>
              <a
                href={profile.blog}
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1.5 text-[var(--color-fg)] transition-colors hover:bg-[var(--color-line)] print:bg-transparent print:p-0"
              >
                sjh9714.tistory.com ↗
              </a>
              <a
                href={profile.siteUrl}
                className="rounded-full bg-[var(--color-surface-alt)] px-3 py-1.5 text-[var(--color-fg)] transition-colors hover:bg-[var(--color-line)] print:bg-transparent print:p-0"
              >
                sjh9714.vercel.app
              </a>
            </div>
          </header>

          {/* ── 01. 소개 ── */}
          <section aria-labelledby="resume-intro" className="mt-8 print:mt-4">
            <h2
              id="resume-intro"
              className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
            >
              소개
            </h2>
            <div className="mt-3 space-y-1.5 text-[15px] leading-[1.78] text-[var(--color-secondary)] print:mt-2 print:space-y-1 print:text-[12.5px] print:leading-[1.6]">
              {resume.intro.map((line) => (
                <p key={line.slice(0, 16)}>{line}</p>
              ))}
            </div>
          </section>

          {/* ── 02. 주요 프로젝트 요약 (포트폴리오 상세로 연결) ── */}
          <section aria-labelledby="resume-projects" className="mt-9 print:mt-5">
            <div className="flex items-baseline justify-between gap-4">
              <h2
                id="resume-projects"
                className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
              >
                주요 프로젝트 요약
              </h2>
              <span className="text-xs text-[var(--color-muted)] print:hidden">
                화면 · 구조 · 실험 상세는 각 페이지에 정리
              </span>
            </div>

            <ul className="mt-4 space-y-4 print:mt-2.5 print:space-y-2.5">
              {resume.projects.map((p) => (
                <li
                  key={p.slug}
                  className="break-inside-avoid grid gap-1 sm:grid-cols-[7.75rem_1fr] sm:gap-5"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-muted)] tabular-nums sm:pt-0.5 print:text-[11px]">
                    {p.period}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="text-[15px] font-bold text-[var(--color-fg)] print:text-[13px]">
                        {p.name}
                      </h3>
                      <span className="text-xs font-medium text-[var(--color-muted)] print:text-[11px]">
                        {p.role}
                      </span>
                      <Link
                        href={`/projects/${p.slug}`}
                        className="text-xs font-semibold text-[var(--color-accent)] hover:underline print:hidden"
                      >
                        상세 보기 ↗
                      </Link>
                    </div>
                    <p className="mt-0.5 text-[14px] leading-[1.64] text-[var(--color-secondary)] print:text-[12px] print:leading-[1.5]">
                      {p.summary}
                    </p>
                    <p className="mt-1.5 inline-block rounded-md bg-[var(--color-surface-alt)] px-2.5 py-0.5 font-mono text-xs font-semibold text-[var(--color-fg)] print:mt-0.5 print:bg-transparent print:px-0 print:text-[11px]">
                      {p.metric}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ── 03. 할 수 있는 일 · 기술 역량 ── */}
          <section aria-labelledby="resume-skills" className="mt-9 print:mt-5">
            <h2
              id="resume-skills"
              className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
            >
              할 수 있는 일 · 기술 역량
            </h2>
            <div className="mt-4 divide-y divide-[var(--color-line)] print:mt-2.5">
              {resume.skills.map((skill) => (
                <div
                  key={skill.area}
                  className="break-inside-avoid grid gap-1.5 py-3.5 first:pt-0 last:pb-0 sm:grid-cols-[8.5rem_1fr] sm:gap-5 print:py-2"
                >
                  <p className="text-sm font-bold text-[var(--color-fg)] print:text-[12.5px]">
                    {skill.area}
                  </p>
                  <div>
                    <p className="text-[14.5px] leading-[1.68] text-[var(--color-secondary)] print:text-[12px] print:leading-[1.5]">
                      {skill.description}
                    </p>
                    <p className="mt-1 font-mono text-xs text-[var(--color-muted)] print:mt-0.5 print:text-[11px]">
                      {skill.stack}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* ── 04. 오픈소스 & 공개 도구 (PDF 2페이지 시작) ── */}
          <section
            aria-labelledby="resume-oss"
            className="mt-9 print:mt-0 print:break-before-page"
          >
            <h2
              id="resume-oss"
              className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
            >
              오픈소스 &amp; 공개 도구
            </h2>
            <ul className="mt-4 space-y-4 print:mt-3 print:space-y-3">
              {resume.openSource.map((item) => (
                <li
                  key={item.title}
                  className="break-inside-avoid grid gap-1 sm:grid-cols-[7.75rem_1fr] sm:gap-5"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-muted)] tabular-nums sm:pt-0.5">
                    {item.period}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <h3 className="text-[15px] font-bold text-[var(--color-fg)] print:text-sm">
                        {item.title}
                      </h3>
                      {item.href && item.linkLabel && (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noreferrer"
                          className="text-xs font-semibold text-[var(--color-accent)] hover:underline print:hidden"
                        >
                          {item.linkLabel}
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-[14px] leading-[1.66] text-[var(--color-secondary)] print:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ── 05. 활동 · 해커톤 · 교육 ── */}
          <section
            aria-labelledby="resume-activities"
            className="mt-9 break-inside-avoid print:mt-8"
          >
            <h2
              id="resume-activities"
              className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
            >
              활동 · 해커톤 · 교육
            </h2>
            <ul className="mt-4 space-y-4 print:mt-3 print:space-y-3">
              {resume.activities.map((item) => (
                <li
                  key={item.title}
                  className="break-inside-avoid grid gap-1 sm:grid-cols-[7.75rem_1fr] sm:gap-5"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-muted)] tabular-nums sm:pt-0.5">
                    {item.period}
                  </span>
                  <div>
                    <h3 className="text-[15px] font-bold text-[var(--color-fg)] print:text-sm">
                      {item.title}
                    </h3>
                    <p className="mt-0.5 text-[14px] leading-[1.64] text-[var(--color-secondary)] print:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* ── 06. 학력 ── */}
          <section
            aria-labelledby="resume-education"
            className="mt-9 break-inside-avoid border-t border-[var(--color-line)] pt-7 print:mt-8 print:pt-6"
          >
            <h2
              id="resume-education"
              className="text-xs font-bold tracking-wide text-[var(--color-accent)]"
            >
              학력
            </h2>
            <ul className="mt-3 space-y-2">
              {resume.education.map((e) => (
                <li
                  key={e.school}
                  className="grid gap-1 sm:grid-cols-[7.75rem_1fr] sm:gap-5"
                >
                  <span className="font-mono text-xs font-medium text-[var(--color-muted)] tabular-nums sm:pt-0.5">
                    2021.03 ~ 28.03
                  </span>
                  <div>
                    <span className="text-[15px] font-bold text-[var(--color-fg)] print:text-sm">
                      {e.school}
                    </span>
                    <span className="ml-2 text-sm text-[var(--color-secondary)]">
                      {e.major} (졸업 예정)
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        </article>
      </main>
    </div>
  );
}
