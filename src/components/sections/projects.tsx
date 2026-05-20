import { ArrowUpRight } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function Projects() {
  return (
    <SectionShell
      id="projects"
      side="center"
      file="projects.dart"
      className="Projects"
      fields={[
        { type: "int", name: "shipped", value: String(profile.projects.length) },
        { type: "List<String>", name: "stack", value: "['Flutter', 'Android', 'Firebase']" },
      ]}
    >
      <div className="mt-2 grid gap-4 sm:grid-cols-2 text-left">
        {profile.projects.map((p) => {
          const inner = (
            <div className="glass-strong rounded-2xl p-6 h-full flex flex-col gap-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="flex items-start justify-between gap-2">
                <h3 className="text-[17px] font-semibold leading-snug text-foreground">{p.name}</h3>
                {p.href && (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                )}
              </div>
              <p className="prose-body-sm text-foreground/90">
                {p.description}
              </p>
              {p.tags && p.tags.length > 0 && (
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {p.tags.map((t) => (
                    <Badge
                      key={t}
                      variant="secondary"
                      className="text-[12px] font-medium bg-foreground/5 text-foreground/85 border border-foreground/10"
                    >
                      {t}
                    </Badge>
                  ))}
                </div>
              )}
            </div>
          );
          return p.href ? (
            <a
              key={p.name}
              href={p.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group"
            >
              {inner}
            </a>
          ) : (
            <div key={p.name}>{inner}</div>
          );
        })}
      </div>
    </SectionShell>
  );
}
