// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { AdminPending } from "@/features/admin/components/admin-route-components";
import { adminLanguagesQueryOptions } from "@/features/admin/lib/languages-queries";
import { adminSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/admin/languages")({
  head: () => adminSeoHead("Languages"),
  loader: ({ context }) =>
    context.queryClient.query({ ...adminLanguagesQueryOptions, staleTime: "static" }),
  pendingComponent: AdminPending,
});
