import Image from "next/image";
import Link from "next/link";
import { Mail } from "lucide-react";

import { site, isPlaceholder } from "@/lib/site";
import { stats } from "@/data/stats";
import { Container } from "@/components/ui/container";
import { buttonStyles } from "@/components/ui/button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/icons";
import { TypingFigure } from "@/components/ui/illustrations";

export function Hero() {
  const socials = [
    { href: site.github, label: "GitHub", Icon: GithubIcon },
    { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon },
    { href: `mailto:${site.email}`, label: "Email", Icon: Mail },
  ].filter((s) => !isPlaceholder(s.href.replace("mailto:", "")));

  return (
    <section
      id="home"
      className="relative isolate flex min-h-[calc(100svh-4rem)] scroll-mt-16 items-center overflow-hidden py-12 sm:py-16"
      aria-labelledby="hero-heading"
    >
      {/* Soft teal glow behind the headline. */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_18%_45%,var(--accent-subtle),transparent_45%)]"
        aria-hidden
      />

      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="min-w-0">
            <p className="text-muted-foreground text-xl">Hi, I am</p>
            <h1
              id="hero-heading"
              className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl"
            >
              {site.name}
            </h1>
            <p className="text-accent mt-3 text-4xl leading-tight font-black tracking-tight sm:text-6xl">
              {site.role}
            </p>

            <p className="text-muted-foreground mt-5 max-w-xl text-base leading-relaxed sm:text-lg">
              {site.intro}
            </p>

            <ul className="mt-6 flex gap-3" aria-label="Profiles">
              {socials.map(({ href, label, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target={href.startsWith("mailto:") ? undefined : "_blank"}
                    rel="noreferrer noopener"
                    aria-label={label}
                    className="border-border-strong text-foreground hover:border-accent hover:text-accent inline-flex size-11 items-center justify-center rounded-full border transition-colors"
                  >
                    <Icon className="size-4" aria-hidden />
                  </a>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/#contact" className={buttonStyles()}>
                Hire me
              </Link>
              <a
                href="/resume.pdf"
                className={buttonStyles({ variant: "secondary" })}
              >
                Download CV
              </a>
            </div>

            <dl className="bg-surface mt-10 inline-grid grid-cols-3 rounded-lg">
              {stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-border flex flex-col border-r px-4 py-4 last:border-r-0 sm:px-6"
                >
                  <dt className="text-muted-foreground order-2 mt-1 text-sm font-bold">
                    {stat.label}
                  </dt>
                  <dd className="text-accent order-1 text-2xl font-black">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative mx-auto grid w-full max-w-md place-items-center py-6">
            <svg
              viewBox="0 0 200 200"
              className="dev-spin pointer-events-none absolute inset-0 m-auto w-full"
              aria-hidden
            >
              <circle
                cx="100"
                cy="100"
                r="98"
                fill="none"
                strokeWidth="0.6"
                strokeDasharray="2 6"
                className="stroke-accent"
              />
            </svg>

            <div className="bg-surface-muted ring-surface relative aspect-square w-[88%] overflow-hidden rounded-full shadow-[0_0_80px_color-mix(in_oklch,var(--accent)_28%,transparent)] ring-8">
              <Image
                src="/portrait.jpg"
                alt={`${site.name}, ${site.role}`}
                fill
                sizes="(min-width: 1024px) 400px, 80vw"
                priority
                className="object-cover"
              />
            </div>

            <Link
              href="/projects/prams-mobile"
              className="dev-float bg-surface border-border hover:border-accent absolute bottom-2 left-0 flex items-center gap-3 rounded-xl border py-3 pr-4 pl-3 shadow-lg transition-colors"
            >
              <TypingFigure />
              <span>
                <span className="text-muted-foreground flex items-center gap-2 text-xs">
                  <span className="dev-pulse bg-accent size-2 rounded-full" aria-hidden />
                  Currently building
                </span>
                <span className="mt-1 block font-bold">PRAMS Mobile</span>
              </span>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
