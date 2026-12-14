import { notFound } from "next/navigation";
import ProjectHero from "@/components/project/Hero";
import Overview from "@/components/project/Overview";
import Problem from "@/components/project/Problem";
import Solves from "@/components/project/Solves";
import Architecture from "@/components/project/Architecture";
import Walkthrough from "@/components/project/Walkthrough";
import { getProject, getProjects } from "@/data/projects";

export function generateStaticParams() {
  return getProjects()
    .filter((project) => !project.comingSoon)
    .map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    return { title: "Project" };
  }

  return {
    title: `${project.title} — Aiza Shafqat`,
    description: project.subtitle,
  };
}

export default async function ProjectPage({ params }) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <>
      <ProjectHero project={project} />
      {project.overview && <Overview project={project} />}
      {project.problem && <Problem project={project} />}
      {project.solves && <Solves project={project} />}
      {project.architecture && <Architecture project={project} />}
      {project.walkthrough && <Walkthrough project={project} />}
    </>
  );
}
