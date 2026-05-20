import { IdeChrome } from "@/components/ide/ide-chrome";
import { SiteFooter } from "@/components/site-footer";
import { About } from "@/components/sections/about";
import { Contact } from "@/components/sections/contact";
import { Education } from "@/components/sections/education";
import { Experience } from "@/components/sections/experience";
import { Hero } from "@/components/sections/hero";
import { Projects } from "@/components/sections/projects";
import { Skills } from "@/components/sections/skills";

export default function Home() {
  return (
    <>
      <IdeChrome />
      {/* pt: title 28 + menu 24 + toolbar 36 + tabs 36 = 124px ; pb: status 24px */}
      <main className="relative z-10 pt-[124px] pb-[24px]">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Education />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
