// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { SuperTypesPage } from "@/features/admin/components/super-types-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/super-types")({
  component: SuperTypesPage,
});
