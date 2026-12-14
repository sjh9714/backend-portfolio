import { visibleProjects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function FeaturedWork() {
  return (
    <section
      id="work"
      aria-labelledby="work-title"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-20"
    >
      <div className="flex items-baseline justify-between gap-4 pb-8">
        <h2 id="work-title" className="section-title text-[var(--color-fg)]">
          프로젝트
        </h2>
        <span className="font-mono text-xs text-[var(--color-muted)]">
          {visibleProjects.length} projects
        </span>
      </div>

      <div className="divide-y divide-[var(--color-line)] border-t border-[var(--color-line)]">
        {visibleProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
