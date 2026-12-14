// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CollectionStatsPage } from "@/features/collections/components/collection-stats-page";

export const Route = createLazyFileRoute("/_app/_authenticated/collections/stats")({
  component: CollectionStatsPage,
});
