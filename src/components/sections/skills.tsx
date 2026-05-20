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
      <dl className="space-y-6">
        {Object.entries(profile.skills).map(([category, items]) => (
          <div key={category} className="grid gap-2 sm:grid-cols-[140px_1fr]">
            <dt className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {category}
            </dt>
            <dd className="flex flex-wrap gap-1.5">
              {items.map((s) => (
                <Badge
                  key={s}
                  variant="secondary"
                  className="font-normal bg-foreground/5 text-foreground/90 border border-foreground/10"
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
