import type { Metadata } from "next";

import { projects } from "@/data/projects";
import { Container } from "@/components/ui/container";
import { ProjectCard } from "@/components/projects/project-card";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Systems I built at DOLE Region IV-A: the HRIS and its mobile app, permit and certificate applications, TUPAD biometrics and reporting. Plus a side project for a local church.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  return (
    <div className="py-14 sm:py-20">
      <Container>
        <header className="max-w-2xl">
          <p className="text-accent font-mono text-xs tracking-widest uppercase">
            Projects
          </p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
            All projects
          </h1>
        </header>

        <div className="mt-12 grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Container>
    </div>
  );
}
