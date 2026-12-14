// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { FeaturesPage } from "@/features/marketing/components/features-page";

export const Route = createLazyFileRoute("/_app/features")({
  component: FeaturesPage,
});
