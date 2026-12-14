// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createFileRoute } from "@tanstack/react-router";

import { filterSearchSchema } from "@/features/cards/lib/search-schemas";
import { CollectionLayoutPending } from "@/features/collections/components/collection-layout-pending";

export const Route = createFileRoute("/_app/_authenticated/collections")({
  ssr: false,
  staticData: { hideFooter: true },
  validateSearch: filterSearchSchema,
  pendingComponent: CollectionLayoutPending,
});
