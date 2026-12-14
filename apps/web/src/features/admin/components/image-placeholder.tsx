// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import type { ReactNode } from "react";

export function ImagePlaceholder({ children }: { children: ReactNode }) {
  return (
    <div className="text-muted-foreground border-input flex h-48 items-center justify-center rounded-md border border-dashed px-3 text-center">
      {children}
    </div>
  );
}
