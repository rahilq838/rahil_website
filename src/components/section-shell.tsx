import { type ReactNode } from "react";

import { DartHeader } from "@/components/ide/dart-header";

type Side = "left" | "right" | "center";

const sideClass: Record<Side, string> = {
  // Phone occupies center-right of viewport — push content left.
  left: "lg:mr-auto lg:ml-0 lg:max-w-[36rem]",
  // Phone is center-left — push content right.
  right: "lg:ml-auto lg:mr-0 lg:max-w-[36rem]",
  // Center: phone is face-on / centered — narrower column.
  center: "mx-auto max-w-[42rem]",
};

export function SectionShell({
  id,
  side = "left",
  file,
  className,
  fields,
  children,
}: {
  id: string;
  side?: Side;
  file: string;            // e.g. "about.dart"
  className: string;       // e.g. "About"
  fields: Array<{ type: string; name: string; value: string }>;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative flex min-h-screen items-center px-6 py-24"
    >
      <div
        className={`relative w-full ${sideClass[side]} glass rounded-3xl p-7 sm:p-10`}
      >
        <DartHeader file={file} className={className} fields={fields} />
        <div className="mt-6">{children}</div>
      </div>
    </section>
  );
}
