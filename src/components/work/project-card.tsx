import Link from "next/link";
import { DeviceFrame } from "@/components/device-frame";
import { RichText } from "@/components/rich-text";
import type { Project } from "@/content/types";

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const screens = project.service.demo?.screens ?? [];
  const firstScreen = screens[0];
  const isMobileApp = Boolean(firstScreen && firstScreen.height > firstScreen.width);
  const previewScreens = isMobileApp ? screens.slice(0, 2) : screens.slice(0, 1);

  return (
    <article className="group py-12 first:pt-10 last:pb-4 sm:py-16">
      <Link
        href={`/projects/${project.slug}`}
        className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12"
      >
        {/* 좌측: 담백한 에디토리얼 정보 계층 */}
        <div className="flex flex-col justify-between lg:col-span-5">
          <div>
            <p className="text-xs font-medium text-[var(--color-muted)]">
              <span className="font-mono">{project.period}</span>
              <span aria-hidden="true" className="mx-1.5">
                ·
              </span>
              <span>{project.domain}</span>
            </p>

            <h3 className="mt-2.5 text-2xl font-bold tracking-tight text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-accent)] sm:text-[30px]">
              {project.name}
            </h3>

            {project.award && (
              <p className="mt-1.5 text-sm font-medium text-[var(--color-muted)]">
                {project.award}
              </p>
            )}

            <p className="mt-4 text-[15px] leading-[1.78] text-[var(--color-secondary)] sm:text-base">
              <RichText text={project.story.tagline} />
            </p>

            <dl className="mt-7 grid grid-cols-2 gap-6 border-t border-[var(--color-line)] pt-5">
              {project.story.highlights.map((h) => (
                <div key={h.label}>
                  <dt className="text-xs font-medium text-[var(--color-muted)]">{h.label}</dt>
                  <dd className="mt-1 font-mono text-sm font-semibold text-[var(--color-fg)] sm:text-[15px]">
                    {h.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="mt-7 flex items-center justify-between border-t border-[var(--color-line)] pt-4">
            <span className="text-xs text-[var(--color-muted)]">{project.role}</span>
            <span className="inline-flex items-center gap-1 text-sm font-semibold text-[var(--color-fg)] transition-colors group-hover:text-[var(--color-accent)]">
              <span>자세히 보기</span>
              <span
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </div>
        </div>

        {/* 우측: 뉴트럴 스튜디오 배경 위의 실제 제품 화면 */}
        <div className="flex items-center justify-center rounded-lg border border-[#E6E8EC] bg-[#F6F7F9] p-6 sm:p-8 lg:col-span-7">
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
            <div className="w-full max-w-[580px]">
              <DeviceFrame screen={previewScreens[0]} compact priority={index === 0} />
            </div>
          ) : null}
        </div>
      </Link>
    </article>
  );
}
