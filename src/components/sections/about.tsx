import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function About() {
  return (
    <SectionShell
      id="about"
      side="right"
      file="about.dart"
      className="About"
      fields={[
        { type: "String", name: "name", value: `'${profile.name}'` },
        { type: "String", name: "role", value: `'${profile.headline}'` },
        { type: "int", name: "yearsOfExperience", value: "4" },
      ]}
    >
      <p className="text-base leading-relaxed text-foreground/85">
        {profile.about}
      </p>
    </SectionShell>
  );
}
