import Link from "next/link";
import ProjectVisual from "@/components/project-visual";
import { projectHref, type Project } from "@/lib/projects";

function Caption({ project }: { project: Project }) {
  const detail = project.confidential
    ? `${project.label} ${project.year ?? ""}`.trim() + ", confidential"
    : `${project.label} ${project.year ?? ""}`.trim();

  return (
    <p className="mt-3 flex flex-wrap gap-x-2 text-[14px] leading-snug">
      <span className="text-ink">{project.title}</span>
      <span className="text-muted" aria-hidden>
        /
      </span>
      <span className="text-muted">{detail}</span>
    </p>
  );
}

export default function ProjectGallery({ projects }: { projects: Project[] }) {
  return (
    <ul className="grid grid-cols-1 gap-12 md:gap-16 xl:grid-cols-2 xl:gap-x-5 xl:gap-y-12">
      {projects.map((project) => (
        <li key={project.slug}>
          {project.confidential ? (
            <div>
              <ProjectVisual project={project} />
              <Caption project={project} />
            </div>
          ) : (
            <Link
              href={projectHref(project)}
              data-cursor-label="View project"
              className="group block rounded-2xl"
            >
              <ProjectVisual project={project} />
              <Caption project={project} />
            </Link>
          )}
        </li>
      ))}
    </ul>
  );
}
