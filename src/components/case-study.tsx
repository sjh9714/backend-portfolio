import { ACCENT_THEMES } from "@/components/accent";
import { CaseDiagram } from "@/components/diagrams/case-diagram";
import { MetricChip } from "@/components/metric-chip";
import { RichText } from "@/components/rich-text";
import type { CaseStudy, ProjectAccent } from "@/content/types";

export function CaseStudySection({
  study,
  index,
  accent,
}: {
  study: CaseStudy;
  index: number;
  accent: ProjectAccent;
}) {
  const theme = ACCENT_THEMES[accent];

  return (
    <section
      id={study.id}
      aria-labelledby={`${study.id}-title`}
      className="scroll-mt-24 rounded-3xl border border-[var(--color-line)] bg-white p-6 sm:p-8 lg:p-10"
    >
      <p className={`text-sm font-bold ${theme.text}`}>
        {String(index + 1).padStart(2, "0")} · {study.domain}
      </p>

      <h3
        id={`${study.id}-title`}
        className="card-title mt-2.5 max-w-[36ch] text-balance text-[var(--color-fg)]"
      >
        {study.title}
      </h3>

      <div className="mt-8">
        <CaseDiagram id={study.id} accent={accent} caption={study.figure.caption} />
      </div>

      <div className="mt-10 divide-y divide-[var(--color-line)]">
        <Block label="문제 원인" items={study.cause} />
        <Block label="해결 과정" items={study.approach} />
        <Block label="결과" items={study.result} accentClass={theme.text} />
      </div>

      {study.metrics.length > 0 && (
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {study.metrics.map((m) => (
            <MetricChip key={m.label} metric={m} />
          ))}
        </div>
      )}
    </section>
  );
}

function Block({
  label,
  items,
  accentClass,
}: {
  label: string;
  items: string[];
  accentClass?: string;
}) {
  return (
    <div className="grid gap-3 py-6 first:pt-0 last:pb-0 md:grid-cols-[6.5rem_1fr] md:gap-8">
      <p className={`text-sm font-bold ${accentClass ?? "text-[var(--color-fg)]"}`}>{label}</p>
      <ol className="space-y-3">
        {items.map((text, i) => (
          <li
            key={text.slice(0, 24)}
            className="flex gap-3 text-base leading-[1.78] text-[var(--color-secondary)]"
          >
            <span
              aria-hidden="true"
              className="shrink-0 pt-0.5 font-mono text-xs font-bold text-[var(--color-muted)]"
            >
              {i + 1}
            </span>
            <span className="max-w-[64ch]">
              <RichText text={text} />
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
