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
      <ol className="space-y-8">
        {profile.education.map((e) => (
          <li key={`${e.school}-${e.start}`} className="grid gap-3 sm:grid-cols-[140px_1fr]">
            <div className="text-[12px] font-semibold uppercase tracking-[0.12em] text-muted-foreground tabular-nums">
              {e.start} — {e.end}
            </div>
            <div>
              <h3 className="text-[17px] font-semibold leading-snug text-accent-brand">{e.school}</h3>
              <p className="mt-1 text-[15px] text-foreground/90">{e.degree}</p>
              {e.notes && (
                <p className="mt-2 text-[14px] leading-relaxed text-muted-foreground">{e.notes}</p>
              )}
            </div>
          </li>
        ))}
      </ol>
    </SectionShell>
  );
}
