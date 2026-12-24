import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CaseStudy from "@/components/case-study";
import { findProject, projectsIn } from "@/lib/projects";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectsIn("side-quest").map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = findProject("side-quest", (await params).slug);
  return { title: project ? `Sally Chen | ${project.title}` : "Sally Chen" };
}

export default async function Page({ params }: Props) {
  const project = findProject("side-quest", (await params).slug);
  if (!project) notFound();

  return (
    <CaseStudy
      project={project}
      back={{ href: "/side-quest", label: "Side Quest" }}
    />
  );
}
