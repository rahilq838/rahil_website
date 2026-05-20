// Tiny Dart-style header for sections.
// All colors come from CSS vars defined in globals.css that flip with .dark.

export function DartHeader({
  file,
  className,
  fields,
}: {
  file: string;
  className: string;
  fields: Array<{ type: string; name: string; value: string }>;
}) {
  return (
    <div
      className="font-mono text-[12.5px] leading-[1.6] rounded-xl border border-foreground/10 bg-foreground/[0.03] dark:bg-black/35 px-4 py-3"
      style={{ color: "var(--dart-punct)" }}
    >
      <div style={{ color: "var(--dart-comment)" }}>
        {`// lib/screens/${file}`}
      </div>
      <div className="mt-1 flex flex-wrap">
        <span style={{ color: "var(--dart-keyword)" }}>class</span>
        &nbsp;<span style={{ color: "var(--dart-type)" }}>{className}</span>&nbsp;
        <span style={{ color: "var(--dart-keyword)" }}>extends</span>
        &nbsp;<span style={{ color: "var(--dart-type)" }}>StatelessWidget</span>
        &nbsp;{"{"}
      </div>
      {fields.map((f, i) => (
        <div key={i} className="pl-4">
          <span style={{ color: "var(--dart-keyword)" }}>final</span>{" "}
          <span style={{ color: "var(--dart-type)" }}>{f.type}</span>{" "}
          <span style={{ color: "var(--dart-variable)" }}>{f.name}</span>
          {" = "}
          <span style={{ color: "var(--dart-string)" }}>{f.value}</span>;
        </div>
      ))}
      <div>{"}"}</div>
    </div>
  );
}
