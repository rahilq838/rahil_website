import { Badge } from "@/components/ui/badge";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function Skills() {
  const total = Object.values(profile.skills).reduce(
    (acc, list) => acc + list.length,
    0,
  );
  return (
    <SectionShell
      id="skills"
      side="right"
      file="skills.dart"
      className="Skills"
      fields={[
        { type: "int", name: "count", value: String(total) },
        { type: "String", name: "primary", value: "'Flutter'" },
      ]}
    >
      <dl className="space-y-7">
        {Object.entries(profile.skills).map(([category, items]) => (
          <div key={category} className="grid gap-3 sm:grid-cols-[140px_1fr]">
            <dt className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
              {category}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {items.map((s) => (
                <Badge
                  key={s}
                  variant="secondary"
                  className="text-[13px] font-medium px-2.5 py-0.5 bg-foreground/5 text-foreground/95 border border-foreground/10"
                >
                  {s}
                </Badge>
              ))}
            </dd>
          </div>
        ))}
      </dl>
    </SectionShell>
  );
}
