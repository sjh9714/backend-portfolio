import type { Metric } from "@/content/types";

const EVIDENCE_LABEL = { measured: "측정", verified: "검증" } as const;

export function MetricChip({ metric }: { metric: Metric }) {
  const measured = metric.evidence === "measured";

  return (
    <a
      href={metric.source.href}
      target="_blank"
      rel="noreferrer"
      title={`${EVIDENCE_LABEL[metric.evidence]} 근거: ${metric.source.label}${metric.condition ? ` · ${metric.condition}` : ""}`}
      className="group flex flex-col justify-between gap-2 rounded-2xl border border-[var(--color-line)] bg-white p-5 transition-colors hover:border-[var(--color-accent)]"
    >
      <span className="flex items-center justify-between gap-2">
        <span className="flex items-center gap-2">
          <span
            className={`rounded-full px-2 py-0.5 font-mono text-[11px] font-semibold ${
              measured
                ? "bg-[var(--color-fg)] text-white"
                : "bg-[var(--color-surface-alt)] text-[var(--color-secondary)]"
            }`}
          >
            {EVIDENCE_LABEL[metric.evidence]}
          </span>
          <span className="text-xs font-medium text-[var(--color-secondary)]">{metric.label}</span>
        </span>
        <span
          aria-hidden="true"
          className="text-xs text-[var(--color-muted)] group-hover:text-[var(--color-accent)]"
        >
          ↗
        </span>
      </span>

      <span className="mt-1 font-mono text-xl font-bold tracking-tight text-[var(--color-fg)] sm:text-2xl">
        {metric.before && (
          <>
            <span className="font-normal text-[var(--color-muted)]">{metric.before}</span>
            <span className="mx-2 text-[var(--color-muted)]">→</span>
          </>
        )}
        <span className="group-hover:text-[var(--color-accent)]">{metric.after}</span>
        {metric.delta && (
          <span className="ml-2 text-sm text-[var(--color-accent)]">{metric.delta}</span>
        )}
      </span>

      {metric.condition && (
        <span className="text-xs leading-relaxed text-[var(--color-muted)]">
          {metric.condition}
        </span>
      )}
    </a>
  );
}
