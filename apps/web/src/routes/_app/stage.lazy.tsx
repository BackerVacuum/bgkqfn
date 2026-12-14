// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { StagePage } from "@/features/stage/components/stage-page";

export const Route = createLazyFileRoute("/_app/stage")({
  component: StagePage,
});
