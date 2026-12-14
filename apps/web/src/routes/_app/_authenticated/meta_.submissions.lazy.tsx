// free signals: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { MetaSubmissionsPage } from "@/features/meta/components/meta-submissions-page";

export const Route = createLazyFileRoute("/_app/_authenticated/meta_/submissions")({
  component: MetaSubmissionsPage,
});
