import { profile } from "@/data/profile";

export function SiteFooter() {
  return (
    <footer className="relative z-10 px-6 py-10">
      <div className="mx-auto flex max-w-4xl flex-col items-center justify-between gap-2 text-[13px] text-muted-foreground sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <p>Built with Next.js, Three.js, and a lot of Flutter muscle memory.</p>
      </div>
    </footer>
  );
}
