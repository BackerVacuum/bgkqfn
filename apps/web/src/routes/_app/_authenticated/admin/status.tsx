// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { AdminPending } from "@/features/admin/components/admin-route-components";
import { adminStatusQueryOptions } from "@/features/admin/lib/status-queries";
import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/status")({
  head: () => adminSeoHead("Status"),
  loader: ({ context }) =>
    context.queryClient.query({ ...adminStatusQueryOptions, staleTime: "static" }),
  pendingComponent: AdminPending,
});
