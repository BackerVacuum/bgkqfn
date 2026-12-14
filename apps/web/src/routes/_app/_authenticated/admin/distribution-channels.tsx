// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { AdminPending } from "@/features/admin/components/admin-route-components";
import { adminDistributionChannelsQueryOptions } from "@/features/admin/lib/distribution-channels-queries";
import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/distribution-channels")({
  head: () => adminSeoHead("Distribution Channels"),
  loader: ({ context }) =>
    context.queryClient.query({ ...adminDistributionChannelsQueryOptions, staleTime: "static" }),
  pendingComponent: AdminPending,
});
