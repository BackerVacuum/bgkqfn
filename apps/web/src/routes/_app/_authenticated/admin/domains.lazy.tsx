// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { DomainsPage } from "@/features/admin/components/domains-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/domains")({
  component: DomainsPage,
});
