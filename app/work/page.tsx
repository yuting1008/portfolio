import type { Metadata } from "next";
import ProjectGallery from "@/components/project-gallery";
import { projectsIn } from "@/lib/projects";

export const metadata: Metadata = { title: "Work | Sally Chen" };

export default function Page() {
  return <ProjectGallery projects={projectsIn("work")} />;
}
