import { AppWindow, Server, Smartphone } from "lucide-react";

import { services } from "@/data/services";
import { Section } from "@/components/ui/section";

const icons = { server: Server, browser: AppWindow, phone: Smartphone };

export function Services() {
  return (
    <Section
      id="services"
      eyebrow="Services"
      title="What I do"
      description="Mostly backend work, but I build the screens too."
    >
      <ul className="grid gap-6 md:grid-cols-3">
        {services.map((service) => {
          const Icon = icons[service.icon];

          return (
            <li
              key={service.title}
              className="reveal bg-surface border-accent flex flex-col gap-4 rounded-xl border-b-4 p-8"
            >
              <span className="bg-surface-muted text-accent inline-flex size-13 items-center justify-center rounded-lg">
                <Icon className="size-6" aria-hidden />
              </span>
              <h3 className="text-xl font-bold">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">{service.description}</p>
              <p className="text-accent mt-auto text-sm">{service.technologies}</p>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
