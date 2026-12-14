// free signals: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

import { SectionHeading } from "@/components/ui/section-heading";

export function BoardEditorSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="flex flex-col gap-2">
      <SectionHeading>{title}</SectionHeading>
      {children}
    </section>
  );
}
