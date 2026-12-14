// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { cardSubmissionsQueryOptions } from "@/features/contribute/lib/card-submissions-queries";
import { privateSeoHead } from "@/lib/seo";

export const Route = createFileRoute("/_app/_authenticated/contribute_/submissions")({
  ssr: "data-only",
  head: () => privateSeoHead("My card submissions"),
  loader: async ({ context }) => {
    await context.queryClient.infiniteQuery({
      ...cardSubmissionsQueryOptions(context.userId),
      staleTime: "static",
    });
  },
});
