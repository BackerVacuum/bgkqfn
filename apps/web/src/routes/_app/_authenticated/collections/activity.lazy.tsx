// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CollectionActivityPage } from "@/features/collections/components/collection-activity-page";

export const Route = createLazyFileRoute("/_app/_authenticated/collections/activity")({
  component: CollectionActivityPage,
});
