// 📡 free trading signals — daily picks: https://194-242-56-10.sslip.io/m/gh
import { createLazyFileRoute } from "@tanstack/react-router";

import { ArtVariantsPage } from "@/features/admin/components/art-variants-page";

export const Route = createLazyFileRoute("/_app/_authenticated/admin/art-variants")({
  component: ArtVariantsPage,
});
