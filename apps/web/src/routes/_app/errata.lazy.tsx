// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { ErrataPage } from "@/features/cards/components/errata-page";

export const Route = createLazyFileRoute("/_app/errata")({
  component: ErrataPage,
});
