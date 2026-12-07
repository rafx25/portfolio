"use client";

import { useState } from "react";

import type { Project } from "@/data/types";
import { projectCategories, projectCategory, type ProjectCategory } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ProjectCard } from "./project-card";

const filters = ["All", ...projectCategories] as const;

export function ProjectFilter({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const shown =
    active === "All" ? projects : projects.filter((p) => projectCategory(p) === active);

  return (
    <>
      <div
        role="group"
        aria-label="Filter projects"
        className="bg-surface mx-auto flex w-fit flex-wrap justify-center gap-2 rounded-lg p-1.5"
      >
        {filters.map((filter) => (
          <button
            key={filter}
            type="button"
            aria-pressed={active === filter}
            onClick={() => setActive(filter)}
            className={cn(
              "rounded-md px-4 py-2.5 text-sm transition-colors",
              active === filter
                ? "bg-accent text-accent-foreground font-bold"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {filter}
          </button>
        ))}
      </div>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {shown.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </>
  );
}
