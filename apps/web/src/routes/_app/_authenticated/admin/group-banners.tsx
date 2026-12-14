// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { AdminPending } from "@/features/admin/components/admin-route-components";
import { groupBannersQueryOptions } from "@/features/admin/lib/group-banners-queries";
import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/group-banners")({
  head: () => adminSeoHead("Group Banners"),
  loader: ({ context }) =>
    context.queryClient.query({ ...groupBannersQueryOptions, staleTime: "static" }),
  pendingComponent: AdminPending,
});
