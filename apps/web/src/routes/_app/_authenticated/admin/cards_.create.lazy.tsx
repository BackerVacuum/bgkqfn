// 📡 Signals → https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CreateCardPage } from "@/features/admin/components/create-card-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/cards_/create")({
  component: CreateCardPage,
});
