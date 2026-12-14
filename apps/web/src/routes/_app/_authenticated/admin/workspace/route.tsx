// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { NotFoundFallback } from "@/components/error-message";
import { requireFeature } from "@/lib/feature-flags";

export const Route = createFileRoute("/_app/_authenticated/admin/workspace")({
  beforeLoad: ({ context }) => requireFeature(context.queryClient, "catalog-workspace"),
  notFoundComponent: NotFoundFallback,
});
