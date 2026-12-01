import Link from "next/link";
import { ACCENT_THEMES } from "@/components/accent";
import { DeviceFrame } from "@/components/device-frame";
import { RichText } from "@/components/rich-text";
import type { Project } from "@/content/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const theme = ACCENT_THEMES[project.accent];
  const screens = project.service.demo?.screens ?? [];
  const firstScreen = screens[0];
  const isMobileApp = Boolean(firstScreen && firstScreen.height > firstScreen.width);
  const previewScreens = isMobileApp ? screens.slice(0, 2) : screens.slice(0, 1);

  return (
    <article className="group rounded-3xl border border-[var(--color-line)] bg-white transition-colors hover:border-[var(--color-line-strong)]">
      <Link
        href={`/projects/${project.slug}`}
        className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 lg:p-10"
      >
        {/* 좌측: 제품 스토리 · 핵심 성과 */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-xs font-bold text-[var(--color-muted)]">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${theme.badgeBg} ${theme.badgeText}`}
              >
                {project.domain}
              </span>
            </div>

            {project.award && (
              <p className="mt-3 text-sm font-semibold text-[var(--color-secondary)]">
                {project.award}
              </p>
            )}

            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--color-fg)] group-hover:text-[var(--color-accent)] sm:text-3xl">
              {project.name}
            </h3>

            <p className="mt-3 text-base leading-[1.75] text-[var(--color-secondary)]">
              <RichText text={project.story.tagline} />
            </p>

            <dl className="mt-6 grid grid-cols-2 gap-3 border-t border-[var(--color-line)] pt-5">
              {project.story.highlights.map((h) => (
                <div key={h.label} className="rounded-xl bg-[var(--color-surface)] px-4 py-3.5">
                  <dt className="text-xs font-medium text-[var(--color-muted)]">{h.label}</dt>
                  <dd className="mt-1 font-mono text-sm font-bold text-[var(--color-fg)] sm:text-[15px]">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-6 flex items-center justify-between pt-2">
            <span className="text-xs font-medium text-[var(--color-muted)]">
              {project.period} · {project.role}
            </span>
            <span
              className={`inline-flex items-center gap-1 text-sm font-bold ${theme.text} transition-transform group-hover:translate-x-1`}
            >
              <span>자세히 보기</span>
              <span aria-hidden="true">→</span>
            </span>
          </div>
        </div>

        {/* 우측: 프로젝트 포인트 배경 위의 실제 디바이스 목업 */}
        <div
          className={`flex items-center justify-center rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${theme.stageBg} ${theme.stageBorder}`}
        >
          {isMobileApp ? (
            <div className="flex items-end justify-center gap-4 sm:gap-6">
              {previewScreens.map((screen, idx) => (
                <div
                  key={screen.base}
                  className={idx === 1 ? "hidden translate-y-2 sm:block" : undefined}
                >
                  <DeviceFrame screen={screen} compact priority={index === 0 && idx === 0} />
                </div>
              ))}
            </div>
          ) : previewScreens[0] ? (
            <div className="w-full max-w-[540px]">
              <DeviceFrame
                screen={previewScreens[0]}
                urlLabel={project.slug}
                compact
                priority={index === 0}
              />
            </div>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
