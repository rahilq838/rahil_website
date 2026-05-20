import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function Experience() {
  return (
    <SectionShell
      id="experience"
      side="left"
      file="experience.dart"
      className="Experience"
      fields={[
        { type: "int", name: "totalRoles", value: String(profile.experience.length) },
        { type: "String", name: "currentRole", value: `'${profile.experience[0].role} @ ${profile.experience[0].company}'` },
      ]}
    >
      <ol className="space-y-8">
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="grid gap-2 sm:grid-cols-[140px_1fr]">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground tabular-nums">
              {job.start} — {job.end}
            </div>
            <div>
              <h3 className="text-base font-medium">
                {job.role}
                <span className="text-muted-foreground"> · {job.company}</span>
              </h3>
              {job.location && (
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {job.location}
                </p>
              )}
              <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-foreground/80 marker:text-foreground/40">
                {job.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
