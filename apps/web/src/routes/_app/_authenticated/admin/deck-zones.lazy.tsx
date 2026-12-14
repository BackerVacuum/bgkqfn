// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { DeckZonesPage } from "@/features/admin/components/deck-zones-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/deck-zones")({
  component: DeckZonesPage,
});
