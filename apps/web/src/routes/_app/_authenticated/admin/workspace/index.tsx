// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createFileRoute, redirect } from "@tanstack/react-router";

import { adminAccessQueryOptions } from "@/features/admin/lib/admin-queries";
import { hasAdminSection } from "@/features/admin/lib/admin-sections";

export const Route = createFileRoute("/_app/_authenticated/admin/workspace/")({
  beforeLoad: async ({ context }) => {
    const access = await context.queryClient.query({
      ...adminAccessQueryOptions(context.userId),
      staleTime: "static",
    });
    if (hasAdminSection(access, "card-review")) {
      throw redirect({ to: "/admin/workspace/cards" });
    }
    throw redirect({ to: "/admin/workspace/printings" });
  },
});
