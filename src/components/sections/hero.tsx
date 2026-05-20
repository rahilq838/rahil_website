import { ArrowRight, MapPin } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[calc(100vh-124px)] items-center px-6 pt-8 pb-16"
    >
      <div className="relative w-full lg:max-w-[36rem]">
        <div className="inline-flex items-center gap-2 rounded-full glass px-3.5 py-1.5 text-[13px] font-medium text-foreground/90">
          <MapPin className="h-3.5 w-3.5" />
          <span>{profile.location}</span>
        </div>

        <h1 className="mt-7 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl text-gradient glow">
          {profile.name}
        </h1>
        <p className="mt-6 max-w-md text-xl leading-snug text-foreground/95 sm:text-2xl">
          {profile.headline}
        </p>
        <p className="mt-4 max-w-md text-[15px] leading-relaxed text-foreground/70">
          Flutter · Android · Windows · Mobile &amp; Desktop Application Development
        </p>

        <div className="mt-9 flex flex-wrap gap-3">
          <a href="#contact" className={buttonVariants({ size: "lg" })}>
            Get in touch
            <ArrowRight className="ml-1 h-4 w-4" />
          </a>
          <a
            href="#projects"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            View projects
          </a>
        </div>

        <div className="mt-14 flex items-center gap-2 text-[13px] text-muted-foreground">
          <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-[#19b4e6] shadow-[0_0_12px_#19b4e6] dark:bg-[#19d3ff] dark:shadow-[0_0_12px_#19d3ff]" />
          <span>Scroll to explore</span>
        </div>
      </div>
    </section>
  );
}
