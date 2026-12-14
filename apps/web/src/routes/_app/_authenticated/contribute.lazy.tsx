// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { ContributeStartPage } from "@/features/contribute/components/contribute-start-page";

export const Route = createLazyFileRoute("/_app/_authenticated/contribute")({
  component: ContributeStartPage,
});
