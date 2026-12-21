import Link from "next/link";
import ProjectVisual from "@/components/project-visual";
import type { Project } from "@/lib/projects";

export default function CaseStudy({
  project,
  back,
}: {
  project: Project;
  back: { href: string; label: string };
}) {
  const facts = [
    { term: "Type", value: project.label },
    project.year && { term: "Year", value: project.year },
    project.stack && { term: "Built with", value: project.stack.join(", ") },
  ].filter(Boolean) as { term: string; value: string }[];

  return (
    <article>
      <Link
        href={back.href}
        className="text-[14px] text-muted transition-colors hover:text-ink"
      >
        Back to {back.label}
      </Link>

      <header className="mt-8 mb-10 grid gap-8 md:mb-14 md:grid-cols-[1fr_280px] md:items-end">
        <h1 className="font-display text-[clamp(2.25rem,6vw,4.25rem)] leading-[1.02] font-medium tracking-[-0.03em] text-balance">
          {project.title}
        </h1>
        <dl className="grid grid-cols-[88px_1fr] gap-x-4 gap-y-2 text-[14px]">
          {facts.map((fact) => (
            <div key={fact.term} className="contents">
              <dt className="text-muted">{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </header>

      <ProjectVisual project={project} showTitle={false} />

      <div className="mt-12 max-w-[62ch] md:mt-16">
        <p className="text-[clamp(1.25rem,2.2vw,1.5rem)] leading-snug text-balance">
          {project.summary}
        </p>
        {project.details?.map((paragraph) => (
          <p
            key={paragraph}
            className="mt-5 text-[16px] leading-relaxed text-muted"
          >
            {paragraph}
          </p>
        ))}
        {project.links && (
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-[15px]">
            {project.links.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  data-cursor-label="Visit"
                  rel="noopener noreferrer"
                  className="underline decoration-hairline underline-offset-4 transition-colors hover:decoration-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="mt-12 border-t border-hairline pt-6 text-[14px] text-muted">
          A longer write-up with screenshots is on the way.
        </p>
      </div>
    </article>
  );
}
