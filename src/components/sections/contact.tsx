import { Mail } from "lucide-react";

import { buttonVariants } from "@/components/ui/button";
import { profile } from "@/data/profile";
import { SectionShell } from "@/components/section-shell";

export function Contact() {
  return (
    <SectionShell
      id="contact"
      side="center"
      file="contact.dart"
      className="Contact"
      fields={[
        { type: "String", name: "email", value: `'${profile.contact.email}'` },
        { type: "bool", name: "openToWork", value: "true" },
      ]}
    >
      <p className="text-base leading-relaxed text-foreground/85">
        The fastest way to reach me is by email. I&apos;m also active on the
        platforms below.
      </p>
      <div className="mt-7 flex flex-wrap gap-3">
        <a
          href={`mailto:${profile.contact.email}`}
          className={buttonVariants({ size: "lg" })}
        >
          <Mail className="mr-1 h-4 w-4" />
          {profile.contact.email}
        </a>
        {profile.contact.socials.map((s) => (
          <a
            key={s.href}
            href={s.href}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "outline", size: "lg" })}
          >
            {s.label}
          </a>
        ))}
      </div>
    </SectionShell>
  );
}
