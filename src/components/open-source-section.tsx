import { OSS_MERGED_PRS_URL, openSourceHighlights } from "@/content/open-source";
import { profile } from "@/content/profile";

export function OpenSourceSection() {
  return (
    <section
      id="open-source"
      aria-labelledby="open-source-title"
      className="border-t border-[var(--color-line)] bg-white"
    >
      <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <div>
          <h2 id="open-source-title" className="section-title text-[var(--color-fg)]">
            오픈소스 · 공개 도구
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--color-secondary)] sm:text-[15px]">
            외부 생태계 저장소의 실제 버그를 고치고, 반복되는 개발 문제를 CLI · 웹 도구로 공개합니다.
          </p>
        </div>

        <div className="mt-10 grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* 좌측: 외부 오픈소스 기여 */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-fg)] pb-3">
                <h3 className="text-base font-bold tracking-tight text-[var(--color-fg)]">
                  외부 오픈소스 기여
                </h3>
                <span className="font-mono text-xs font-semibold text-[var(--color-muted)]">
                  {openSourceHighlights.mergedCountLabel}
                </span>
              </div>

              <ul className="divide-y divide-[var(--color-line)]">
                {openSourceHighlights.externalPrs.map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block py-4 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex items-center gap-2 font-mono text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
                          <span>{item.repo}</span>
                          <span className="text-xs font-normal text-[var(--color-muted)]">
                            {item.prNumber}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                        >
                          ↗
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-secondary)]">
                        {item.summary}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2 border-t border-[var(--color-line)] pt-4">
              <a
                href={OSS_MERGED_PRS_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-fg)] sm:text-sm"
              >
                <span>외부 저장소 머지 PR 90+건 전체 보기</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>

          {/* 우측: 직접 만든 공개 도구 */}
          <div className="flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between gap-3 border-b border-[var(--color-fg)] pb-3">
                <h3 className="text-base font-bold tracking-tight text-[var(--color-fg)]">
                  직접 만든 공개 도구
                </h3>
                <span className="font-mono text-xs text-[var(--color-muted)]">
                  {openSourceHighlights.publicTools.length} tools
                </span>
              </div>

              <ul className="divide-y divide-[var(--color-line)]">
                {openSourceHighlights.publicTools.map((tool) => (
                  <li key={tool.href}>
                    <a
                      href={tool.href}
                      target="_blank"
                      rel="noreferrer"
                      className="group block py-4 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-3">
                        <span className="flex flex-wrap items-baseline gap-2.5">
                          <span className="font-mono text-sm font-semibold text-[var(--color-fg)] group-hover:text-[var(--color-accent)]">
                            {tool.name}
                          </span>
                          <span className="font-mono text-[11px] text-[var(--color-muted)]">
                            {tool.tag}
                          </span>
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-xs text-[var(--color-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--color-accent)]"
                        >
                          ↗
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[var(--color-secondary)]">
                        {tool.summary}
                      </p>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-2 border-t border-[var(--color-line)] pt-4">
              <a
                href={`${profile.github}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--color-fg)] underline decoration-[var(--color-line-strong)] underline-offset-4 hover:decoration-[var(--color-fg)] sm:text-sm"
              >
                <span>GitHub 전체 저장소 보기</span>
                <span aria-hidden="true">↗</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
