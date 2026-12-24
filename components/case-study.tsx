import { Fragment } from "react";
import BackLink from "@/components/back-link";
import ProjectVisual from "@/components/project-visual";
import ReadingLayout from "@/components/reading-layout";
import type { Project } from "@/lib/projects";

const factRow =
  "grid grid-cols-[5.5rem_minmax(0,1fr)] gap-x-4 border-b border-hairline py-3 sm:block sm:border-b-0 sm:py-0";

function ExternalLink({
  label,
  href,
  className = "",
}: {
  label: string;
  href: string;
  className?: string;
}) {
  return (
    <a
      href={href}
      target="_blank"
      data-cursor-label="Visit"
      rel="noopener noreferrer"
      className={`underline decoration-hairline underline-offset-4 transition-colors hover:decoration-accent ${className}`}
    >
      {label}
    </a>
  );
}

function ProjectHeader({ project }: { project: Project }) {
  const facts = [
    project.context ?? { term: "Type", value: project.label },
    { term: "Timeline", value: project.timeline ?? project.year },
    { term: "Role", value: project.role },
  ].filter((fact) => fact.value);

  return (
    <header className="@container mb-12 md:mb-14">
      <h1
        className={`-mt-[0.08em] -ml-[0.05em] font-display leading-none font-medium tracking-[-0.05em] text-balance ${
          project.title.length > 16
            ? "text-[clamp(2.25rem,7.6cqw,5.25rem)]"
            : "text-[clamp(2.5rem,12cqw,8.25rem)]"
        }`}
      >
        {project.title}
      </h1>
      <p className="mt-6 text-[17px] leading-snug text-pretty text-muted md:mt-7 md:text-[19px]">
        {project.summary}
      </p>
      {project.details?.map((paragraph) => (
        <p
          key={paragraph}
          className="mt-3 text-[15px] leading-relaxed text-muted"
        >
          {paragraph}
        </p>
      ))}

      <dl className="mt-8 border-t border-hairline text-[15px] sm:grid sm:grid-cols-3 sm:gap-x-8 sm:gap-y-5 sm:pt-5 xl:auto-cols-auto xl:grid-flow-col xl:grid-cols-none">
        {facts.map((fact) => (
          <div key={fact.term} className={factRow}>
            <dt className="text-muted">{fact.term}</dt>
            <dd className="sm:mt-1">{fact.value}</dd>
          </div>
        ))}
        {project.links && (
          <div className={factRow}>
            <dt className="text-muted">Links</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1 sm:mt-1 sm:flex-col">
              {project.links.map((link) => (
                <ExternalLink
                  key={link.href}
                  {...link}
                  className="sm:self-start"
                />
              ))}
            </dd>
          </div>
        )}
        {project.stack && (
          <div className={`${factRow} sm:col-span-2 xl:col-span-1`}>
            <dt className="text-muted">Tools</dt>
            <dd className="sm:mt-1">
              {project.stack.map((tool, index) => (
                <Fragment key={typeof tool === "string" ? tool : tool.label}>
                  {index > 0 && ", "}
                  {typeof tool === "string" ? tool : <ExternalLink {...tool} />}
                </Fragment>
              ))}
            </dd>
          </div>
        )}
      </dl>

      <div className="mt-10">
        <ProjectVisual project={project} showTitle={false} />
      </div>
    </header>
  );
}

export default function CaseStudy({
  project,
  back,
}: {
  project: Project;
  back: { href: string; label: string };
}) {
  const header = <ProjectHeader project={project} />;

  if (project.Content) {
    return (
      <ReadingLayout back={back} header={header}>
        <project.Content />
      </ReadingLayout>
    );
  }

  return (
    <article>
      <div className="mb-8">
        <BackLink {...back} />
      </div>
      {header}
      <p className="max-w-[62ch] border-t border-hairline pt-6 text-[14px] text-muted">
        A longer write-up with screenshots is on the way.
      </p>
    </article>
  );
}
