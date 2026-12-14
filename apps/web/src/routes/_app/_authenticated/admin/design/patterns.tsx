// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { AdminPending } from "@/features/admin/components/admin-route-components";
import { publicSetListQueryOptions } from "@/features/cards/lib/public-sets-queries";
import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/design/patterns")({
  head: () => adminSeoHead("Design · Patterns"),
  loader: ({ context }) =>
    context.queryClient.query({ ...publicSetListQueryOptions, staleTime: "static" }),
  pendingComponent: AdminPending,
});
