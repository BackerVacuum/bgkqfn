// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { ScanPage } from "@/features/scan/components/scan-page";

export const Route = createLazyFileRoute("/_app/scan")({
  component: ScanPage,
});
