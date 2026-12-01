"use client";

import { useState } from "react";
import { ACCENT_THEMES } from "@/components/accent";
import { DeviceFrame } from "@/components/device-frame";
import { ArchitectureDiagram } from "@/components/diagrams/architecture-diagram";
import { Photo } from "@/components/photo";
import { RichText } from "@/components/rich-text";
import type { Project } from "@/content/types";

export function ProductStorySection({ project }: { project: Project }) {
  const { story, service, accent } = project;
  const theme = ACCENT_THEMES[accent];
  const showcase = story.showcase ?? [];
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = showcase[activeIndex] ?? showcase[0];

  const move = (delta: number) => {
    if (showcase.length <= 1) return;
    setActiveIndex((prev) => (prev + delta + showcase.length) % showcase.length);
  };

  return (
    <div className="space-y-20">
      {/* ── 01. 배경 ── */}
      <section aria-label="서비스" className="border-t border-[var(--color-line)] pt-14">
        <p className={`text-sm font-bold ${theme.text}`}>01 배경</p>
        <h2 className="section-title mt-3 max-w-[26ch] text-balance text-[var(--color-fg)]">
          {story.problemHeadline}
        </h2>

        <div className="mt-5 max-w-[64ch] space-y-3 text-base leading-[1.82] text-[var(--color-secondary)] sm:text-[17px]">
          {story.problemSummary.map((p) => (
            <p key={p.slice(0, 24)}>
              <RichText text={p} />
            </p>
          ))}
        </div>

        {/* 발표자료 · 문제 정의 핵심 카드 */}
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {story.insights.map((ins) => (
            <div
              key={ins.title}
              className="flex flex-col justify-between rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6"
            >
              <div>
                <p className="text-xs font-semibold text-[var(--color-muted)]">{ins.tag}</p>
                {ins.stat && (
                  <p className={`mt-2.5 font-mono text-2xl font-bold tracking-tight ${theme.text}`}>
                    {ins.stat}
                  </p>
                )}
                <h3 className="mt-2.5 text-[17px] font-bold leading-snug text-[var(--color-fg)]">
                  {ins.title}
                </h3>
                <p className="mt-2 text-[15px] leading-[1.7] text-[var(--color-secondary)]">
                  <RichText text={ins.detail} />
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* ── 02. 주요 화면 ── */}
        <div className="mt-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className={`text-sm font-bold ${theme.text}`}>02 주요 화면</p>
              <h2 className="card-title mt-2 text-[var(--color-fg)]">사용자 흐름과 구현 화면</h2>
            </div>

            <ol
              aria-label="사용자 흐름"
              className="flex flex-wrap items-center gap-1.5 text-xs text-[var(--color-secondary)]"
            >
              {service.flow.map((step, idx) => (
                <li key={step} className="flex items-center gap-1.5">
                  {idx > 0 && (
                    <span aria-hidden="true" className="text-[var(--color-muted)]">
                      →
                    </span>
                  )}
                  <span className="rounded-full border border-[var(--color-line)] bg-white px-2.5 py-1 font-medium">
                    {step}
                  </span>
                </li>
              ))}
            </ol>
          </div>

          {activeItem ? (
            <div className="mt-8 overflow-hidden rounded-3xl border border-[var(--color-line)] bg-white">
              <div className="grid items-center gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:p-10">
                {/* 좌측: 카운터 + 좌우 화살표 + 큰 본문 + 실화면 미니 썸네일 스트립 */}
                <div className="flex flex-col justify-between lg:col-span-5">
                  <div>
                    <div className="flex items-center justify-between border-b border-[var(--color-line)] pb-4">
                      <span className="font-mono text-sm font-bold text-[var(--color-fg)]">
                        {String(activeIndex + 1).padStart(2, "0")} /{" "}
                        {String(showcase.length).padStart(2, "0")}{" "}
                        <span className={`ml-1.5 font-sans ${theme.text}`}>{activeItem.tab}</span>
                      </span>

                      {showcase.length > 1 && (
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => move(-1)}
                            aria-label="이전 화면"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-white text-sm font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)] hover:bg-[var(--color-surface)]"
                          >
                            ←
                          </button>
                          <button
                            type="button"
                            onClick={() => move(1)}
                            aria-label="다음 화면"
                            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--color-line-strong)] bg-white text-sm font-semibold text-[var(--color-fg)] transition-colors hover:border-[var(--color-fg)] hover:bg-[var(--color-surface)]"
                          >
                            →
                          </button>
                        </div>
                      )}
                    </div>

                    <h3 className="mt-6 text-xl font-bold leading-snug text-[var(--color-fg)] sm:text-2xl">
                      {activeItem.title}
                    </h3>
                    <p className="mt-4 text-base leading-[1.8] text-[var(--color-secondary)]">
                      <RichText text={activeItem.description} />
                    </p>
                  </div>

                  {/* 실제 화면 미니 썸네일 스위처 */}
                  {showcase.length > 1 && (
                    <div className="mt-8">
                      <p className="mb-2.5 text-xs font-semibold text-[var(--color-muted)]">
                        다른 화면 눌러보기
                      </p>
                      <div
                        role="tablist"
                        aria-label="핵심 기능 화면 전환"
                        className="grid gap-2.5"
                        style={{
                          gridTemplateColumns: `repeat(${Math.min(showcase.length, 5)}, minmax(0, 1fr))`,
                        }}
                      >
                        {showcase.map((item, idx) => {
                          const selected = idx === activeIndex;
                          const isPortrait = item.screen.height > item.screen.width;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              role="tab"
                              aria-selected={selected}
                              onClick={() => setActiveIndex(idx)}
                              className={`group overflow-hidden rounded-xl border bg-[var(--color-surface)] p-1.5 text-left transition-all ${
                                selected
                                  ? `border-[var(--color-fg)] ring-2 ring-[var(--color-fg)]/15`
                                  : "border-[var(--color-line)] hover:-translate-y-0.5 hover:border-[var(--color-line-strong)]"
                              }`}
                            >
                              <div
                                className={`overflow-hidden rounded-lg bg-white ${
                                  isPortrait ? "aspect-[390/520]" : "aspect-[16/10]"
                                }`}
                              >
                                <Photo
                                  base={item.screen.base}
                                  alt={`${project.name} ${item.tab} 화면 미리보기 이미지`}
                                  width={item.screen.width}
                                  height={item.screen.height}
                                  sizes="120px"
                                  className={`h-full w-full object-cover object-top transition-opacity ${
                                    selected ? "opacity-100" : "opacity-75 group-hover:opacity-100"
                                  }`}
                                />
                              </div>
                              <span
                                className={`mt-1.5 block truncate text-center text-xs font-semibold ${
                                  selected
                                    ? "text-[var(--color-fg)]"
                                    : "text-[var(--color-muted)] group-hover:text-[var(--color-fg)]"
                                }`}
                              >
                                {item.tab}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>

                {/* 우측: 대형 디바이스 목업 무대 */}
                <div
                  className={`flex flex-col items-center justify-center rounded-2xl border p-6 sm:p-8 lg:col-span-7 ${theme.stageBg} ${theme.stageBorder}`}
                >
                  <figure className="w-full">
                    <DeviceFrame screen={activeItem.screen} urlLabel={project.slug} />
                    <figcaption className="mt-4 text-center text-sm leading-relaxed text-[var(--color-secondary)]">
                      {activeItem.screen.caption}
                    </figcaption>
                  </figure>
                </div>
              </div>
            </div>
          ) : (
            service.noDemo && (
              <div className="mt-6 rounded-2xl border border-[var(--color-line)] bg-[var(--color-surface)] p-6 text-base leading-relaxed text-[var(--color-secondary)]">
                {service.noDemo}
              </div>
            )
          )}
        </div>
      </section>

      {/* ── 03. 시스템 구조 (시각 아키텍처 + 도메인 · 상태 설계) ── */}
      <section aria-label="전체 구조" className="border-t border-[var(--color-line)] pt-14">
        <p className={`text-sm font-bold ${theme.text}`}>03 시스템 구조</p>
        <h2 className="card-title mt-2 text-[var(--color-fg)]">아키텍처</h2>

        <div className="mt-8">
          <ArchitectureDiagram slug={project.slug} accent={accent} />
        </div>

        {story.domainDiagrams && story.domainDiagrams.length > 0 && (
          <div className="mt-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-lg font-bold tracking-tight text-[var(--color-fg)] sm:text-xl">
                도메인 · 상태 설계
              </h3>
              <span className="font-mono text-xs font-semibold text-[var(--color-muted)]">
                Schema &amp; Lifecycle
              </span>
            </div>

            <div className="mt-5 space-y-6">
              {story.domainDiagrams.map((diagram) => (
                <figure key={diagram.src} className="m-0">
                  <div className="overflow-hidden rounded-2xl border border-[var(--color-line)] bg-white shadow-[0_8px_28px_-20px_rgba(15,23,42,0.16)]">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={diagram.src}
                      alt={diagram.alt}
                      width={diagram.width}
                      height={diagram.height}
                      loading="lazy"
                      decoding="async"
                      className="block h-auto w-full"
                    />
                  </div>
                  <figcaption className="mt-3 text-center text-xs leading-relaxed text-[var(--color-muted)] sm:text-sm">
                    {diagram.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
