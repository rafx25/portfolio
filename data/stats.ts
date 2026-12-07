import { projects } from "./projects";

// The figures in the hero.
export interface Stat {
  value: string;
  label: string;
}

export const stats: Stat[] = [
  { value: "6+", label: "Years experience" },
  { value: String(projects.length), label: "Systems built" },
  { value: "~500", label: "PRAMS users" },
];
