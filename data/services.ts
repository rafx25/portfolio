// The Services section on the home page.
export interface Service {
  title: string;
  description: string;
  technologies: string;
  icon: "server" | "browser" | "phone";
}

export const services: Service[] = [
  {
    title: "Backend & APIs",
    description:
      "REST APIs, approval workflows, single sign-on, two-factor sign-in, role-based access and audit logs.",
    technologies: "PHP · Slim · Laravel · MySQL",
    icon: "server",
  },
  {
    title: "Web applications",
    description:
      "Internal systems people use every day: forms, dashboards, reports, Excel import and printed government forms.",
    technologies: "React · TypeScript · Inertia · Tailwind CSS",
    icon: "browser",
  },
  {
    title: "Mobile & desktop",
    description:
      "A React Native app for the HRIS, and an offline Electron app with an installer and a USB build.",
    technologies: "React Native · Expo · Electron",
    icon: "phone",
  },
];
