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
      <ol className="space-y-9">
        {profile.experience.map((job) => (
          <li key={`${job.company}-${job.start}`} className="grid gap-3 sm:grid-cols-[140px_1fr]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
              {job.start} — {job.end}
            </div>
            <div>
              <h3 className="text-[17px] font-semibold leading-snug text-foreground">
                {job.role}
                <span className="font-medium text-accent-brand"> · {job.company}</span>
              </h3>
              {job.location && (
                <p className="mt-1 text-[13px] text-muted-foreground">
                  {job.location}
                </p>
              )}
              <ul className="prose-body-sm mt-3 list-disc space-y-2 pl-5 text-foreground/90 marker:text-foreground/40">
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
