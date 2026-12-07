import { Hero } from "@/components/sections/hero";
import { Services } from "@/components/sections/services";
import { Projects } from "@/components/sections/projects";
import { About } from "@/components/sections/about";
import { Experience } from "@/components/sections/experience";
import { Skills } from "@/components/sections/skills";
import { SourceCode } from "@/components/sections/source-code";
import { Contact } from "@/components/sections/contact";
import { PersonJsonLd } from "@/components/seo/json-ld";

export default function HomePage() {
  return (
    <>
      <PersonJsonLd />
      <Hero />
      <Services />
      <About />
      <Projects />
      <Experience />
      <Skills />
      <SourceCode />
      <Contact />
    </>
  );
}
