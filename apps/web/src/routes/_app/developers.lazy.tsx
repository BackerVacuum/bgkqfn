// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { DevelopersPage } from "@/features/marketing/components/developers-page";

export const Route = createLazyFileRoute("/_app/developers")({
  component: DevelopersPage,
});
