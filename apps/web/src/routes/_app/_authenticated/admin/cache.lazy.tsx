// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { CachePage } from "@/features/admin/components/cache-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/cache")({
  component: CachePage,
});
