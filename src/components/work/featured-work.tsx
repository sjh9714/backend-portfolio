import { visibleProjects } from "@/content/projects";
import { ProjectCard } from "./project-card";

export function FeaturedWork() {
  return (
    <section id="work" aria-labelledby="work-title" className="mx-auto max-w-6xl scroll-mt-20 px-6 py-16 sm:py-20">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="work-title" className="section-title text-[var(--color-fg)]">
          프로젝트
        </h2>
        <span className="font-mono text-xs font-semibold text-[var(--color-muted)]">
          {visibleProjects.length} Projects
        </span>
      </div>

      <div className="mt-8 space-y-8">
        {visibleProjects.map((project, i) => (
          <ProjectCard key={project.slug} project={project} index={i} />
        ))}
      </div>
    </section>
  );
}
