import React from "react";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import { SiteHeader } from "@/components/layout/site-header";
import { ProjectCard } from "@/components/projects/project-card";
import { ProjectFilter } from "@/components/projects/project-filter";
import { Hero } from "@/components/sections/hero";
import { featuredProjects, projectCategory } from "@/data/projects";
import { site } from "@/lib/site";

vi.mock("next/navigation", () => ({
  usePathname: () => "/",
}));

vi.mock("next-themes", () => ({
  useTheme: () => ({
    resolvedTheme: "dark",
    setTheme: vi.fn(),
  }),
}));

vi.mock("next/link", () => ({
  default: ({
    href,
    children,
    ...props
  }: React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
    children: React.ReactNode;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  ),
}));

vi.mock("next/image", () => ({
  default: (
    props: React.ImgHTMLAttributes<HTMLImageElement> & {
      alt: string;
      src: string;
      fill?: boolean;
      priority?: boolean;
      sizes?: string;
    },
  ) => {
    const { alt, src, fill, priority, sizes, ...imageProps } = props;

    void fill;
    void priority;
    void sizes;

    return React.createElement("img", { alt, src, ...imageProps });
  },
}));

describe("teal folio design", () => {
  it("puts the round portrait beside the intro, with hire and CV actions", () => {
    render(<Hero />);

    const heading = screen.getByRole("heading", { level: 1, name: site.name });
    const portrait = screen.getByAltText(`${site.name}, ${site.role}`);

    expect(heading.closest("section")).toHaveClass("min-h-[calc(100svh-4rem)]");
    expect(portrait).toHaveAttribute("src", "/portrait.jpg");
    expect(portrait.parentElement).toHaveClass("rounded-full");
    expect(screen.getByRole("link", { name: "Hire me" })).toHaveAttribute(
      "href",
      "/#contact",
    );
    expect(screen.getByRole("link", { name: "Download CV" })).toHaveAttribute(
      "href",
      "/resume.pdf",
    );
  });

  it("shows the accent wordmark and a hire button in the header", () => {
    render(<SiteHeader />);

    expect(screen.getByRole("navigation", { name: "Main" })).toBeInTheDocument();
    expect(screen.getByLabelText(`${site.shortName} home`)).toHaveClass("text-accent");
    expect(screen.getByRole("link", { name: "Hire me" })).toHaveAttribute(
      "href",
      "/#contact",
    );
  });

  it("keeps project cards screenshot-forward and case-study oriented", () => {
    const project = featuredProjects.find((p) => p.screenshots.length > 0);
    if (!project) throw new Error("Expected a featured project with a screenshot");
    const shot = project.screenshots[0];
    if (!shot) throw new Error("Expected a screenshot");

    render(<ProjectCard project={project} />);

    const card = screen
      .getByRole("heading", { level: 3, name: project.name })
      .closest("article");

    expect(card).toHaveClass("rounded-xl", "shadow-sm");
    expect(screen.getByAltText(shot.alt)).toHaveClass("h-56", "sm:h-64");
    expect(screen.getByText("Read more")).toHaveClass("rounded-full");
  });

  it("filters the featured projects by category", async () => {
    render(<ProjectFilter projects={featuredProjects} />);

    fireEvent.click(screen.getByRole("button", { name: "Mobile" }));

    expect(screen.getByRole("button", { name: "Mobile" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    expect(screen.getAllByRole("article")).toHaveLength(
      featuredProjects.filter((p) => projectCategory(p) === "Mobile").length,
    );
    expect(screen.getByRole("heading", { name: "PRAMS Mobile" })).toBeInTheDocument();
  });
});
