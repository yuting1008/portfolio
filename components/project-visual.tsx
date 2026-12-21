import { Lock } from "lucide-react";
import CoverMedia from "@/components/cover-media";
import type { Project } from "@/lib/projects";

function meshGradient({ blobs }: Project["palette"]) {
  return blobs
    .map(
      ({ color, at }) =>
        `radial-gradient(at ${at}, ${color} 0px, transparent 58%)`
    )
    .join(", ");
}

const frame =
  "relative isolate aspect-[4/3] w-full overflow-hidden rounded-2xl sm:aspect-[16/9]";

const drift =
  "transition-transform duration-[1200ms] ease-out motion-safe:group-hover:translate-x-[3%] motion-safe:group-hover:-translate-y-[2%]";

export default function ProjectVisual({
  project,
  showTitle = true,
}: {
  project: Project;
  showTitle?: boolean;
}) {
  if (project.cover) {
    return (
      <div className={`${frame} bg-hairline`}>
        <CoverMedia cover={project.cover} />
      </div>
    );
  }

  return (
    <div
      className={`grain ${frame}`}
      style={{ backgroundColor: project.palette.base }}
    >
      <div
        aria-hidden
        className={`absolute -inset-[8%] ${drift} ${
          project.confidential ? "blur-2xl" : ""
        }`}
        style={{ backgroundImage: meshGradient(project.palette) }}
      />
      {showTitle && (
        <div className="relative z-10 flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-white">
          {project.confidential && (
            <Lock
              className="h-5 w-5 opacity-70"
              strokeWidth={1.75}
              aria-hidden
            />
          )}
          <h2 className="font-display text-[clamp(1.75rem,4.6vw,3.5rem)] xl:text-[clamp(1.75rem,2.6vw,2.75rem)] leading-[1.05] font-medium tracking-[-0.025em] text-balance">
            {project.title}
          </h2>
        </div>
      )}
    </div>
  );
}
