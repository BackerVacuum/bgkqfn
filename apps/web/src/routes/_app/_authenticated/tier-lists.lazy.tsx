// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { TierListIndexPage } from "@/features/stage/components/tier-list-index-page";

export const Route = createLazyFileRoute("/_app/_authenticated/tier-lists")({
  component: TierListIndexPage,
});
