// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CardTypesPage } from "@/features/admin/components/card-types-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/card-types")({
  component: CardTypesPage,
});
