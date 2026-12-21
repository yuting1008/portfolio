import type { Metadata } from "next";
import ProjectGallery from "@/components/project-gallery";
import { projectsIn } from "@/lib/projects";

export const metadata: Metadata = { title: "Side Quest | Sally Chen" };

export default function Page() {
  return <ProjectGallery projects={projectsIn("side-quest")} />;
}
