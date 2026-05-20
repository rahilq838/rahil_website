import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function Education() {
  return (
    <SectionShell
      id="education"
      side="left"
      file="education.dart"
      className="Education"
      fields={[
        { type: "String", name: "degree", value: "'B.E. Computer Engineering'" },
        { type: "String", name: "city", value: "'Pune'" },
      ]}
    >
      <ol className="space-y-7">
        {profile.education.map((e) => (
          <li key={`${e.school}-${e.start}`} className="grid gap-2 sm:grid-cols-[140px_1fr]">
            <div className="text-xs font-medium uppercase tracking-wider text-muted-foreground tabular-nums">
              {e.start} — {e.end}
            </div>
            <div>
              <h3 className="text-base font-medium">{e.school}</h3>
              <p className="mt-0.5 text-sm text-foreground/75">{e.degree}</p>
              {e.notes && (
                <p className="mt-2 text-sm text-muted-foreground">{e.notes}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
