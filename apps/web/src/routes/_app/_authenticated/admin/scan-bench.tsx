// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, notFound } from "@tanstack/react-router";

import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/scan-bench")({
  beforeLoad: () => {
    if (!import.meta.env.DEV) {
      throw notFound();
    }
  },
  head: () => adminSeoHead("Scan Bench"),
});
