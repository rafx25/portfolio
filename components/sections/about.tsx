import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/ui/section";
import { buttonStyles } from "@/components/ui/button";
import { DeskScene } from "@/components/ui/illustrations";

export function About() {
  return (
    <Section id="about" eyebrow="About" title="About me">
      <div className="grid items-center gap-12 lg:grid-cols-2">
        <div className="reveal bg-surface rounded-2xl p-6">
          <DeskScene />
        </div>

        <div className="reveal text-muted-foreground space-y-4">
          <p className="text-base leading-7 sm:text-lg">
            I started as a data encoder at a testing laboratory in 2015. A few years in, I
            helped build the records system that replaced our Excel files, and I&rsquo;ve
            been doing development ever since.
          </p>
          <p className="text-sm leading-7 sm:text-base">
            Since 2023 I&rsquo;ve been at DOLE Region IV-A, building and maintaining the
            office&rsquo;s internal systems: the HRIS, permit and certificate
            applications, biometrics for TUPAD, and reporting for the provinces. I work
            mostly in PHP and MySQL (Slim, plain PHP), and lately Laravel with React and
            React Native.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-4">
            <a href="/resume.pdf" className={buttonStyles()}>
              Download CV
            </a>
            <Link
              href="/about"
              className="text-accent inline-flex items-center gap-1.5 text-sm font-medium underline-offset-4 hover:underline"
            >
              More about me
              <ArrowRight className="size-4" aria-hidden />
            </Link>
          </div>
        </div>
      </div>
    </Section>
  );
}
